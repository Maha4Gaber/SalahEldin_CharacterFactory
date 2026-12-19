import argparse
import csv
import json
import math
import os
import re
import sys
import traceback
from array import array

import bpy
from mathutils import Vector


CHARACTER_ID = "EGY_1990_2011_INFANTRY_SOLDIER_A01"
EXPECTED_ACTIONS = [
    {"name": "Idle", "id": 0},
    {"name": "Casual_Walk", "id": 30},
    {"name": "Sneaky_Walk", "id": 559},
    {"name": "Run_02", "id": 14},
    {"name": "Lean_Forward_Sprint", "id": 509},
    {"name": "Crouch_and_Step_Back", "id": 404},
    {"name": "Cautious_Crouch_Walk_Forward", "id": 524},
    {"name": "Rifle_Aim_Turn_Right", "id": 585},
    {"name": "Standing_Reload", "id": 170},
    {"name": "Hit_Reaction", "id": 178},
]
SAMPLE_PERCENTS = [0, 10, 25, 50, 75, 90, 100]
THUMB_WIDTH = 320
THUMB_HEIGHT = 480


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--metadata", required=True)
    parser.add_argument("--output-dir", required=True)
    return parser.parse_args(argv)


def finite_vector(values):
    return all(math.isfinite(float(value)) for value in values)


def safe_name(value):
    return re.sub(r"[^A-Za-z0-9_-]+", "_", value).strip("_")


def normalized_action_name(value):
    normalized = re.sub(r"[^a-z0-9]", "", value.lower().split(".")[0])
    if normalized.endswith("smartrigarmature"):
        normalized = normalized[:-len("smartrigarmature")]
    return normalized


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)


def mesh_objects():
    return [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]


def armature_objects():
    return [obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE"]


def evaluated_mesh_data(obj, depsgraph):
    evaluated = obj.evaluated_get(depsgraph)
    mesh = evaluated.to_mesh()
    try:
        world_vertices = [evaluated.matrix_world @ vertex.co for vertex in mesh.vertices]
        edge_pairs = [tuple(edge.vertices) for edge in mesh.edges]
        edge_lengths = [
            (world_vertices[edge.vertices[0]] - world_vertices[edge.vertices[1]]).length
            for edge in mesh.edges
        ]
        polygons = len(mesh.polygons)
        return world_vertices, polygons, edge_lengths, edge_pairs
    finally:
        evaluated.to_mesh_clear()


def bounds_for_points(points):
    if not points:
        return None
    if any(not finite_vector(point) for point in points):
        return None
    return {
        "min": [min(point[i] for point in points) for i in range(3)],
        "max": [max(point[i] for point in points) for i in range(3)],
    }


def extents(bounds):
    if bounds is None:
        return None
    return [bounds["max"][i] - bounds["min"][i] for i in range(3)]


def baseline_geometry(objects):
    for armature in armature_objects():
        if armature.animation_data is not None:
            armature.animation_data.action = None
    bpy.context.scene.frame_set(0)
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    baseline = {}
    all_points = []
    for obj in objects:
        points, polygons, edge_lengths, _ = evaluated_mesh_data(obj, depsgraph)
        baseline[obj.name] = {
            "vertex_count": len(points),
            "polygon_count": polygons,
            "bounds": bounds_for_points(points),
            "edge_lengths": edge_lengths,
        }
        all_points.extend(points)
    return baseline, bounds_for_points(all_points)


def rig_inventory(armatures, meshes):
    result = {
        "armature_count": len(armatures),
        "armatures": [],
        "mesh_bindings": [],
        "expected_hierarchy_check": "NOT_TESTED",
    }
    for armature in armatures:
        bones = list(armature.data.bones)
        roots = [bone.name for bone in bones if bone.parent is None]
        result["armatures"].append({
            "name": armature.name,
            "bone_count": len(bones),
            "root_bones": roots,
            "pose_bone_count": len(armature.pose.bones),
            "bone_names": [bone.name for bone in bones],
        })
    if len(armatures) == 1:
        armature = armatures[0]
        hierarchy_valid = (
            len(armature.data.bones) == 65
            and bool(armature.data.bones)
            and len([bone for bone in armature.data.bones if bone.parent is None]) == 1
        )
        result["expected_hierarchy_check"] = "PASS" if hierarchy_valid else "NEEDS_REVIEW"
    for obj in meshes:
        modifiers = [
            modifier.name for modifier in obj.modifiers
            if modifier.type == "ARMATURE" and modifier.object in armatures
        ]
        parented_to_rig = obj.parent in armatures
        result["mesh_bindings"].append({
            "mesh": obj.name,
            "armature_modifiers": modifiers,
            "parented_to_armature": parented_to_rig,
            "vertex_group_count": len(obj.vertex_groups),
            "bound_to_armature": bool(modifiers or parented_to_rig),
        })
    return result


def action_inventory(actions, metadata):
    action_ids = metadata.get("task", {}).get("input", {}).get("action_ids", [])
    metadata_names = {item["name"]: item["id"] for item in EXPECTED_ACTIONS}
    action_by_normalized = {}
    for action in actions:
        key = normalized_action_name(action.name)
        action_by_normalized.setdefault(key, []).append(action)

    inventory = []
    errors = []
    for index, expected in enumerate(EXPECTED_ACTIONS):
        matching = action_by_normalized.get(normalized_action_name(expected["name"]), [])
        if index >= len(action_ids) or action_ids[index] != expected["id"]:
            errors.append(
                "Metadata action ID order/value mismatch for {}: expected {}, metadata has {}."
                .format(expected["name"], expected["id"], action_ids[index] if index < len(action_ids) else None)
            )
        if len(matching) == 0:
            inventory.append({
                "expected_name": expected["name"],
                "mesh_action_id": expected["id"],
                "imported_action_name": "",
                "status": "FAIL",
                "fcurve_count": 0,
                "keyframe_count": 0,
                "frame_start": None,
                "frame_end": None,
                "mapping_basis": "No matching imported Blender action",
            })
            errors.append("Missing expected action: {}".format(expected["name"]))
            continue
        for duplicate_index, action in enumerate(matching):
            curve_count = len(action.fcurves)
            keyframe_count = sum(len(curve.keyframe_points) for curve in action.fcurves)
            non_finite_keyframes = sum(
                not finite_vector(point.co)
                or not finite_vector(point.handle_left)
                or not finite_vector(point.handle_right)
                for curve in action.fcurves
                for point in curve.keyframe_points
            )
            frame_start, frame_end = action.frame_range
            status = "PASS"
            if len(matching) > 1:
                status = "FAIL"
                errors.append("Duplicate imported action mapping for {}.".format(expected["name"]))
            if curve_count == 0 or keyframe_count == 0 or frame_end < frame_start:
                status = "FAIL"
                errors.append("Empty curves/keyframes or invalid range for {}.".format(action.name))
            if non_finite_keyframes:
                status = "FAIL"
                errors.append("{} contains {} non-finite keyframe coordinates.".format(
                    action.name, non_finite_keyframes
                ))
            if duplicate_index > 0:
                continue
            inventory.append({
                "expected_name": expected["name"],
                "mesh_action_id": metadata_names[expected["name"]],
                "imported_action_name": action.name,
                "status": status,
                "fcurve_count": curve_count,
                "keyframe_count": keyframe_count,
                "non_finite_keyframe_count": non_finite_keyframes,
                "frame_start": frame_start,
                "frame_end": frame_end,
                "mapping_basis": "Imported action name matched expected clip; action ID verified against animation task metadata",
            })
    return inventory, errors, action_by_normalized


def configure_render(scene, target):
    camera_data = bpy.data.cameras.new("A01_QA_Camera")
    camera = bpy.data.objects.new("A01_QA_Camera", camera_data)
    scene.collection.objects.link(camera)
    camera_data.type = "ORTHO"
    camera_data.ortho_scale = 2.9
    scene.camera = camera
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.render.resolution_x = THUMB_WIDTH
    scene.render.resolution_y = THUMB_HEIGHT
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.film_transparent = False
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "MATERIAL"
    scene.display.shading.show_shadows = True
    scene.display.shading.show_cavity = True
    scene.display.shading.cavity_type = "WORLD"
    scene.display.shading.background_type = "WORLD"
    scene.display.shading.show_specular_highlight = True
    scene.world.color = (0.055, 0.055, 0.055)
    aim_camera(camera, target, "front")
    return camera


def aim_camera(camera, target, view):
    if view == "side":
        camera.location = (target.x + 5.0, target.y, target.z)
    else:
        camera.location = (target.x, target.y - 5.0, target.z)
    direction = Vector(target) - camera.location
    camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def render_evidence(scene, camera, target, action, frame, percent, view, screenshots_dir):
    safe_action = safe_name(action.name)
    filename = "{}_f{:04d}_p{:03d}_{}.png".format(safe_action, frame, percent, view)
    path = os.path.join(screenshots_dir, filename)
    aim_camera(camera, target, view)
    scene.frame_set(frame)
    bpy.context.view_layer.update()
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    return path


def create_contact_sheet(paths, output_path, columns):
    if not paths:
        return False
    rows = int(math.ceil(len(paths) / float(columns)))
    width = columns * THUMB_WIDTH
    height = rows * THUMB_HEIGHT
    sheet = bpy.data.images.new("A01_QA_Contact_Sheet", width=width, height=height, alpha=True)
    buffer = array("f", [0.035, 0.035, 0.035, 1.0]) * (width * height)
    for index, path in enumerate(paths):
        source = bpy.data.images.load(path, check_existing=False)
        source_width, source_height = source.size
        source_pixels = array("f", [0.0]) * (source_width * source_height * 4)
        source.pixels.foreach_get(source_pixels)
        column = index % columns
        row = index // columns
        x_offset = column * THUMB_WIDTH
        y_offset = height - (row + 1) * THUMB_HEIGHT
        copy_width = min(source_width, THUMB_WIDTH)
        copy_height = min(source_height, THUMB_HEIGHT)
        for y in range(copy_height):
            source_start = y * source_width * 4
            dest_start = ((y_offset + y) * width + x_offset) * 4
            buffer[dest_start:dest_start + copy_width * 4] = source_pixels[
                source_start:source_start + copy_width * 4
            ]
        bpy.data.images.remove(source)
    sheet.pixels.foreach_set(buffer)
    sheet.filepath_raw = output_path
    sheet.file_format = "PNG"
    sheet.save()
    bpy.data.images.remove(sheet)
    return True


def sample_action(action, armature, objects, baseline_meshes, baseline_bounds,
                  sample_frames, errors):
    scene = bpy.context.scene
    armature.animation_data_create()
    armature.animation_data.action = action
    depsgraph = bpy.context.evaluated_depsgraph_get()
    samples = []
    previous_mesh_points = {}
    baseline_height = max(extents(baseline_bounds) or [0.0, 0.0, 0.0])
    max_bone_displacement = 0.0
    extreme_bones = []
    scale_anomalies = []

    for percent, frame in sample_frames:
        try:
            scene.frame_set(frame)
            bpy.context.view_layer.update()
            depsgraph = bpy.context.evaluated_depsgraph_get()
            all_points = []
            mesh_records = []
            non_finite_vertices = 0
            for obj in objects:
                points, polygons, edge_lengths, edge_pairs = evaluated_mesh_data(obj, depsgraph)
                non_finite_vertices += sum(not finite_vector(point) for point in points)
                valid_points = [point for point in points if finite_vector(point)]
                all_points.extend(valid_points)
                object_bounds = bounds_for_points(valid_points)
                baseline = baseline_meshes.get(obj.name, {})
                baseline_extents = extents(baseline.get("bounds"))
                current_extents = extents(object_bounds)
                extent_ratios = []
                if baseline_extents and current_extents:
                    extent_ratios = [
                        (current_extents[i] / baseline_extents[i])
                        if baseline_extents[i] > 1e-6 else 1.0
                        for i in range(3)
                    ]
                reference_edges = baseline.get("edge_lengths", [])
                edge_ratios = []
                edge_outliers = []
                if len(reference_edges) == len(edge_lengths):
                    for edge_index, (reference, current) in enumerate(zip(reference_edges, edge_lengths)):
                        if reference > 1e-4 and current > 1e-8:
                            ratio = max(current / reference, reference / current)
                            edge_ratios.append(ratio)
                            if ratio > 4.0:
                                edge_outliers.append({
                                    "edge_index": edge_index,
                                    "vertices": list(edge_pairs[edge_index]),
                                    "rest_length": reference,
                                    "evaluated_length": current,
                                    "ratio": ratio,
                                })
                prior = previous_mesh_points.get(obj.name)
                max_vertex_step = None
                if prior is not None and len(prior) == len(valid_points):
                    max_vertex_step = max(
                        ((point - prior_point).length for point, prior_point in zip(valid_points, prior)),
                        default=0.0,
                    )
                previous_mesh_points[obj.name] = valid_points
                mesh_records.append({
                    "name": obj.name,
                    "vertex_count": len(points),
                    "polygon_count": polygons,
                    "bounds": object_bounds,
                    "axis_aligned_extent_ratios_vs_rest": extent_ratios,
                    "max_edge_length_ratio_vs_rest": max(edge_ratios, default=0.0),
                    "edge_count_over_2x_rest_length": sum(ratio > 2.0 for ratio in edge_ratios),
                    "edge_count_over_4x_rest_length": sum(ratio > 4.0 for ratio in edge_ratios),
                    "edge_outliers_over_4x_rest_length": sorted(
                        edge_outliers, key=lambda value: value["ratio"], reverse=True
                    )[:20],
                    "max_vertex_step_from_previous_sample": max_vertex_step,
                })

            bounds = bounds_for_points(all_points)
            pose_finite = True
            bone_displacement_frame = 0.0
            if not finite_vector(
                value for row in armature.matrix_world for value in row
            ):
                pose_finite = False
            for pose_bone in armature.pose.bones:
                if (
                    not finite_vector(pose_bone.location)
                    or not finite_vector(pose_bone.scale)
                    or not finite_vector(value for row in pose_bone.matrix for value in row)
                ):
                    pose_finite = False
                if any(value < 0.2 or value > 5.0 for value in pose_bone.scale):
                    scale_anomalies.append({"frame": frame, "bone": pose_bone.name, "scale": list(pose_bone.scale)})
                position = pose_bone.matrix.translation
                rest_position = pose_bone.bone.matrix_local.translation
                displacement = (position - rest_position).length
                if not math.isfinite(displacement):
                    pose_finite = False
                else:
                    bone_displacement_frame = max(bone_displacement_frame, displacement)
                    max_bone_displacement = max(max_bone_displacement, displacement)
                    if displacement > max(5.0, baseline_height * 3.0):
                        extreme_bones.append({
                            "frame": frame,
                            "bone": pose_bone.name,
                            "displacement": displacement,
                        })
            valid = bounds is not None and pose_finite and non_finite_vertices == 0
            samples.append({
                "percent": percent,
                "frame": frame,
                "valid_transforms_and_geometry": valid,
                "bounds": bounds,
                "mesh_objects": mesh_records,
                "non_finite_vertices": non_finite_vertices,
                "pose_transforms_finite": pose_finite,
                "max_bone_displacement_from_rest": bone_displacement_frame,
            })
            if not valid:
                errors.append("{} frame {}: invalid bounds, non-finite transforms, or vertex coordinates."
                              .format(action.name, frame))
        except Exception as exc:
            error = "{} frame {} sample exception: {}".format(action.name, frame, repr(exc))
            errors.append(error)
            errors.append(traceback.format_exc())
            samples.append({
                "percent": percent,
                "frame": frame,
                "valid_transforms_and_geometry": False,
                "error": repr(exc),
            })
    edge_length_review_flag = any(
        mesh.get("edge_count_over_4x_rest_length", 0) > 0
        for sample in samples
        for mesh in sample.get("mesh_objects", [])
    )
    huge_bounds = any(
        max(extents(sample.get("bounds")) or [0.0, 0.0, 0.0]) > max(10.0, baseline_height * 5.0)
        for sample in samples
    )
    hard_failure = (
        len(samples) != len(sample_frames)
        or not all(sample.get("valid_transforms_and_geometry", False) for sample in samples)
        or huge_bounds
        or bool(extreme_bones)
        or bool(scale_anomalies)
    )
    if hard_failure:
        action_status = "FAIL"
    elif edge_length_review_flag:
        action_status = "NEEDS_VISUAL_REVIEW"
    else:
        action_status = "PASS"
    return {
        "action_name": action.name,
        "frame_range": [float(action.frame_range[0]), float(action.frame_range[1])],
        "sample_count": len(samples),
        "samples": samples,
        "structural_checks": {
            "valid_transforms_and_geometry": all(
                sample.get("valid_transforms_and_geometry", False) for sample in samples
            ),
            "edge_length_anomaly_needs_visual_review": edge_length_review_flag,
            "stretch_metric": "Evaluated edge lengths vs neutral-pose rest baseline; any edge over 4x is flagged.",
            "unreasonable_bounds_detected": huge_bounds,
            "extreme_bone_displacements": extreme_bones,
            "unexpected_bone_scales": scale_anomalies,
            "maximum_bone_displacement_from_rest": max_bone_displacement,
        },
        "automated_status": action_status,
        "visual_status": "NEEDS VISUAL REVIEW",
    }


def write_inventory_csv(path, inventory, animation_results):
    result_by_name = {item["expected_name"]: item for item in animation_results}
    with open(path, "w", newline="", encoding="utf-8") as handle:
        fields = [
            "mesh_action_id", "expected_name", "imported_action_name", "status",
            "frame_start", "frame_end", "fcurve_count", "keyframe_count",
            "non_finite_keyframe_count", "tested_frames",
            "automated_status", "visual_status", "mapping_basis",
        ]
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        for item in inventory:
            result = result_by_name.get(item["expected_name"], {})
            writer.writerow({
                **item,
                "tested_frames": result.get("sample_count", 0),
                "automated_status": result.get("automated_status", "NOT RUN"),
                "visual_status": result.get("visual_status", "NOT TESTED"),
            })


def write_markdown_report(path, data):
    lines = [
        "# A01 Animation QC Report",
        "",
        "- Character: `{}`".format(data["character_id"]),
        "- Primary QC target: `{}`".format(data["input_glb"]),
        "- Blender: `{}`".format(data["blender_version"]),
        "- Overall status: **{}**".format(data["overall_status"]),
        "- Imported expected clips found: **{}/10**".format(data["expected_clips_found"]),
        "- Automated animation checks passing: **{}/10**".format(data["automated_clips_passed"]),
        "- Animation checks marked `NEEDS_VISUAL_REVIEW`: **{}/10**".format(data["automated_clips_needing_visual_review"]),
        "- Animation checks failed: **{}/10**".format(data["automated_clips_failed"]),
        "- Final GLB modified or exported by this QC run: **No**",
        "",
        "## Production file inventory",
        "",
    ]
    for item in data["production_files"]:
        lines.append("- `{}` — {}".format(item["path"], "PRESENT" if item["exists"] else "MISSING"))
    lines.extend([
        "",
        "## Animation results",
        "",
        "| Action ID | Expected clip | Imported action | Frames tested | Structural result | Visual result |",
        "|---:|---|---|---:|---|---|",
    ])
    for item in data["animation_results"]:
        lines.append(
            "| {} | `{}` | `{}` | {} | {} | {} |".format(
                item["action_id"], item["expected_name"], item["imported_action_name"],
                item.get("sample_count", 0), item.get("automated_status", "NOT RUN"),
                item.get("visual_status", "NOT TESTED"),
            )
        )
    lines.extend([
        "",
        "Sampling points: first frame, 10%, 25%, 50%, 75%, 90%, and last frame (duplicate integer frames are deduplicated).",
        "Meshes were evaluated with modifiers at each sample. Automated transform/bounds checks do not prove visual correctness.",
        "",
        "## Rig integrity and mesh binding",
        "",
        "- Armature count: `{}`".format(data["rig"]["armature_count"]),
        "- Expected 65-bone single-root hierarchy: `{}`".format(data["rig"]["expected_hierarchy_check"]),
    ])
    for armature in data["rig"]["armatures"]:
        lines.append(
            "- `{}`: {} bones, {} pose bones, roots: {}".format(
                armature["name"], armature["bone_count"], armature["pose_bone_count"],
                ", ".join("`{}`".format(root) for root in armature["root_bones"]) or "(none)",
            )
        )
    for binding in data["rig"]["mesh_bindings"]:
        lines.append(
            "- Mesh `{}`: armature modifier(s) {}; parented to rig {}; vertex groups {}; binding {}".format(
                binding["mesh"], binding["armature_modifiers"], binding["parented_to_armature"],
                binding["vertex_group_count"], "PASS" if binding["bound_to_armature"] else "NEEDS REVIEW",
            )
        )
    lines.extend([
        "",
        "## Deformation, clothing, and equipment",
        "",
        "- Non-finite evaluated mesh vertices: `{}`".format(data["summary"]["non_finite_vertices"]),
        "- Clips flagged for edge-length ratio visual review (not confirmed visual defects): `{}`".format(data["summary"]["edge_ratio_review_clips"]),
        "- Extreme bone displacement flags: `{}`".format(data["summary"]["extreme_bone_flags"]),
        "- Unexpected bone scale flags: `{}`".format(data["summary"]["bone_scale_flags"]),
        "- Clothing fit/clipping/intersections: **NEEDS VISUAL REVIEW / NOT CONCLUSIVELY TESTED**. Imported mesh labels do not identify anatomical clothing regions, and this script does not perform reliable collision classification.",
        "- Equipment attachment: mesh-to-armature binding is listed above. Visual attachment, weapon grip alignment, and weapon-specific action compatibility require human review.",
        "- Equipment object inventory: {} mesh object(s) are imported; no separate weapon object is identified by the scene object inventory. The single skinned mesh may contain merged geometry, so weapon presence/attachment cannot be proven from object relationships alone. The generated contact sheets do not show a clearly distinguishable rifle; verify this manually.".format(len(data["rig"]["mesh_bindings"])),
        "- Suspected clipping: **NOT TESTED** automatically; no confirmed clipping defect is asserted.",
        "",
        "## Visual evidence",
        "",
        "- Contact sheets: `A01_ANIMATION_CONTACT_SHEETS/` (one per clip, plus overview when render succeeds).",
        "- Frame screenshots: `A01_ANIMATION_QC_SCREENSHOTS/`; filenames include imported action, sampled frame, percentage, and view.",
        "- Renderer: Blender Workbench CPU/background path. Render failures and exceptions are recorded in the JSON.",
    ])
    if data["render_errors"]:
        lines.extend(["", "Render errors:"])
        for error in data["render_errors"]:
            lines.append("- `{}`".format(error.replace("\n", " ")))
    lines.extend([
        "",
        "Edge-deformation heuristic: evaluated edge lengths were compared with an unanimated neutral-pose baseline; an edge over 4x its baseline length is flagged for visual review. This ratio alone is not proof of clothing damage because small edges and skinning can change lengths. Pose-dependent axis-aligned bounds are not treated as stretching.",
        "Automated edge deformation findings:",
    ])
    findings = []
    for item in data["animation_results"]:
        for sample in item.get("samples", []):
            for mesh in sample.get("mesh_objects", []):
                outliers = mesh.get("edge_outliers_over_4x_rest_length", [])
                if outliers:
                    worst = outliers[0]
                    findings.append(
                        "- `{}` frame {} mesh `{}`: {} edges exceed 4x baseline; worst is edge {} (vertices {}, ratio {:.2f}x, rest {:.6f}, evaluated {:.6f}); heuristic flag only, not a confirmed visual defect.".format(
                            item["expected_name"], sample["frame"], mesh["name"],
                            mesh["edge_count_over_4x_rest_length"], worst["edge_index"],
                            worst["vertices"], worst["ratio"], worst["rest_length"],
                            worst["evaluated_length"],
                        )
                    )
    lines.extend(findings or ["- No edge exceeded the configured 4x threshold."])
    lines.extend([
        "",
        "Per-animation evidence:",
    ])
    for item in data["animation_results"]:
        evidence = item.get("evidence_paths", [])
        contact_sheet = item.get("contact_sheet_path")
        lines.append("- `{}` — contact sheet: `{}`.".format(
            item["expected_name"], contact_sheet or "NOT GENERATED"
        ))
        lines.extend("  - `{}`".format(path) for path in evidence)
    lines.extend([
        "",
        "## Errors and exceptions",
        "",
    ])
    if data["errors"]:
        lines.extend("- `{}`".format(error.replace("\n", " ")) for error in data["errors"])
    else:
        lines.append("- None.")
    lines.extend([
        "",
        "## Required human review",
        "",
        "- Inspect the generated contact sheets for cloth stretch, intersections, separation, silhouette changes, and equipment attachment.",
        "- Review `Rifle_Aim_Turn_Right` and `Standing_Reload` specifically for rifle presence and grip/hand alignment; the current evidence does not clearly show a rifle, and weapon-specific compatibility is not inferred from the action name.",
        "- Confirm any visual defects before final acceptance. A01 is not moved to the completed queue by this report.",
        "",
        "## Reproducibility",
        "",
        "- Script: `A01_ANIMATION_QC.py`",
        "- Structured results: `A01_ANIMATION_QC_RESULTS.json`",
        "- Inventory: `A01_ANIMATION_INVENTORY.csv`",
        "- Defect log: `A01_ANIMATION_DEFECTS.md`",
    ])
    with open(path, "w", encoding="utf-8") as handle:
        handle.write("\n".join(lines) + "\n")


def write_defects(path, data):
    lines = ["# A01 Animation QC Defects", ""]
    defects = []
    for result in data["animation_results"]:
        checks = result.get("structural_checks", {})
        for item in checks.get("extreme_bone_displacements", []):
            defects.append(
                "- **Automated anomaly** — `{}` frame {} bone `{}` displacement {:.4f}.".format(
                    result["expected_name"], item["frame"], item["bone"], item["displacement"]
                )
            )
        for item in checks.get("unexpected_bone_scales", []):
            defects.append(
                "- **Automated anomaly** — `{}` frame {} bone `{}` scale {}.".format(
                    result["expected_name"], item["frame"], item["bone"], item["scale"]
                )
            )
        for sample in result.get("samples", []):
            for mesh in sample.get("mesh_objects", []):
                outliers = mesh.get("edge_outliers_over_4x_rest_length", [])
                if outliers:
                    worst = outliers[0]
                    defects.append(
                        "- **Heuristic flag — visual confirmation required** — `{}` frame {} mesh `{}` has {} edges beyond 4x rest length; worst edge {} vertices {} is {:.2f}x (rest {:.6f}, evaluated {:.6f}). This is not a confirmed visual defect.".format(
                            result["expected_name"], sample["frame"], mesh["name"],
                            mesh["edge_count_over_4x_rest_length"], worst["edge_index"],
                            worst["vertices"], worst["ratio"], worst["rest_length"],
                            worst["evaluated_length"],
                        )
                    )
        if checks.get("unreasonable_bounds_detected"):
            defects.append("- **Automated anomaly** — `{}` exceeded the configured model bounds threshold.".format(
                result["expected_name"]
            ))
    defects.extend("- **Test limitation, not a confirmed defect** — `{}` requires visual review for clothing deformation, clipping, and equipment alignment.".format(
        result["expected_name"]
    ) for result in data["animation_results"])
    lines.extend(defects or ["No confirmed automated defect found."])
    lines.extend([
        "",
        "No mesh, rig, or production GLB was modified. Do not apply a corrective edit based solely on a metric; inspect the cited evidence first.",
        "",
    ])
    with open(path, "w", encoding="utf-8") as handle:
        handle.write("\n".join(lines))


def main():
    args = parse_args()
    if not os.path.isfile(args.input):
        raise FileNotFoundError("Primary QC GLB not found: {}".format(args.input))
    with open(args.metadata, "r", encoding="utf-8") as handle:
        metadata = json.load(handle)

    output_dir = os.path.abspath(args.output_dir)
    screenshots_dir = os.path.join(output_dir, "A01_ANIMATION_QC_SCREENSHOTS")
    contact_dir = os.path.join(output_dir, "A01_ANIMATION_CONTACT_SHEETS")
    os.makedirs(screenshots_dir, exist_ok=True)
    os.makedirs(contact_dir, exist_ok=True)
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(args.input))
    scene = bpy.context.scene
    meshes = mesh_objects()
    armatures = armature_objects()
    rig = rig_inventory(armatures, meshes)
    baseline_meshes, baseline_bounds = baseline_geometry(meshes)
    actions = list(bpy.data.actions)
    inventory, inventory_errors, action_lookup = action_inventory(actions, metadata)
    errors = list(inventory_errors)
    render_errors = []
    expected_found = sum(1 for item in inventory if item["status"] == "PASS")
    animation_results = []
    evidence_by_action = {}
    center_evidence = []
    render_assets = None

    if len(armatures) != 1:
        errors.append("Expected exactly one armature, imported {}.".format(len(armatures)))
    armature = armatures[0] if armatures else None
    camera = None
    target = Vector((0.0, 0.0, 0.25))
    if baseline_bounds:
        target = Vector(tuple(
            (baseline_bounds["min"][i] + baseline_bounds["max"][i]) * 0.5
            for i in range(3)
        ))
    if meshes:
        try:
            camera = configure_render(scene, target)
            render_assets = True
        except Exception:
            render_errors.append("Renderer setup failed:\n{}".format(traceback.format_exc()))

    for item in inventory:
        result = {
            "action_id": item["mesh_action_id"],
            "expected_name": item["expected_name"],
            "imported_action_name": item["imported_action_name"],
            "sample_count": 0,
            "automated_status": "FAIL" if item["status"] == "FAIL" else "NOT RUN",
            "visual_status": "NEEDS VISUAL REVIEW",
            "samples": [],
            "structural_checks": {},
        }
        action_candidates = action_lookup.get(normalized_action_name(item["expected_name"]), [])
        if item["status"] == "PASS" and action_candidates and armature:
            action = action_candidates[0]
            start, end = action.frame_range
            frames = []
            for percent in SAMPLE_PERCENTS:
                frame = int(round(start + (end - start) * percent / 100.0))
                if not frames or frame not in [value[1] for value in frames]:
                    frames.append((percent, frame))
            sampled = sample_action(
                action, armature, meshes, baseline_meshes, baseline_bounds, frames, errors
            )
            result.update(sampled)
            result["action_id"] = item["mesh_action_id"]
            result["expected_name"] = item["expected_name"]
            result["imported_action_name"] = action.name
            result["sample_count"] = len(sampled["samples"])
            result["automated_status"] = sampled["automated_status"]
            result["visual_status"] = "NEEDS VISUAL REVIEW"

            paths = []
            for percent, frame in frames:
                try:
                    front = render_evidence(
                        scene, camera, target, action, frame, percent, "front", screenshots_dir
                    ) if render_assets else None
                    if front:
                        paths.append(front)
                        if percent == 50:
                            center_evidence.append(front)
                    if percent == 50 and render_assets:
                        side = render_evidence(
                            scene, camera, target, action, frame, percent, "side", screenshots_dir
                        )
                        paths.append(side)
                except Exception:
                    message = "{} frame {} render failed:\n{}".format(
                        action.name, frame, traceback.format_exc()
                    )
                    render_errors.append(message)
            evidence_by_action[action.name] = paths
            result["evidence_paths"] = [
                os.path.relpath(path, output_dir) for path in paths
            ]
            if paths:
                sheet = os.path.join(contact_dir, "{}_CONTACT_SHEET.png".format(safe_name(action.name)))
                try:
                    create_contact_sheet(paths, sheet, columns=4)
                    result["contact_sheet_path"] = os.path.relpath(sheet, output_dir)
                except Exception:
                    render_errors.append("{} contact sheet failed:\n{}".format(
                        action.name, traceback.format_exc()
                    ))
        animation_results.append(result)

    overview = os.path.join(contact_dir, "A01_ALL_ANIMATIONS_OVERVIEW.png")
    if center_evidence:
        try:
            create_contact_sheet(center_evidence, overview, columns=5)
        except Exception:
            render_errors.append("Combined overview creation failed:\n{}".format(traceback.format_exc()))

    edge_ratio_review_clips = sum(
        bool(item.get("structural_checks", {}).get("edge_length_anomaly_needs_visual_review"))
        for item in animation_results
    )
    extreme_bone_flags = sum(
        len(item.get("structural_checks", {}).get("extreme_bone_displacements", []))
        for item in animation_results
    )
    bone_scale_flags = sum(
        len(item.get("structural_checks", {}).get("unexpected_bone_scales", []))
        for item in animation_results
    )
    non_finite_vertices = sum(
        sample.get("non_finite_vertices", 0)
        for item in animation_results
        for sample in item.get("samples", [])
    )
    passed = sum(item["automated_status"] == "PASS" for item in animation_results)
    failed = sum(item["automated_status"] == "FAIL" for item in animation_results)
    needs_review = sum(item["automated_status"] == "NEEDS_VISUAL_REVIEW" for item in animation_results)
    all_evidence = len(center_evidence) == 10 and all(
        len(evidence_by_action.get(item["imported_action_name"], [])) >= 7
        for item in animation_results if item["imported_action_name"]
    )
    if expected_found != 10 or failed:
        overall = "ANIMATION_QC_FAILED"
    elif needs_review or render_errors or not all_evidence or rig["expected_hierarchy_check"] != "PASS" or any(
        not binding["bound_to_armature"] for binding in rig["mesh_bindings"]
    ):
        overall = "ANIMATION_QC_NEEDS_VISUAL_REVIEW"
    else:
        overall = "ANIMATION_QC_NEEDS_VISUAL_REVIEW"

    production_files = []
    character_root = os.path.dirname(os.path.dirname(os.path.abspath(args.input)))
    expected_files = [
        os.path.join(character_root, "Generation", CHARACTER_ID + "_GENERATION_v001.glb"),
        os.path.join(character_root, "Rigging", CHARACTER_ID + "_RIGGED_v001.glb"),
        os.path.join(character_root, "Animation", CHARACTER_ID + "_ANIMATED_v001.glb"),
        os.path.abspath(args.input),
    ]
    for path in expected_files:
        production_files.append({"path": path, "exists": os.path.isfile(path)})
    data = {
        "character_id": CHARACTER_ID,
        "blender_version": bpy.app.version_string,
        "input_glb": os.path.abspath(args.input),
        "input_metadata": os.path.abspath(args.metadata),
        "output_dir": output_dir,
        "overview_path": os.path.relpath(overview, output_dir) if os.path.isfile(overview) else None,
        "production_files": production_files,
        "expected_clips_found": expected_found,
        "automated_clips_passed": passed,
        "automated_clips_failed": failed,
        "automated_clips_needing_visual_review": needs_review,
        "overall_status": overall,
        "rig": rig,
        "baseline_meshes": baseline_meshes,
        "baseline_bounds": baseline_bounds,
        "animation_inventory": inventory,
        "animation_results": animation_results,
        "summary": {
            "non_finite_vertices": non_finite_vertices,
            "edge_ratio_review_clips": edge_ratio_review_clips,
            "edge_outlier_count": sum(
                mesh.get("edge_count_over_4x_rest_length", 0)
                for item in animation_results
                for sample in item.get("samples", [])
                for mesh in sample.get("mesh_objects", [])
            ),
            "extreme_bone_flags": extreme_bone_flags,
            "bone_scale_flags": bone_scale_flags,
            "contact_sheet_count": len([
                name for name in os.listdir(contact_dir) if name.endswith("_CONTACT_SHEET.png")
            ]),
            "overview_created": os.path.isfile(overview),
            "frame_screenshot_count": len([
                name for name in os.listdir(screenshots_dir) if name.endswith(".png")
            ]),
        },
        "errors": errors,
        "render_errors": render_errors,
        "limitations": [
            "Clothing fit, visual intersections/clipping, detached detail pieces, and weapon grip alignment require human visual review.",
            "Action ID/name mapping uses the animation task metadata's action_ids and exact imported action names; GLB action names do not encode IDs.",
            "Only seven requested frame percentages and the side view at 50% are rendered; unsampled transient defects may remain.",
            "This QC process imports and evaluates the GLB and writes reports/evidence only; it does not save or export a modified production GLB.",
        ],
    }
    with open(os.path.join(output_dir, "A01_ANIMATION_QC_RESULTS.json"), "w", encoding="utf-8") as handle:
        json.dump(data, handle, indent=2)
    write_inventory_csv(
        os.path.join(output_dir, "A01_ANIMATION_INVENTORY.csv"), inventory, animation_results
    )
    write_markdown_report(os.path.join(output_dir, "A01_ANIMATION_QC_REPORT.md"), data)
    write_defects(os.path.join(output_dir, "A01_ANIMATION_DEFECTS.md"), data)
    print(json.dumps({
        "blender_version": bpy.app.version_string,
        "overall_status": overall,
        "clips_found": expected_found,
        "clips_passed": passed,
        "clips_failed": failed,
        "frame_screenshot_count": data["summary"]["frame_screenshot_count"],
        "contact_sheet_count": data["summary"]["contact_sheet_count"],
        "render_errors": len(render_errors),
        "report": os.path.join(output_dir, "A01_ANIMATION_QC_REPORT.md"),
    }, indent=2))


if __name__ == "__main__":
    main()
