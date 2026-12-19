import argparse
import json
import math
import os
import sys

import bpy
from mathutils import Vector


EXPECTED_ACTION_NAMES = [
    "Idle",
    "Casual_Walk",
    "Sneaky_Walk",
    "Run_02",
    "Lean_Forward_Sprint",
    "Crouch_and_Step_Back",
    "Cautious_Crouch_Walk_Forward",
    "Rifle_Aim_Turn_Right",
    "Standing_Reload",
    "Hit_Reaction",
]


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for collection in (
        bpy.data.meshes,
        bpy.data.armatures,
        bpy.data.actions,
        bpy.data.materials,
        bpy.data.images,
        bpy.data.cameras,
        bpy.data.lights,
    ):
        for datablock in list(collection):
            try:
                collection.remove(datablock)
            except Exception:
                pass


def mesh_statistics():
    objects = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    vertices = sum(len(obj.data.vertices) for obj in objects)
    polygons = sum(len(obj.data.polygons) for obj in objects)
    degenerate = 0
    nonfinite = 0
    for obj in objects:
        for vertex in obj.data.vertices:
            if not all(math.isfinite(value) for value in vertex.co):
                nonfinite += 1
        for polygon in obj.data.polygons:
            if polygon.area < 1e-8:
                degenerate += 1
    return {
        "meshObjectCount": len(objects),
        "vertices": vertices,
        "polygons": polygons,
        "degeneratePolygons": degenerate,
        "nonFiniteVertices": nonfinite,
    }


def world_bounds(objects=None):
    points = []
    for obj in (objects if objects is not None else bpy.context.scene.objects):
        if obj.type != "MESH":
            continue
        for corner in obj.bound_box:
            world = obj.matrix_world @ Vector(corner)
            if not all(math.isfinite(value) for value in (world.x, world.y, world.z)):
                return None
            points.append((world.x, world.y, world.z))
    if not points:
        return None
    return {
        "min": [min(p[0] for p in points), min(p[1] for p in points), min(p[2] for p in points)],
        "max": [max(p[0] for p in points), max(p[1] for p in points), max(p[2] for p in points)],
    }


def setup_camera_and_render(output_dir, character_id):
    bpy.ops.object.camera_add(location=(0, 1.25, 4.2))
    camera = bpy.context.object
    camera.name = "A01_QA_Camera"
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = 2.2
    camera.rotation_euler = (math.radians(74), 0, math.radians(180))
    bpy.context.scene.camera = camera

    bpy.ops.object.light_add(type="AREA", location=(3, 4, 5))
    bpy.context.object.data.energy = 800
    bpy.context.scene.render.resolution_x = 1024
    bpy.context.scene.render.resolution_y = 1024
    bpy.context.scene.render.resolution_percentage = 100
    bpy.context.scene.render.image_settings.file_format = "PNG"
    bpy.context.scene.world.color = (0.08, 0.08, 0.08)
    bpy.context.scene.render.engine = "BLENDER_WORKBENCH"

    screenshot = os.path.join(output_dir, f"{character_id}_QA_FRONT_v001.png")
    bpy.context.scene.render.filepath = screenshot
    bpy.ops.render.render(write_still=True)
    return screenshot


def inspect_actions(mesh_objects):
    armatures = [obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE"]
    actions = list(bpy.data.actions)
    action_names = {normalize_action_name(action.name) for action in actions}
    reports = []

    if not armatures:
        return [{
            "name": name,
            "status": "FAIL",
            "reason": "No Armature object was imported.",
            "samples": [],
        } for name in EXPECTED_ACTION_NAMES], action_names

    armature = armatures[0]
    if armature.animation_data is None:
        armature.animation_data_create()

    for action in actions:
        start = int(round(action.frame_range[0]))
        end = int(round(action.frame_range[1]))
        samples = []
        armature.animation_data.action = action
        for frame in sorted(set((start, (start + end) // 2, end))):
            bpy.context.scene.frame_set(frame)
            bpy.context.view_layer.update()
            bounds = world_bounds()
            samples.append({
                "frame": frame,
                "bounds": bounds,
                "valid": bounds is not None,
            })
        valid = all(sample["valid"] for sample in samples)
        reports.append({
            "name": action.name,
            "status": "NEEDS_REVIEW" if valid else "FAIL",
            "reason": "Finite bounds passed automated sample checks; visual deformation review is still required."
                     if valid else "A sampled frame had missing or non-finite bounds.",
            "samples": samples,
        })

    for expected in EXPECTED_ACTION_NAMES:
        if normalize_action_name(expected) not in action_names:
            reports.append({
                "name": expected,
                "status": "FAIL",
                "reason": "Expected action was not present after GLB import.",
                "samples": [],
            })
    return reports, action_names


def normalize_action_name(name):
    return "".join(ch if ch.isalnum() or ch in "_-" else "_" for ch in name)


def next_named_path(directory, basename, suffix, extension):
    version = 1
    while True:
        path = os.path.join(directory, f"{basename}_{suffix}_v{version:03d}.{extension}")
        if not os.path.exists(path):
            return path
        version += 1


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--output-dir", required=True)
    parser.add_argument("--character-id", required=True)
    parser.add_argument("--approved-dir")
    script_args = sys.argv
    if "--" in script_args:
        script_args = script_args[script_args.index("--") + 1:]
    else:
        script_args = []
    args = parser.parse_args(script_args)

    os.makedirs(args.output_dir, exist_ok=True)
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=args.input)

    armatures = [obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE"]
    mesh_objects = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    source_stats = mesh_statistics()
    source_bounds = world_bounds()
    source_actions = list(bpy.data.actions)
    armature_count = len(armatures)
    joint_count = sum(len(armature.data.bones) for armature in armatures)
    source_action_names = [action.name for action in source_actions]
    armature_count = len(armatures)
    joint_count = sum(len(a.data.bones) for a in armatures)
    source_action_names = [action.name for action in source_actions]

    action_report, action_names = inspect_actions(mesh_objects)
    screenshot = None
    blend_path = next_named_path(args.output_dir, args.character_id, "BLENDER_QA", "blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)

    approved_dir = args.approved_dir or args.output_dir
    os.makedirs(approved_dir, exist_ok=True)
    final_glb = next_named_path(approved_dir, args.character_id, "FINAL", "glb")
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=args.input)
    bpy.ops.export_scene.gltf(
        filepath=final_glb,
        export_format="GLB",
        export_animations=True,
        export_skins=True,
        export_materials="EXPORT",
    )

    clear_scene()
    bpy.ops.import_scene.gltf(filepath=final_glb)
    reimport_meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    reimport_armatures = [obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE"]
    reimport_report = {
        "valid": len(reimport_meshes) > 0,
        "meshCount": len(reimport_meshes),
        "armatureCount": len(reimport_armatures),
        "meshStatistics": mesh_statistics(),
        "bounds": world_bounds(),
    }

    report = {
        "characterId": args.character_id,
        "blenderVersion": bpy.app.version_string,
        "sourceGlb": args.input,
        "sourceMeshStats": source_stats,
        "sourceBounds": source_bounds,
        "armatureCount": armature_count,
        "jointCount": joint_count,
        "importedActionCount": len(source_action_names),
        "importedActions": source_action_names,
        "actionNamesImported": sorted(action_names),
        "actionReport": action_report,
        "screenshot": screenshot,
        "blendFile": blend_path,
        "finalGlb": final_glb,
        "reimport": reimport_report,
    }
    json_path = next_named_path(args.output_dir, args.character_id, "BLENDER_QA", "json")
    md_path = next_named_path(args.output_dir, args.character_id, "BLENDER_QA_REPORT", "md")
    with open(json_path, "w", encoding="utf8") as handle:
        json.dump(report, handle, indent=2)

    failed = [item for item in action_report if item["status"] == "FAIL"]
    review = [item for item in action_report if item["status"] == "NEEDS_REVIEW"]
    with open(md_path, "w", encoding="utf8") as handle:
        handle.write(f"# {args.character_id} — Blender QA Report\n\n")
        handle.write(f"- Blender: `{bpy.app.version_string}`\n")
        handle.write(f"- Source GLB: `{args.input}`\n")
        handle.write(f"- Source mesh objects: `{source_stats['meshObjectCount']}`\n")
        handle.write(f"- Source vertices: `{source_stats['vertices']}`\n")
        handle.write(f"- Source polygons: `{source_stats['polygons']}`\n")
        handle.write(f"- Armatures: `{armature_count}`\n")
        handle.write(f"- Joints: `{joint_count}`\n")
        handle.write(f"- Imported actions: `{len(source_action_names)}`\n")
        handle.write(f"- Screenshot: `{screenshot}`\n")
        handle.write(f"- Blender project: `{blend_path}`\n")
        handle.write(f"- Re-exported GLB: `{final_glb}`\n")
        handle.write("\n## Animation checks\n\n")
        for item in action_report:
            handle.write(f"- **{item['status']}** `{item['name']}` — {item['reason']}\n")
        handle.write("\n## Final status\n\n")
        if failed:
            handle.write("FAIL — required structure or actions failed automated checks.\n")
        elif review:
            handle.write("NEEDS REVIEW — automated structural checks passed; visual deformation review is required.\n")
        else:
            handle.write("PASS — automated structural checks passed; final visual acceptance still requires user review.\n")
        handle.write("\nAutomated bounds checks do not prove clothing integrity or visual acceptability in every pose.\n")

    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
