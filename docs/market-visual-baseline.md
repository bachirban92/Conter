# Market District visual baseline
Approved concept: compact Lebanese/Mediterranean stone market street, curved asphalt, fountain plaza, colorful food trucks, stone arches, terraces, shutters, warm timber, flowers and dense enclosing architecture. Reference is a concept render, not an existing game screenshot.

## Frozen layout
52 x 66 m, flat ground, seven accessible buildings, three roof terraces, three trucks, surrounding city facades. Preserve other maps. No native installation.

## Quality gates
1. Verified same-origin asset bundles with explicit missing-asset status.
2. Real-world material scale, normals/roughness and photographic surface detail.
3. Authored architecture and props, detailed vegetation, baked illumination.
4. Fixed inspection viewpoints in market-inspect.html; compare captures against approved image.
5. Confirm mobile rendering and measured frame rates before declaring visual acceptance.

V82.1: infrastructure and inspection page committed; build manifest reports a complete five-material, 15-map photographic bundle. Browser hash checks, image decoding and visual inspection remain required; V82.2 material application remains outstanding.

V82.2: verified photo application and metre-scale UVs implemented; actual device decoding/rendering still requires verification.

V82.3: curved asphalt street, gutter strips, 125 mm visual curbs with ramps at three crossings, jointed footways and fountain plaza, chipped paint, drain grates and flush utility covers. All small street elements are visual only to preserve flat player collision and bot navigation; no changes to the frozen layout. Inspect at street and masterplan viewpoints before visual acceptance.

V82.4: authored staggered ashlar courses (30 cm high, nominal 60 cm length), bevels, mortar beds, deterministic stone colour and lower-wall weathering, alternating corner quoins, door and window surrounds, radial arch stones and keystones. Added limestone and arch inspection views. Masonry is visual only and leaves all openings, collision and navigation data unchanged. Existing photographic wall texture remains on backing surfaces; authored ashlar uses its own neutral material to avoid duplicated joint patterns. Real-device rendering and performance still require verification.

V83: differentiated architecture for seven existing buildings, layered facade cornices and plinths, assembled windows and shutters, open doorway frames, eight commercial shopfronts and fabric canopies, pitched roofs with gable infill, drainage and vents, roof terrace caps and partial pergolas, varied enclosing town elevations and ornamental balconies. All new components are decorative; existing collision, stair entry, footprints and bot paths are unchanged. Distant balconies are scenery, not playable rooms. Added three inspection views. Real-device visual and performance acceptance remains outstanding.

V84: procedural food truck kits with recessed service hatches, cab glazing, wheels and equipment; 44 solid furniture footprints across all seven interiors, three rooftops and public seating pockets. Six concrete benches, four bins and ten detailed existing cover crates. New props use conservative box collisions, all 13 spawn points and full navigation connectivity checked. Truck hull remains solid; no external model downloads. Three new inspection views. Device rendering and FPS unverified.

V85: seeded six olive trees inside existing planters, eight landscaped planters, four facade bougainvillea vines, individually instanced leaves and blooms, two distant ridge layers behind the enclosed town, circular fountain basin and timed droplets/ripples updated in the game loop. Vegetation and water animation are visual only; all V84 collision and bot navigation data preserved. Inspection captures update water when rendered; device FPS and visual acceptance remain outstanding.

V86: 14 emissive interior fixtures, two camera-proximity point-light slots, single directional shadow system with up to 2048 shadow resolution, a merged soft-contact-shadow mesh, stronger depth shading, four tuned reflective materials, and one lazy 128px cubemap for fountain reflections. Four time-of-day presets in inspection page and two additional viewpoints. Reflection fallback is sky environment; no realtime ray tracing or per-frame cubemap capture. Collision and navigation unchanged. Browser shader compilation, device FPS and visual acceptance remain unverified.

V87: dedicated Market District HDR screen-space pipeline shared by gameplay and inspection. Six/12-sample depth AO, edge-aware FXAA-style filter, linear-space grading and high-only half-resolution threshold bloom; automatic classic fallback on unsupported HDR or shader failure. Mipmapped textures with 2/8/16x device-capped anisotropy, procedural limestone micro-normal grain. Existing maps keep previous renderer. Inspection quality selector compares Classic/Balanced/High. Geometry and navigation unchanged. WebGL shader compilation and device performance not yet verified.

V88: foliage spatial cells with deterministic distance/quality LOD, large material batches split into up to six regions for frustum culling, disposal of non-collision source geometry, reduced shadow update frequency and adaptive shadow/texture resolution, unused bloom framebuffer resized to 1x1 in balanced mode. Inspection page includes user-triggered five-second fixed-view pan benchmark (one-second warm-up) reporting actual measured FPS, p95 frame time, draw calls and triangles. No device benchmark results claimed yet. Collision and navigation unchanged.

V89 calibration: user screenshot showed dark stone, low apparent resolution and insufficient visual realism. Repository contains all 15 expected images, but actual device decode and shaders are not verified. Shared calibrated daylight/afternoon/sunset/night settings, retained sky environment in low quality, bounded warm limestone photo derivation, separate plaster, less harsh stone normals, minimum 0.9 auto pixel ratio (subject to device ratio), explicit high/balanced URLs, runtime diagnostics and fixed restaurant/plaza comparison views. This is diagnosis and correction, not visual acceptance. Next V90 GLTF integration, V91 benchmark architecture. V92–V100 revised roadmap per conversation.

V90.1: restaurant hero zone, Beit el Jabal restaurant/roof terrace, seven readable identities, moved restaurant stair from y=440 to y=320 to separate it from the entrance, nosings and handrails on three stairs, terrace model slots, local glTF 2.0 bistro/rail/lantern kit, pinned official Three.js r170 GLTFLoader and BufferGeometryUtils (MIT; existing THREE-LICENSE.txt). Original models are authored in this pass, not externally sourced photorealistic assets. External asset acquisition is a separate next step. Full collision/navigation checked. Browser rendering and visual acceptance pending.

V90.2: CC0 Poly Haven cafe furniture, cast-iron lamps and terracotta pot selected. Build-only API downloads 1K glTF and dependencies, validates source size/MD5 and records SHA-256, enforces package size and safe paths, publishes atomically only when complete. Browser same-origin manifest gate, normalized bounds, per-slot model fallback, diagnostics counts. Source files not verified downloaded in this session; workflow and browser acceptance pending. No collision changes. Source credits: https://polyhaven.com/a/outdoor_table_chair_set_01 (James Ray Cock), https://polyhaven.com/a/street_lamp_01 (Josh Dean), https://polyhaven.com/a/planter_pot_clay (Amal Kumar).
