# Avatar Engine roadmap and benchmark protocol

Status: owner-approved direction, implementation pending unless evidence states otherwise. Existing M1b browser surface and M1c offline research bridge remain unchanged.

| Milestone | Deliverable | Acceptance gate |
|---|---|---|
| M1d | Portable portrait surface pipeline + independent GLB viewer | Real local photo to textured GLB, valid indices/UV/material, no-face and invalid input tests; browser/mobile and desktop |
| M2 | Capture adapters and benchmark baseline | Photo, multi-photo, video keyframes; stable input contract; matched device trials and stage timings |
| M3 | Complete head and provenance inspector | Distinguish observed support, inferred, generated and missing; validate unseen views; independent calibrated uncertainty |
| M4 | Full-body and modular avatar | Scale and pose, seams, hair/eyes/hands/clothing, reference comparison |
| M5 | Game-ready optimization & rig | Region density, LOD, PBR maps, animation, GLB then validated engine adapters |
| M6 | Live capture & local worker | Face/body stream, timestamped frames, drop/backpressure, explicit pairing, latency & quality |
| M7 | Avatar runtime adapters | Game engine, virtual camera, video rig and portable UI; user-approved editor changes |

## Shared contracts
CaptureInput -> CaptureSession -> QualityGate -> ReconstructionBackend -> CanonicalAvatar -> Optimize/Rig -> Export + ValidationReport. Input adapters: local photo, multi-view, file video, live face/body stream. Runtime adapters: mobile browser, desktop browser, local CPU/GPU worker. Never silently upload private photos.

## Provenance and precision
Per region/triangle: source view IDs, visibility, support count, reconstruction method (observed-supported / inferred / generated / missing), confidence optional and calibrated independently. Visible image pixels do not prove accurate geometry. Report area-weighted coverage, not count-weighted triangles; leave uncalibrated scores unknown. Compare held-out images with reprojection error (pixels/normalized), silhouette IoU, landmark error, and metric geometry only against calibrated scan/reference. Show limitations, no fabricated confidence.

## Benchmark lab
Same permissioned dataset/version, same input resolution, preset, model version, runtime and output contract; separate cold/warm, at least 5 warm trials initially, report median/range, use more repeats before p95. Test mobile browser vs desktop browser first, then local GPU worker; do not equate different backends/quality. Log preprocessing/inference/mesh/texture/export/transfer timings, end-to-end wall time, peak RAM/VRAM where measurable, device/OS/browser, battery/thermal observations, dropped frames/FPS for live, triangles, file size, quality and failures. Remote worker measures network separately. Unknown metrics remain blank. No private images in repo.

Sprint review: hypothesis -> implementation -> repeatable experiment -> evidence -> scorecard -> regression decision. Score 0–5 each for correctness, fidelity, latency, robustness, UX (weights initially equal); failed required gates block advancement irrespective of score. Never claim actual performance without runs. Version benchmark records and store consented references locally.

## Viewer direction
Orbit, zoom, wireframe, face/head/full body scope, capture mode, quality presets and face detail priority, provenance color overlay, observed vs generated coverage, compare reference, performance panel, export. Draft targets 5k/1K, Game 50k/2K, High 150k/4K, Ultra 500k/8K are proposed, not measured. Geometry, materials and rig are separate; arbitrary shaders need engine adapters.

No implementation, releases or deployments are implied by this roadmap.
