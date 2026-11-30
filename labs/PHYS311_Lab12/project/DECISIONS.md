# Week 12 — Decisions

## Decision 1 — Keep the existing scene engine
**Situation:** The Lab 10 project already supports circle collisions, launch controls, fixed timesteps, and rendering.
**Decision:** Extend its contact solver with tangential impulse rather than rewriting the engine.
**Consequence:** Keeps the MUST tier achievable while preserving the original module separation.

## Decision 2 — Conservative mode as a resettable switch
**Situation:** Dissipative terms obscure whether energy changes come from numerical error or intended physics.
**Decision:** Make a conservative checkbox that resets the scene with zero friction, drag, gravity, and spring driving, and restitution one.
**Consequence:** Tests are easier to interpret; turning the switch on resets the scene.

## Decision 3 — Defer nonessential visual polish
**Situation:** Spin visualization and pockets are optional, while a deployed, validated simulation is required.
**Decision:** Keep spin indicators and pockets outside the Week 12 MUST implementation.
**Consequence:** Prioritize core physics, diagnostics, tests, and deployment before cosmetic work.

## Week 13 — final scope and polish (November 29)
- SHOULD: spin direction and angular velocity implemented with orientation spokes and signed rad/s labels on rotating discs.
- SHOULD: adjustable friction coefficient retained, controls clarified, conservative mode restricts the scene to billiards and disables incompatible controls. On-page explanation describes energy transfer and losses.
- SHOULD: timestep convergence and validation report completed; actual headless results saved in VALIDATION-RESULTS.json.
- Subtraction pass: removed the misleading all-body collision flash and disabled trails by default. Retained meaningful grid, scale and orientation indicators.
- Accessibility: explicit focus outline, keyboard shortcuts avoid focused buttons and links, keyboard launch equivalent, text labels rather than color alone. Responsive layout and touch-sized buttons added.
- COULD: pockets, multiple racks, cue animation, sound and realistic rolling resistance deferred; no new gameplay features in the final week.
- Verification: headless engine study rerun from committed source in a JavaScript runtime. Fresh browser and real-phone tests require independent verification; responsive styling is not a substitute for testing a physical device.
