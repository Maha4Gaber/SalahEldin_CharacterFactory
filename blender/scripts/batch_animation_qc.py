import argparse
import base64
import csv
import datetime
import hashlib
import json
import math
import os
import re
import sys
import traceback

import bpy
from mathutils import Vector


SAMPLE_PERCENTS = [0, 10, 25, 50, 75, 90, 100]
RENDER_WIDTH = 320
RENDER_HEIGHT = 480


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--metadata", required=True)
    parser.add_argument("--output-dir", required=True)
    return parser.parse_args(argv)


def safe_name(value):
    return re.sub(r"[^A-Za-z0-9_-]+", "_", value).strip("_")


def normalize_action_name(value):
    normalized = re.sub(r"[^a-z0-9]", "", value.lower().split(".")[0])
    return normalized


def write_json(path, value):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    temporary = path + ".tmp"
    with open(temporary, "w", encoding="utf-8") as handle:
        json.dump(value, handle, indent=2, ensure_ascii=True)
        handle.write("\n")
    os.replace(temporary, path)


def sha256_file(path):
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for action in list(bpy.data.actions):
        bpy.data.actions.remove(action)


def finite_values(values):
    return all(math.isfinite(float(value)) for value in values)


def mesh_objects():
    return [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]


def armature_objects():
    return [obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE"]


def bounds(points):
    if not points or any(not finite_values(point) for point in points):
        return None
    return {
        "min": [min(point[index] for point in points) for index in range(3)],
        "max": [max(point[index] for point in points) for index in range(3)],
    }


def bounds_diagonal(value):
    if value is None:
        return None
    return math.sqrt(sum((value["max"][i] - value["min"][i]) ** 2 for i in range(3)))


def evaluate_mesh(obj, depsgraph):
    evaluated = obj.evaluated_get(depsgraph)
    mesh = evaluated.to_mesh()
    try:
        points = [evaluated.matrix_world @ vertex.co for vertex in mesh.vertices]
        edge_lengths = []
        for edge in mesh.edges:
            a, b = edge.vertices
            edge_lengths.append((points[a] - points[b]).length)
        return points, len(mesh.polygons), edge_lengths
    finally:
        evaluated.to_mesh_clear()


def rig_inventory(armatures, meshes):
    armature_rows = []
    for armature in armatures:
        roots = [bone.name for bone in armature.data.bones if bone.parent is None]
        armature_rows.append({
            "name": armature.name,
            "boneCount": len(armature.data.bones),
            "rootBones": roots,
            "poseBoneCount": len(armature.pose.bones),
        })
    bindings = []
    for mesh in meshes:
        modifiers = [
            modifier.name for modifier in mesh.modifiers
            if modifier.type == "ARMATURE" and modifier.object in armatures
        ]
        bindings.append({
            "mesh": mesh.name,
            "armatureModifiers": modifiers,
            "parentedToArmature": mesh.parent in armatures,
            "vertexGroupCount": len(mesh.vertex_groups),
            "boundToArmature": bool(modifiers or mesh.parent in armatures),
        })
    return {
        "armatureCount": len(armatures),
        "armatures": armature_rows,
        "meshCount": len(meshes),
        "meshBindings": bindings,
        "hierarchyStructuralCheck": (
            "PASS" if len(armatures) == 1 and armature_rows and
            armature_rows[0]["boneCount"] > 0 and len(armature_rows[0]["rootBones"]) > 0
            else "FAIL"
        ),
    }


def setup_camera(scene, focus, distance, view):
    camera_data = bpy.data.cameras.new("Batch_QC_Camera")
    camera = bpy.data.objects.new("Batch_QC_Camera", camera_data)
    scene.collection.objects.link(camera)
    if view == "front":
        camera.location = (focus.x, focus.y - distance, focus.z)
    else:
        camera.location = (focus.x + distance, focus.y, focus.z)
    direction = Vector(focus) - camera.location
    camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    camera_data.type = "ORTHO"
    camera_data.ortho_scale = distance * 1.15
    scene.camera = camera
    return camera


def configure_render(scene, focus, diagonal):
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.render.resolution_x = RENDER_WIDTH
    scene.render.resolution_y = RENDER_HEIGHT
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.film_transparent = False
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "MATERIAL"
    scene.display.shading.show_shadows = True
    scene.display.shading.show_cavity = True
    scene.display.shading.cavity_type = "WORLD"
    scene.display.shading.background_type = "WORLD"
    scene.render.filepath = ""
    center = Vector(focus)
    distance = max(2.0, diagonal * 1.75 if diagonal else 4.0)
    return center, distance


def render_frame(action_key, frame, view, output_dir, focus, distance):
    scene = bpy.context.scene
    for obj in list(scene.objects):
        if obj.type == "CAMERA":
            bpy.data.objects.remove(obj, do_unlink=True)
    setup_camera(scene, focus, distance, view)
    scene.render.filepath = os.path.join(
        output_dir,
        "{}_frame_{:04d}_{}.png".format(safe_name(action_key), int(round(frame)), view),
    )
    bpy.ops.render.render(write_still=True)
    return scene.render.filepath


def svg_data_uri(path):
    extension = os.path.splitext(path)[1].lower()
    media_type = "image/svg+xml" if extension == ".svg" else "image/png"
    with open(path, "rb") as handle:
        return "data:{};base64,{}".format(media_type, base64.b64encode(handle.read()).decode("ascii"))


def make_contact_sheet(action_key, images, output_path):
    cell_width = 220
    cell_height = 320
    columns = min(4, max(1, len(images)))
    rows = (len(images) + columns - 1) // columns
    width = columns * cell_width
    height = rows * cell_height + 40
    pieces = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="{}" height="{}" viewBox="0 0 {} {}">'.format(
            width, height, width, height
        ),
        '<rect width="100%" height="100%" fill="#20242a"/>',
        '<text x="12" y="26" fill="white" font-size="16" font-family="sans-serif">{}</text>'.format(action_key),
    ]
    for index, (image_path, label) in enumerate(images):
        x = (index % columns) * cell_width
        y = 40 + (index // columns) * cell_height
        pieces.append('<image x="{}" y="{}" width="{}" height="{}" preserveAspectRatio="xMidYMid meet" href="{}"/>'.format(
            x + 8, y + 8, cell_width - 16, cell_height - 34, svg_data_uri(image_path)
        ))
        pieces.append('<text x="{}" y="{}" fill="white" font-size="12" font-family="sans-serif">{}</text>'.format(
            x + 8, y + cell_height - 8, label
        ))
    pieces.append("</svg>")
    with open(output_path, "w", encoding="utf-8") as handle:
        handle.write("\n".join(pieces))


def make_overview(contact_sheets, output_path):
    columns = 2
    cell_width = 540
    cell_height = 620
    rows = (len(contact_sheets) + columns - 1) // columns
    width = columns * cell_width
    height = max(1, rows) * cell_height
    pieces = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="{}" height="{}" viewBox="0 0 {} {}">'.format(
            width, height, width, height
        ),
        '<rect width="100%" height="100%" fill="#16191d"/>',
    ]
    for index, (action_key, sheet_path) in enumerate(contact_sheets):
        x = (index % columns) * cell_width
        y = (index // columns) * cell_height
        pieces.append('<text x="{}" y="{}" fill="white" font-size="16" font-family="sans-serif">{}</text>'.format(
            x + 12, y + 24, action_key
        ))
        pieces.append('<image x="{}" y="{}" width="{}" height="{}" preserveAspectRatio="xMidYMid meet" href="{}"/>'.format(
            x + 8, y + 32, cell_width - 16, cell_height - 40, svg_data_uri(sheet_path)
        ))
    pieces.append("</svg>")
    with open(output_path, "w", encoding="utf-8") as handle:
        handle.write("\n".join(pieces))


def action_samples(action, armatures, meshes, output_dir, action_meta):
    if not action.fcurves:
        return {"status": "FAIL", "reason": "Action has no animation curves.", "samples": []}
    start, end = [float(value) for value in action.frame_range]
    if not math.isfinite(start) or not math.isfinite(end) or end < start:
        return {"status": "FAIL", "reason": "Action has an invalid frame range.", "samples": []}
    if end == start:
        return {"status": "FAIL", "reason": "Action frame range has zero duration.", "samples": []}
    if not armatures:
        return {"status": "FAIL", "reason": "No armature is available for action evaluation.", "samples": []}
    for armature in armatures:
        armature.animation_data_create()
        armature.animation_data.action = action
    frame_values = []
    for percent in SAMPLE_PERCENTS:
        frame = start + (end - start) * percent / 100.0
        if frame not in frame_values:
            frame_values.append(frame)
    rows = []
    all_points = []
    base_diagonal = None
    flags = []
    screenshots = []
    for frame in frame_values:
        bpy.context.scene.frame_set(int(round(frame)), subframe=frame - int(round(frame)))
        bpy.context.view_layer.update()
        depsgraph = bpy.context.evaluated_depsgraph_get()
        points_at_frame = []
        mesh_metrics = []
        for mesh in meshes:
            points, polygon_count, edge_lengths = evaluate_mesh(mesh, depsgraph)
            points_at_frame.extend(points)
            mesh_metrics.append({
                "mesh": mesh.name,
                "vertexCount": len(points),
                "polygonCount": polygon_count,
                "nonFiniteVertexCount": sum(1 for point in points if not finite_values(point)),
                "edgeLengthMaximum": max(edge_lengths) if edge_lengths else 0.0,
            })
        frame_bounds = bounds(points_at_frame)
        diagonal = bounds_diagonal(frame_bounds)
        if base_diagonal is None:
            base_diagonal = diagonal
        if frame_bounds is None:
            flags.append("NON_FINITE_OR_EMPTY_GEOMETRY")
        elif base_diagonal and diagonal and diagonal > base_diagonal * 3.0:
            flags.append("EXTREME_BOUNDING_BOX_CHANGE")
        transform_errors = []
        for armature in armatures:
            for pose_bone in armature.pose.bones:
                matrix_values = [value for row in pose_bone.matrix for value in row]
                if not finite_values(matrix_values):
                    transform_errors.append(pose_bone.name)
                scale = pose_bone.matrix.to_scale()
                if not finite_values(scale):
                    transform_errors.append(pose_bone.name)
                elif any(value < 0.05 or value > 20.0 for value in scale):
                    flags.append("EXTREME_BONE_SCALE")
        if transform_errors:
            flags.append("NON_FINITE_BONE_TRANSFORM")
        rows.append({
            "frame": frame,
            "percent": SAMPLE_PERCENTS[len(rows)],
            "bounds": frame_bounds,
            "meshMetrics": mesh_metrics,
            "nonFiniteBoneNames": sorted(set(transform_errors)),
        })
        all_points.extend(points_at_frame)
        focus_bounds = frame_bounds or {"min": [0, 0, 0], "max": [0, 0, 2]}
        focus = Vector([
            (focus_bounds["min"][axis] + focus_bounds["max"][axis]) / 2.0
            for axis in range(3)
        ])
        distance = max(2.0, (diagonal or 2.0) * 1.75)
        image = render_frame(action_meta["key"], frame, "front", output_dir, focus, distance)
        screenshots.append((image, "{}% (frame {})".format(SAMPLE_PERCENTS[len(rows) - 1], int(round(frame)))))
        if SAMPLE_PERCENTS[len(rows) - 1] == 50:
            side = render_frame(action_meta["key"], frame, "side", output_dir, focus, distance)
            screenshots.append((side, "side view at frame {}".format(int(round(frame)))))
    non_finite = any(
        sample["nonFiniteBoneNames"] or
        any(mesh["nonFiniteVertexCount"] for mesh in sample["meshMetrics"])
        for sample in rows
    )
    if non_finite:
        status = "FAIL"
    else:
        status = "PASS"
    return {
        "status": status,
        "actionName": action.name,
        "actionId": action_meta["actionId"],
        "frameRange": [start, end],
        "curveCount": len(action.fcurves),
        "keyframePointCount": sum(len(curve.keyframe_points) for curve in action.fcurves),
        "sampleCount": len(rows),
        "samples": rows,
        "geometryFlags": sorted(set(flags)),
        "visualReviewRequired": True,
        "screenshots": screenshots,
    }


def run_input(metadata, input_item, output_dir):
    clear_scene()
    input_path = input_item["path"]
    bpy.ops.import_scene.gltf(filepath=input_path)
    actions = list(bpy.data.actions)
    armatures = armature_objects()
    meshes = mesh_objects()
    rig = rig_inventory(armatures, meshes)
    action_ids = set(input_item.get("actionIds", []))
    expected = [item for item in metadata["expectedActions"] if item["actionId"] in action_ids]
    normalized = {}
    for action in actions:
        normalized.setdefault(normalize_action_name(action.name), []).append(action)
    inventory = []
    all_sheets = []
    hard_failures = []
    for expected_action in expected:
        aliases = {
            normalize_action_name(expected_action.get("name", "")),
            normalize_action_name(expected_action.get("key", "")),
        }
        matches = []
        for alias in aliases:
            matches.extend(normalized.get(alias, []))
        matches = list(dict.fromkeys(matches))
        if not matches:
            for action_name, candidates in normalized.items():
                if any(alias and action_name.startswith(alias) for alias in aliases):
                    matches.extend(candidates)
            matches = list(dict.fromkeys(matches))
        if len(matches) != 1:
            status = "FAIL" if not matches else "NEEDS_VISUAL_REVIEW"
            row = {
                "name": expected_action.get("name"),
                "key": expected_action.get("key"),
                "actionId": expected_action["actionId"],
                "status": status,
                "reason": "Expected one uniquely mapped imported action; found {}.".format(len(matches)),
                "matchedActionNames": [action.name for action in matches],
                "sampleCount": 0,
            }
            inventory.append(row)
            if not matches:
                hard_failures.append(row["reason"])
            continue
        row = action_samples(matches[0], armatures, meshes, output_dir, expected_action)
        row.update({
            "name": expected_action.get("name"),
            "key": expected_action.get("key"),
            "mappedActionId": expected_action["actionId"],
            "rigType": expected_action.get("rigType"),
        })
        if len(armatures) != 1 or not meshes or rig["hierarchyStructuralCheck"] != "PASS":
            row["status"] = "FAIL"
            row["geometryFlags"] = sorted(set(row.get("geometryFlags", []) + ["RIG_OR_MESH_STRUCTURE_INVALID"]))
        if any(not binding["boundToArmature"] for binding in rig["meshBindings"]):
            row["geometryFlags"] = sorted(set(row.get("geometryFlags", []) + ["UNBOUND_MESH_REQUIRES_REVIEW"]))
        sheet_path = os.path.join(output_dir, "{}_CONTACT_SHEET.svg".format(safe_name(expected_action["key"])))
        make_contact_sheet(expected_action["key"], row.pop("screenshots", []), sheet_path)
        row["contactSheet"] = sheet_path
        row["visualReviewRequired"] = True
        inventory.append(row)
        all_sheets.append((expected_action["key"], sheet_path))
        if row["status"] == "FAIL":
            hard_failures.append("{} failed automated checks.".format(expected_action.get("name")))
    return {
        "inputPath": input_path,
        "inputSha256": sha256_file(input_path),
        "armatureInventory": rig,
        "importedActions": [action.name for action in actions],
        "expectedActionCount": len(expected),
        "animationResults": inventory,
        "hardFailures": hard_failures,
        "contactSheets": all_sheets,
    }


def main():
    args = parse_args()
    os.makedirs(args.output_dir, exist_ok=True)
    results_path = os.path.join(args.output_dir, "BATCH_ANIMATION_QC_RESULTS.json")
    metadata = json.load(open(args.metadata, "r", encoding="utf-8"))
    per_input = []
    errors = []
    for input_item in metadata.get("inputs", []):
        try:
            per_input.append(run_input(metadata, input_item, args.output_dir))
        except Exception as error:
            errors.append({
                "inputPath": input_item.get("path"),
                "exception": str(error),
                "traceback": traceback.format_exc(),
            })
    all_actions = [item for result in per_input for item in result["animationResults"]]
    expected_count = sum(len(item.get("actionIds", [])) for item in metadata.get("inputs", []))
    overview_path = os.path.join(args.output_dir, "BATCH_ANIMATION_OVERVIEW.svg")
    sheets = [sheet for result in per_input for sheet in result["contactSheets"]]
    make_overview(sheets, overview_path)
    csv_path = os.path.join(args.output_dir, "BATCH_ANIMATION_INVENTORY.csv")
    with open(csv_path, "w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=[
            "characterId", "name", "actionId", "status", "frameRange",
            "curveCount", "keyframePointCount", "sampleCount", "contactSheet",
        ])
        writer.writeheader()
        for item in all_actions:
            writer.writerow({
                "characterId": metadata.get("characterId"),
                "name": item.get("name"),
                "actionId": item.get("mappedActionId", item.get("actionId")),
                "status": item.get("status"),
                "frameRange": json.dumps(item.get("frameRange")),
                "curveCount": item.get("curveCount", 0),
                "keyframePointCount": item.get("keyframePointCount", 0),
                "sampleCount": item.get("sampleCount", 0),
                "contactSheet": item.get("contactSheet"),
            })
    failures = [failure for result in per_input for failure in result["hardFailures"]]
    if expected_count == 0:
        failures.append("No expected animation actions were configured for this QC run.")
    if errors:
        status = "FAIL"
    elif failures or len(all_actions) != expected_count:
        status = "FAIL"
    else:
        status = "NEEDS_VISUAL_REVIEW"
    report = {
        "schemaVersion": "1.0",
        "characterId": metadata.get("characterId"),
        "blenderVersion": bpy.app.version_string,
        "status": status,
        "automatedStatus": "FAIL" if errors or failures else "PASS",
        "expectedActionCount": expected_count,
        "foundActionCount": len(all_actions),
        "perInput": per_input,
        "errors": errors,
        "failures": failures,
        "visualLimitations": [
            "Automated bounds and deformation heuristics do not prove clothing appearance or absence of clipping.",
            "Semantic equipment attachment and weapon alignment require human visual review.",
            "Contact sheets are evidence for review; no automatic visual acceptance is recorded.",
        ],
        "overview": overview_path,
        "inventoryCsv": csv_path,
        "completedAt": datetime.datetime.utcnow().isoformat() + "Z",
    }
    write_json(results_path, report)
    report_path = os.path.join(args.output_dir, "BATCH_ANIMATION_QC_REPORT.md")
    with open(report_path, "w", encoding="utf-8") as handle:
        handle.write("# Batch Animation QC Report\n\n")
        handle.write("- Character: `{}`\n".format(metadata.get("characterId")))
        handle.write("- Blender: `{}`\n".format(bpy.app.version_string))
        handle.write("- Overall status: **{}**\n".format(status))
        handle.write("- Automated checks: **{}**\n".format(report["automatedStatus"]))
        handle.write("- Expected / found actions: {} / {}\n".format(expected_count, len(all_actions)))
        handle.write("- Overview: `{}`\n\n".format(os.path.basename(overview_path)))
        handle.write("## Animation Results\n\n")
        for item in all_actions:
            handle.write("- **{}** (ID `{}`): `{}`; frames {}; samples {}; curves {}; keys {}; contact sheet `{}`\n".format(
                item.get("name", "Unknown"),
                item.get("mappedActionId", item.get("actionId", "unknown")),
                item.get("status", "NOT_TESTED"),
                item.get("frameRange"),
                item.get("sampleCount", 0),
                item.get("curveCount", 0),
                item.get("keyframePointCount", 0),
                os.path.basename(item.get("contactSheet", "")),
            ))
        handle.write("\n## Limitations\n\n")
        for limitation in report["visualLimitations"]:
            handle.write("- {}\n".format(limitation))
        if errors:
            handle.write("\n## Exceptions\n\n")
            for error in errors:
                handle.write("- `{}`: {}\n".format(error.get("inputPath"), error.get("exception")))
    defects_path = os.path.join(args.output_dir, "BATCH_ANIMATION_DEFECTS.md")
    with open(defects_path, "w", encoding="utf-8") as handle:
        handle.write("# Batch Animation Defects and Review Items\n\n")
        defects = []
        for item in all_actions:
            flags = item.get("geometryFlags", [])
            if item.get("status") == "FAIL" or flags:
                defects.append((item, flags))
        if not defects and not errors and not failures:
            handle.write("No automated hard defects were confirmed. Clothing, equipment, and visual fidelity still require human review.\n")
        for item, flags in defects:
            handle.write("- **{}** (ID `{}`): status `{}`; flags `{}`; frame range `{}`. Review contact sheet `{}`.\n".format(
                item.get("name", "Unknown"),
                item.get("mappedActionId", item.get("actionId", "unknown")),
                item.get("status", "NOT_TESTED"),
                ", ".join(flags) if flags else "none reported",
                item.get("frameRange"),
                os.path.basename(item.get("contactSheet", "")),
            ))
        for error in errors:
            handle.write("- **EXCEPTION** for `{}`: {}\n".format(error.get("inputPath"), error.get("exception")))
    print(json.dumps({
        "status": status,
        "results": results_path,
        "report": report_path,
        "defects": defects_path,
        "overview": overview_path,
        "inventory": csv_path,
        "errors": len(errors),
        "failures": len(failures),
    }, indent=2))


if __name__ == "__main__":
    main()
