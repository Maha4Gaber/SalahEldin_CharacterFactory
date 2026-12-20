# دليل المستخدم

## SALAH EL-DIN: THE UNTOLD GENERATION

### Character Production User Guide

**الإصدار:** 1.2\
**الأدوات:** Meshy AI + Blender + GitHub Copilot + Three.js

> **Official workflow update — Project Plan v4.0 (2026-12-19):** Phase 5 — 3D Character Production is active; reference-image production remains paused and resumable. Of the exact 16-ID batch, 14 eligible characters completed their Meshy workflows for 483 credits (the 816-credit authorization is consumed); two blocked IDs remain excluded. The post-production live balance is 921 credits. Blender 3.6 QC checked all 63 configured actions across the 14 characters: 63/63 mapped, seven frames per action, 504 screenshots, 63 contact sheets, and 14 overviews. Automated checks had no failures or geometry flags, but all 14 characters remain `NEEDS_VISUAL_REVIEW`; visual appearance, clothing, and equipment fit are not automatically accepted. No character is in Completed. Consult the task checkpoint for report paths. The v4 gates below override older instructions in this guide.

هذا الدليل هو مرجع التشغيل العملي لإنتاج شخصية جديدة، من تجهيز المراجع
والصور إلى توليد المجسم وتنظيفه وفحصه وتصديره للعبة.

**الهدف:** توحيد خطوات الإنتاج بحيث يمكن تكرارها مع كل شخصية جديدة، مع
الحفاظ على المراجع التاريخية وسلامة ملفات المشروع.

------------------------------------------------------------------------

# 1. الأدوات وتوزيع العمل

  الأداة           الاستخدام
  ---------------- ----------------------------------------------------
  Meshy AI         توليد مجسم أولي من صورة أو وصف
  Blender          فحص المجسم، تنظيفه، الخامات، UV، والـ Rigging
  GitHub Copilot   كتابة سكربتات Python لمهام Blender وإعداد التقارير
  Three.js         اختبار ملف GLB داخل بيئة اللعبة

## تسلسل العمل

1.  انتظري قائمة Character IDs الدقيقة من المستخدم؛ لا تختاري تلقائيًا من أي طابور.
2.  تحققي لكل شخصية من المرجع المعتمد وبصمته وبطاقة الشخصية وسجل المصادر وأهلية الإنتاج.
3.  تحققي من إعدادات Meshy والأسعار والـ rig والـ Animation IDs الخاصة بكل شخصية.
4.  اعرضي تقرير تكلفة موحدًا للدفعة، مع فصل المؤكد والمجهول والميزانية القصوى.
5.  لا تبدأ أي عملية مدفوعة إلا بعد موافقة صريحة واحدة مرتبطة بالقائمة والـ manifest والعمليات والحد الأقصى للرصيد.
6.  عالجي الشخصيات بالتتابع، وسجلي task IDs والتكاليف والإصدارات والحالة بعد كل مرحلة.
7.  اعزلي الفشل المؤكد للشخصية، لكن أوقفي الدفعة كلها عند حالة مدفوعة غير مؤكدة أو احتمال تجاوز الميزانية.
8.  افحصي GLB والهيكل والحركة بصريًا وتقنيًا باستخدام Blender 3.6، ثم قدمي الأدلة للمستخدم.
9.  لا تضعي الشخصية في Completed إلا بعد اجتياز QC وموافقة المستخدم. لا تنتقلي تلقائيًا إلى دفعة أخرى.

**حالة التنفيذ الحالية:** اكتمل الإنتاج المدفوع للشخصيات الـ14 المؤهلة في `BATCH-20261219-001` بتكلفة إجمالية 483 رصيدًا، وانتهى التفويض المحدد بسقف 816. الرصيد المباشر بعد الإنتاج 921. اكتمل QC آليًا لـ63 حركة؛ لم تُسجل إخفاقات آلية، لكن الشخصيات الـ14 كلها `NEEDS_VISUAL_REVIEW` وتحتاج مراجعة بشرية للمظهر والملابس والمعدات. لا تعتمدي أي شخصية ولا تنقليها إلى Completed قبل المراجعة والموافقة. لا تعيدي إرسال المهام ولا تبدئي إنتاجًا مدفوعًا جديدًا دون تفويض جديد.

------------------------------------------------------------------------

# 2. قبل إنتاج أي شخصية

يجب تجهيز بطاقة شخصية قبل فتح Meshy.

مثال:

``` yaml
asset_id: EGY_1948_INFANTRY_PRIVATE_A01
period: 1948
nation_or_force: Egyptian
role: Infantry
rank: Private
body_type: Average adult male
pose: A-pose
visual_style: Optimized Realism
target_engine: Three.js
target_format: GLB
uniform_reference_status: Pending
equipment_reference_status: Pending
insignia_reference_status: Pending
approval_status: Not Approved
```

## ما الذي يجب تجهيزه؟

-   صورة أو أكثر موثوقة للزي.
-   صورة كاملة للجسم.
-   مراجع لأغطية الرأس والأحذية والمعدات إن أمكن.
-   وصف العناصر المؤكدة.
-   قائمة بالعناصر التي لم يتم التأكد منها.

**قاعدة:** إذا لم نعرف شكل شارة أو قطعة معدات، فلا نطلب من Meshy
اختراعها.

------------------------------------------------------------------------

# 3. تجهيز الصور المرجعية

## مواصفات الصورة المناسبة

1.  الشخصية كاملة من الرأس إلى القدمين.
2.  مواجهة مباشرة للكاميرا من الأمام؛ لا تستخدمي زاوية جانبية أو ثلاثة أرباع.
3.  خلفية بسيطة.
4.  الجسم واضح وغير محجوب.
5.  الذراعان بعيدتان قليلًا عن الجسم.
6.  لا توجد أجزاء مقصوصة.
7.  الإضاءة متوازنة.
8.  الملابس والمعدات واضحة.

احفظي صور المصادر التاريخية في مجلد المراجع الخاص بالشخصية:

`characters/<nation>/<period>/<CHARACTER_NAME>/references/`

احفظي صورة الإدخال المستخدمة في Meshy داخل مجلد خاص بالشخصية:

`meshy/input_images/<CHARACTER_ID>/<CHARACTER_ID>_REFERENCE_FRONT_vNNN.png`

استخدمي صورة أمامية كاملة تواجه الكاميرا مباشرة. الصورة المولدة بالذكاء
الاصطناعي مدخل للنمذجة فقط وليست مرجعًا تاريخيًا.

## صورة واحدة أم أكثر؟

-   صورة واحدة: مناسبة كبداية إذا كانت واضحة جدًا.
-   صورتان أو ثلاث: قد تكون أفضل إذا كانت ميزة Multi-view متاحة وكانت
    الصور متوافقة.
-   لا تخلطي صورة أمامية من فترة تاريخية مع صورة خلفية من فترة أخرى.
-   لا تخلطي صورًا من جنسيات أو وحدات مختلفة.

## برومبت إنشاء صورة مرجعية

يُستخدم لإنشاء Concept Art عند عدم توفر صورة مناسبة. الصورة المولدة ليست
دليلًا تاريخيًا.

``` text
Create a full-body historical game character reference image.

Character specification:
[PASTE THE APPROVED HISTORICAL DESCRIPTION]

Historical period: [YEAR]
Force: [NATION OR FORCE]
Role: [ROLE]
Rank: [RANK OR UNKNOWN]

Visual requirements:
- Full body visible from head to boots.
- Straight-on front view, with the character facing the camera.
- Neutral A-pose.
- Plain neutral background.
- Even studio lighting.
- Realistic human anatomy.
- Natural clothing fit.
- Clear separation between clothing and equipment.
- Do not use a profile or three-quarter view.

Historical constraints:
- Do not invent insignia, badges, medals, flags, text, or equipment.
- Do not mix details from different decades.
- Do not modernize the uniform.
- Do not add fantasy or cinematic elements.

This image is a modeling concept reference only, not a historically verified document.
```

------------------------------------------------------------------------

# 4. التعامل مع Meshy AI

## 4.1 تجهيز المشروع

قبل إعداد أو إرسال طلب Meshy:

-   جهزي صورة الإدخال.
-   جهزي بطاقة الشخصية.
-   اكتبي Asset ID.
-   تأكدي من وجود مساحة تخزين كافية.
-   تحققي من إعدادات Meshy v2 الحالية وتكلفة الطلب.
-   تحققي من تثبيت CLI وتسجيل الدخول كلٌّ على حدة؛ تثبيت موقع Meshy لا يربط CLI أو Copilot.
-   لا تطلبي كلمة المرور. استخدمي تدفق تسجيل الدخول الرسمي برمز الجهاز إذا وافق المستخدم على الإعداد.
-   احصلي على موافقة صريحة قبل أي طلب مدفوع، بما في ذلك إعادة المحاولة.

## 4.2 خطوات التوليد

1.  استخدمي CLI الرسمي أو API v2 بعد التحقق من تثبيته والمصادقة بشكل منفصل.
2.  تأكدي من وجود صورة مرجعية معتمدة وبطاقة شخصية وسجل مصادر.
3.  راجعي إعدادات الطلب ونسخة النموذج والطوبولوجيا والخامات وصيغة GLB.
4.  اعرضي التكلفة التقديرية ومعلومات الطلب للمستخدم.
5.  لا ترسلي الطلب المدفوع حتى يمنح المستخدم موافقة صريحة.
6.  سجلي task ID والإعدادات الفعلية والتكلفة، وراقبي المهمة قبل تنزيل الناتج.

## 4.3 إعدادات التجربة الأولى المقترحة

  الإعداد      الاختيار المبدئي للاختبار
  ------------ ----------------------------------------------
  API          Meshy Image-to-3D v2
  Geometry     meshy-t2.5 (Smart Topology triangles)
  Texture      meshy-n1 (2K base color from reference image)
  Polycount    15,000 triangles كبداية؛ تحققي من ملاءمته
  Input        الصورة المعتمدة للشخصية
  Output       GLB
  Cost         تحققي قبل الإرسال؛ التقدير المنشور للاختبار 15 credits
  Rigging      خطوة منفصلة بعد الموافقة وفحص الأهلية

هذه إعدادات مرشحة وليست ضمانًا أو موافقة على الصرف. قد تتغير الإعدادات والأسعار؛ راجعي وثائق Meshy v2 الحالية قبل كل طلب. لا تفترضي وجود إعداد A-pose في API؛ اتبعي وضعية الصورة المعتمدة.

## 4.4 كيف تختاري النتيجة؟

افحصي الموديل من:

-   الأمام.
-   الخلف.
-   اليمين واليسار.
-   أعلى الرأس.
-   الأحذية.
-   اليدين.
-   منطقة الكتف والإبط.
-   الخصر والركبتين.

ارفُضي النتيجة إذا:

-   الملابس منتفخة بشكل غير طبيعي.
-   المعدات ملتصقة بالجسم بشكل مشوه.
-   الأصابع مدمجة.
-   الأحذية أو الرأس مشوهة.
-   توجد أجزاء طائرة أو مفقودة.
-   التصميم ابتعد عن المرجع.

## 4.5 تنزيل الموديل

اطلبي GLB، واحتفظي بـ:

-   ملف GLB الأصلي.
-   الصور المرجعية.
-   إعدادات التوليد.
-   البرومبت المستخدم.
-   تقرير المحاولة.

اسم ملف Meshy الخام:

`<CHARACTER_ID>_GENERATION_v001.glb`

احفظي الملف الأصلي في مجلد `Generation/` الخاص بالشخصية وفق المسار المعتمد. لا تكتبي فوق أي إصدار موجود؛ افحصي المسار وزيدي رقم الإصدار عند الحاجة. الملف الناتج ليس اعتمادًا نهائيًا ولا تصدير لعبة معتمدًا.

------------------------------------------------------------------------

# 5. مكتبة برومبتات Meshy AI

كل برومبت له وظيفة مختلفة. لا تستخدميها كلها في محاولة واحدة.

## M1 --- توليد شخصية من صورة

``` text
Create a full-body realistic 3D game character based strictly on the uploaded reference image.

Character:
- Asset ID: [ASSET_ID]
- Historical period: [YEAR]
- Force: [FORCE]
- Role: [ROLE]
- Rank: [RANK]
- Pose: A-pose
- Style: Optimized realistic historical game character
- Target: Real-time game asset for Three.js
- Output: Complete full-body humanoid character

Preserve the visible silhouette, clothing layers, headwear, footwear, equipment placement, body proportions, and overall design.

Historical constraints:
- Do not add medals, badges, rank insignia, weapons, pouches, straps, or accessories that are not shown or approved.
- Do not modernize the clothing.
- Do not mix different decades or military forces.
- Do not invent symbols, text, or logos.

Technical goals:
- Clean, coherent geometry suitable for later rigging.
- Natural clothing fit.
- Avoid floating objects and fused fingers.
- Keep arms slightly away from the torso.
- Maintain a neutral A-pose.

This is a first-pass model and must be inspected and cleaned in Blender.
```

## M2 --- توليد من وصف نصي

``` text
Create a full-body 3D character concept for a real-time historical game.

Approved description:
[PASTE VERIFIED CHARACTER DESCRIPTION]

Period: [PERIOD]
Force: [FORCE]
Role and rank: [ROLE / RANK]
Pose: A-pose
Style: Optimized realism.

Use only the supplied description.

Do not invent insignia, medals, weapons, badges, flags, text, or equipment.

If a detail is unknown, keep it plain rather than guessing.

Do not borrow clothing or equipment from another period.

Create a clean and readable humanoid model with natural proportions.

This is a prototype mesh, not a historically certified final asset.
```

## M3 --- إصلاح الملابس المنتفخة

``` text
Refine the clothing fit while preserving the approved historical design.

Reduce unnatural balloon-like volume and excessive gaps between fabric and body.

Keep realistic fabric thickness and natural folds around:
- Shoulders
- Elbows
- Waist
- Knees
- Ankles

Do not change:
- Garment type
- Historical period
- Approved colors
- Seams
- Closures
- Equipment
- Insignia

Do not add any new accessories.

Preserve the original character silhouette as much as possible.
```

## M4 --- إصلاح الأجزاء المندمجة

``` text
Improve the separation and readability of the character's visible parts.

Keep the approved uniform and equipment design unchanged.

Clarify the boundaries between:
[LIST THE SPECIFIC PARTS]

Avoid:
- Fused fingers
- Merged straps
- Floating objects
- Intersecting geometry
- Accidental holes
- Missing clothing sections

Do not add details that are not in the reference.
```

## M5 --- تحسين الخامات

``` text
Create realistic PBR materials for a historical real-time game character.

Use the approved reference for color and material identity.

Material requirements:
- Fabric should look like fabric.
- Leather should look like leather.
- Metal should look like metal.
- Avoid plastic-looking clothing.
- Avoid excessive gloss.
- Avoid oversaturated colors.
- Avoid exaggerated dirt and damage.

Preserve the exact geometry, garment shapes, seams, equipment layout, and insignia placement.

Do not invent historical markings or accessories.
```

## M6 --- تجهيز الشخصية للـ Rigging

``` text
Prepare this humanoid character for standard biped rigging.

Use a neutral A-pose.

Keep clear anatomical separation around:
- Shoulders
- Elbows
- Wrists
- Hips
- Knees
- Ankles

Avoid accessories that fuse across joints.

Do not change the approved uniform design.

The result must be inspected in Blender. Do not assume that a generated rig has valid skin weights.
```

## M7 --- نسخة بديلة من الشخصية

``` text
Generate a controlled variation of the same approved character.

Preserve:
- Historical period
- Force
- Uniform design
- Equipment layout
- Pose
- General visual identity

Only vary:
[ONE APPROVED VARIABLE]

Do not change rank, insignia, garment type, colors, or equipment.
```

## M8 --- Negative Constraints

``` text
Avoid:
- Modern tactical gear.
- Modern camouflage unless explicitly supported by the historical reference.
- Fantasy armor.
- Invented medals or insignia.
- Exaggerated muscles.
- Oversized hands or boots.
- Balloon-like clothing.
- Floating pouches or straps.
- Fused fingers.
- Accidental asymmetry.
- Mixed-era equipment.
- Mixed-nationality uniform elements.
- Unapproved flags, symbols, or text.
```

------------------------------------------------------------------------

# 6. التعامل مع Blender

## 6.1 استيراد الموديل

1.  افتحي Blender.
2.  افتحي ملف مشروع جديد.
3.  من File اختاري Import.
4.  اختاري glTF 2.0.
5.  اختاري ملف GLB.
6.  راجعي ظهور الشخصية في المشهد.
7.  احفظي نسخة مصدر منفصلة.

اسم الملف:

`<CHARACTER_ID>_SOURCE_v001.blend`

ثم نسخة عمل:

`<CHARACTER_ID>_WORKING_v001.blend`

## 6.2 فحص الـ Mesh

افحصي:

-   عدد الأجسام.
-   عدد الـ Vertices.
-   عدد الـ Faces.
-   وجود ثقوب.
-   وجود أجزاء منفصلة.
-   وجود أجزاء غير مرتبطة.
-   وجود Normals معكوسة.
-   التداخل بين الملابس والجسم.

لا تبدئي بتعديل يدوي قبل حفظ نسخة عمل.

## 6.3 فحص الخامات والـ UV

تأكدي من:

-   وجود Materials.
-   عدم فقد صور الخامات.
-   وجود UV Maps.
-   عدم وجود تمدد شديد للخامة.
-   ظهور ألوان الزي بالشكل الصحيح.

## 6.4 فحص الـ Skeleton

افتحي Outliner وابحثي عن Armature.

إذا لم يكن موجودًا:

-   الشخصية غير مجهزة بعظام.
-   لا تعتبريها قابلة للتحريك.
-   يجب تنفيذ Rigging مناسب.

إذا كان موجودًا:

-   افحصي أسماء العظام.
-   افحصي أماكنها.
-   افحصي ارتباط الـ Mesh بالـ Armature.
-   اختبري حركة المفاصل.

**وجود Armature لا يساوي Rigging سليم.**

------------------------------------------------------------------------

# 7. استخدام Copilot داخل Blender

Copilot يكتب سكربتات Python لتقليل العمل المتكرر.

## طريقة تشغيل السكربت

1.  افتحي VS Code.
2.  افتحي مجلد المشروع.
3.  افتحي Copilot Chat.
4.  اطلبي منه كتابة سكربت المهمة المطلوبة.
5.  راجعي السكربت قبل تشغيله.
6.  افتحي Blender.
7.  انتقلي إلى Workspace باسم Scripting.
8.  افتحي ملف السكربت.
9.  اضغطي Run Script.
10. راجعي النتيجة والتقرير.

## CP-01 --- فحص المشهد

``` text
Write a Blender Python inspection script for the currently open scene.

The script must:
- Print Blender version.
- List all objects and object types.
- Report mesh vertex, edge, and polygon counts.
- List materials.
- Detect UV layers.
- Detect Armature objects.
- Report bone counts and names.
- Report mesh objects with no armature modifier.
- Report object dimensions.
- Report missing image texture references where detectable.

Safety:
- Inspection only.
- Do not delete or modify objects.
- Do not join meshes.
- Do not apply transforms.
- Do not save over the current project.

Create a timestamped UTF-8 report in blender/reports only after asking me to approve the path.

Show me the complete script before execution.
```

## CP-02 --- تقرير جودة الشخصية

``` text
Create a non-destructive Blender Python quality-control script.

Check:
1. Mesh statistics.
2. Non-manifold edge indicators.
3. Loose geometry indicators.
4. UV layer presence.
5. Material assignments.
6. Missing image references.
7. Armature presence.
8. Bone count.
9. Deform bone count.
10. Mesh armature modifiers.
11. Unapplied transforms.
12. Approximate character height.
13. Character bounding dimensions.

Output:
- PASS
- WARNING
- FAIL

Explain every warning and provide a suggested manual action.

Do not auto-fix anything.
Do not save over the original Blender file.
Show the script before execution.
```

## CP-03 --- إصلاح محدد

``` text
Implement only this approved repair:

[DESCRIBE ONE SPECIFIC REPAIR]

Requirements:
- Work on a duplicate or a new version.
- Do not change unrelated objects.
- Do not alter the approved historical design.
- Do not overwrite the source asset.
- Explain the exact changes before execution.
- Provide a before-and-after report.
- If a safe automated repair is not possible, stop and explain the manual Blender steps.

Wait for my approval before running the script.
```

## CP-04 --- تقرير التسليم

``` text
Prepare a final asset handoff report for:

Asset ID: [ASSET_ID]

Include:
- Source files.
- Blender project path.
- GLB export path.
- Mesh statistics.
- Triangle count.
- Material count.
- Texture summary.
- UV status.
- Armature status.
- Animation status.
- Known defects.
- Historical reference IDs.
- Historical confidence status.
- Three.js test result, if actually tested.
- Approval status.

Never mark an item tested unless a test was actually performed.

Never automatically mark the asset Approved.
```

------------------------------------------------------------------------

# 8. اختبار Rigging والحركة

يجب اختبار:

1.  رفع الذراعين.
2.  ثني الكوع.
3.  تحريك الكتف.
4.  ثني الركبة.
5.  تحريك القدم.
6.  دوران الجسم.
7.  اختبار المشي إن وُجدت Animation.

راقبي:

-   اختراق الملابس للجسم.
-   انهيار الكتف.
-   تمدد غير طبيعي للذراع.
-   انفصال الأحذية.
-   تشوه المعدات.
-   التفاف الجلد أو القماش بشكل خاطئ.

إذا ظهر تشوه كبير، نرجع للإصلاح أو إعادة الوزن (Weight Painting).

------------------------------------------------------------------------

# 9. تصدير GLB

بعد اعتماد ملف العمل:

1.  احفظي نسخة Blender جديدة.
2.  اختاري File.
3.  اختاري Export.
4.  اختاري glTF 2.0.
5.  حددي GLB.
6.  راجعي إعدادات Mesh وMaterials وArmature وAnimation حسب احتياج
    الشخصية.
7.  احفظي الملف النهائي المعتمد في `characters/<nation>/<CHARACTER_ID>/Approved/` بإصدار جديد.
8.  أنشئي نسخة التكامل المطلوبة في `exports/glb/` دون استبدال إصدار سابق.

ملف Meshy الأصلي يبقى محفوظًا في `characters/<nation>/<CHARACTER_ID>/Generation/`. احتفظي بالنسخ المهيأة للـ Rigging والـ Animation وتقارير QC كلٌّ في مجلده وإصداره. لا تستبدلي الأصل.

اسم الملف:

`<CHARACTER_ID>_FINAL_APPROVED_v001.glb`

------------------------------------------------------------------------

# 10. اختبار الشخصية في Three.js

يجب اختبار الملف داخل مشروع اللعبة نفسه.

راجعي:

-   تحميل GLB دون أخطاء.
-   اتجاه الشخصية.
-   الحجم بالنسبة للبيئة.
-   ظهور الخامات.
-   عمل الإضاءة.
-   الظلال.
-   شفافية المواد إن وجدت.
-   عمل Skeleton.
-   تشغيل Animation عند وجودها.
-   الأداء عند عرض أكثر من شخصية.

نجاح التصدير في Blender لا يثبت وحده نجاح الاستيراد في اللعبة.

------------------------------------------------------------------------

# 11. إدارة المحاولات والإصدارات

كل محاولة Meshy أو تعديل Blender لها سجل مستقل.

``` text
Asset ID:

Date:

Tool:

Tool Version:

Input Image:

Prompt ID:

Generation Settings:

Credits Used:

Output File:

Observed Problems:

QC Report:

Decision:
KEEP / RETRY / REJECT

Next Action:
```

## حالات الشخصية

-   `Draft`
-   `Under Review`
-   `Needs Fixes`
-   `Approved`
-   `Rejected`

لا تنتقلي من مرحلة إلى أخرى دون اعتماد المرحلة السابقة.

------------------------------------------------------------------------

# 12. التعامل مع أخطاء Copilot

  المشكلة                          الإجراء
  -------------------------------- ------------------------------------------
  السكربت لا يعمل                  أرسلي رسالة الخطأ كاملة وإصدار Blender
  السكربت حذف شيئًا                 أوقفي التنفيذ وارجعي لنسخة المصدر
  Copilot يدعي أن الموديل Rigged   اطلبي تقرير Armature واختبار الحركة
  Copilot غيّر التصميم              ارفضي التعديل واطلبي الالتزام بالمواصفات
  التقرير ناقص                     اطلبي إعادة توليده مع المسارات والبيانات
  طلب تشغيل أمر غير مفهوم          لا تشغليه قبل شرح تأثيره

**قاعدة مهمة:** Copilot لا يقرر وحده أن العمل انتهى. اعتماد النتيجة يكون
بعد مراجعتها.

------------------------------------------------------------------------

# 13. تنظيم الملفات لكل شخصية

``` text
characters/
└── egyptian/
    └── EGY_1948_INFANTRY_SOLDIER_A01/
        ├── Reference/
        ├── Generation/
        ├── Blender/
        ├── Reports/
        └── Approved/

meshy/input_images/EGY_1948_INFANTRY_SOLDIER_A01/
exports/glb/
```

Keep the approved reference in `Reference/`, the untouched generated GLB in `Generation/`, Blender working files in `Blender/`, reports and task metadata in `Reports/`, and the user-approved final asset in `Approved/`. Use stable versioned names such as `<CHARACTER_ID>_GENERATION_v001.glb`, `<CHARACTER_ID>_RIGGED_v001.glb`, `<CHARACTER_ID>_ANIMATED_v001.glb`, `<CHARACTER_ID>_ANIMATION_CLIPS_v001.glb`, and `<CHARACTER_ID>_FINAL_APPROVED_v001.glb`. Keep a separately versioned game integration copy in `exports/glb/` when needed. `meshy/input_images/<CHARACTER_ID>/` may hold the exact input copy used by a Meshy task; never treat it as a new approved reference.

لا تضعي كل الشخصيات في مجلد واحد دون تنظيم.

------------------------------------------------------------------------

# 14. قائمة الفحص قبل اعتماد الشخصية

-   [ ] البطاقة التاريخية مكتملة.
-   [ ] المراجع محفوظة ومُسجلة.
-   [ ] الزي متوافق مع الفترة.
-   [ ] لا توجد شارات أو معدات مخترعة.
-   [ ] الشكل العام سليم.
-   [ ] الملابس لا تنتفخ بشكل غير طبيعي.
-   [ ] لا توجد أجزاء مفقودة أو طافية.
-   [ ] UV والخامات سليمة.
-   [ ] Skeleton موجود إذا كانت الشخصية ستتحرك.
-   [ ] اختبار Skin Weights ناجح.
-   [ ] اختبار الحركة ناجح عند الحاجة.
-   [ ] GLB يفتح في Blender.
-   [ ] GLB يعمل داخل Three.js.
-   [ ] تقرير QC محفوظ.
-   [ ] الإصدار محفوظ دون استبدال المصدر.

------------------------------------------------------------------------

# 15. مراجع الاستخدام

-   [Meshy AI](https://www.meshy.ai/)
-   [Meshy Documentation](https://docs.meshy.ai/en)
-   [Blender](https://www.blender.org/)
-   [Blender Manual](https://docs.blender.org/)
-   [Visual Studio Code](https://code.visualstudio.com/)
-   [GitHub Copilot
    Documentation](https://code.visualstudio.com/docs/copilot/overview)
-   [Three.js Documentation](https://threejs.org/docs/)
-   [React Three Fiber](https://r3f.docs.pmnd.rs/)

------------------------------------------------------------------------

# 16. حالة A01 الحالية وبوابة الدفعة

الشخصية `EGY_1990_2011_INFANTRY_SOLDIER_A01` هي معيار إنتاج سابق، وليست
مكتملة. فُحصت المقاطع العشرة آليًا باستخدام Blender 3.6.23. الحالة الحالية
`ANIMATION_QC_NEEDS_VISUAL_REVIEW`: مقطع واحد بلا مؤشرات آلية، وتسعة تحتاج
مراجعة بصرية، ولا توجد إخفاقات بنيوية مؤكدة. مؤشرات تمدد الحواف إرشادية وليست
إثباتًا لعيب الملابس. لا تزال سلامة الملابس والتصادمات وتثبيت المعدات ومحاذاة
السلاح والحركة بحاجة إلى مراجعة بصرية. لا تنقلي A01 إلى Completed قبل إغلاق
هذه المراجعة وقبول المستخدم.

لا تعيدي توليد A01، ولا تعتبري الموافقة القديمة أو نتيجة 30/51 credits إذنًا
لأي طلب جديد. لا تستخدمي `EGY_1948_INFANTRY_SOLDIER_A01` بديلًا.

## 17. إعداد الإنتاج الجماعي v4

- لا تستخدمي إلا IDs الدقيقة التي زود بها المستخدم وسجلت في الـ manifest؛ لا تضيفي أو تستبدلي أي ID تلقائيًا.
- المرجع المعتمد شرط أهلية؛ لا تنتقلي تلقائيًا من Master Catalog إلى طابور 3D.
- مرجع العمل هو `00_Project_Control/Project_Plan_v4.md` و
  `00_Project_Control/AUTONOMOUS_BATCH_PRODUCTION_WORKFLOW.md`.
- الدفعة `BATCH-20261219-001` موثقة في
  `00_Project_Control/Character_3D_Batch_Manifest.json`. اكتمل إنتاج 14
  شخصية مؤهلة بتكلفة فعلية 483 رصيدًا من سقف 816؛ الشخصيتان المحجوبتان
  بقيتا مستبعدتين. الرصيد المباشر بعد الإنتاج 921. التفويض مستهلك؛ أي عمل
  مدفوع لاحق يحتاج تفويضًا جديدًا.
- استخدمي `npm.cmd run batch:status -- --batch-id BATCH-20261219-001`
  لمراجعة الحالة، ومسارات QC الدقيقة. اكتمل فحص 63 حركة في Blender 3.6.23
  مع 63 مطابقة و441 عينة زمنية و504 صور؛ جميع الشخصيات تحتاج مراجعة بصرية.
  لا تعيدي تشغيل مدفوعات أو `batch:resume` لهذا الطلب بعد استهلاك التفويض.
- الـ manifest ثابت؛ لا تعدليه ولا تستبدلي الشخصيات المحجوبة. لا تبدئي
  دفعة أخرى، ولا تشتري رصيدًا، ولا تغيري الاشتراك، ولا ترفعي إلى GitHub
  دون تفويض منفصل.
- منفذ A01 القديم `scripts/3d-production.mjs` ليس بديلًا عن controller
  الدفعات. اختبارات controller تستخدم fake runner؛ سجل المهام الحي وتقارير
  Blender لا يمنحان قبولًا بصريًا أو نهائيًا.
- التسليم إلى Git/LFS له موافقة منفصلة. سجل التحقق بعد الدفع محلي فقط ولا
  يغير ملفات manifest أو تفويض الإنتاج بعد إنشاء commit.
- لا تصنفي الشخصية مكتملة قبل Blender 3.6 QC ومراجعة المستخدم؛ لا تنتقلي
  تلقائيًا إلى الدفعة التالية بعد اعتماد الشخصية.

------------------------------------------------------------------------

**نهاية دليل المستخدم --- User Guide v1.2**
