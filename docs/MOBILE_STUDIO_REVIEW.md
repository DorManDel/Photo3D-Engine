# Reconstruction Mobile Studio - review checklist
Approved layout: 33% default of available reconstruction workspace, 50/67/75% snap points, expanded workspace, hybrid glass/dark studio, desktop viewport left and controls right, Debug tab + overlay.
The layout adapter reuses existing DOM controls and existing MediaPipe inference/export; it does not generate extra head geometry or fuse views. Existing Photo Lab, motion and other workspace views are not redesigned. Research importer remains under Research.
## Device acceptance (not yet run)
1. Open #reconstruction on phone portrait: top viewport stays pinned, only lower controls scroll; rotate screen and inspect short-height layout. Switch to another workspace and back.
2. Select front photo, optional references collapsed; Generate yields real face mesh. Verify status and previous report, GLB export from Export tab, reset and re-run.
3. Drag handle and use snap buttons at 33/50/67/75, expand/exit; keyboard separator arrows, Home/End and Escape; no document overflow. Desktop >=880px and >=500px height shows side-by-side panels.
4. One-finger orbit, two-finger pinch, wheel and reset camera; rear reveals open surface, not reconstructed head. Verify real triangle tap ID and vertex indices. Debug overlay and tab mirror mode; Source marks inferred geometry and open borders; Error is neutral because accuracy is unknown.
5. Run offline contract tests and existing browser regression (real inference, GLB, research import, other workspaces). Physical device acceptance separately required. No production deployment implied.
