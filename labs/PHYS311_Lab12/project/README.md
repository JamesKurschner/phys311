# Spin Billiards — Interactive Billiards: Spin and Collision Physics

Launch balls, adjust bounce and friction, and watch translation transfer into spin.

[Live simulation](https://jameskurschner.github.io/phys311/labs/PHYS311_Lab12/project/) | [Repository](https://github.com/JamesKurschner/phys311/tree/main/labs/PHYS311_Lab12/project)

## What it does
An extension of Lab 10 with tangential collision impulses, spin, conservative test mode, and independent normal, friction, wall and drag energy-loss accounting.

## Physics
F=ma, I=½mR², E=½mv²+½Iω²+U. Normal impulse jn=−(1+e)vn/(1/mA+1/mB). Tangential impulse jt=clamp(−vt/kt,−μjn,+μjn), where kt=1/mA+1/mB+RA²/IA+RB²/IB. Spin changes by torque impulse divided by I. Quadratic drag F=−b|v|v. Walls transfer momentum to the environment. Default Euler-Cromer DT=1/240 s; Euler and Verlet selectable. SI units.

## Controls
Space pause, period step, R reset, D debug, +/- playback speed. Pointer grab or slingshot. Keyboard launch: enter position and velocity and press Launch. Friction slider resets; conservative checkbox resets with μ=drag=gravity=0 and e=1, disables spring grabbing. Reset before controlled tests; launching injects energy. Orientation spokes show spin; signed angular velocity labels identify rate and direction (+ counterclockwise, − clockwise). The scale bar is 1 m.

## Validation
| Test | Measured | Target |
|---|---|---|
| Elastic isolated impact | 0 energy drift; 7.30e-17 relative momentum error | <.003; <1e-9 |
| Spin impulse | -0.6666666667 rad/s each | -2/3 rad/s |
| Elastic 60 s box | 5.41e-16 max relative energy error | <.003 |
| Isolated box | 1.47e-16 relative momentum error | Round-off |
| 100 randomized impacts | 0 positive KE increase | No increase |
| Inelastic ledger | -1.42e-14 J | <1e-9 J absolute |
| Drag ledger | .08792% | <1% |
| Verlet convergence | Ratio approximately 4 | Second order |

See [VALIDATION.md](VALIDATION.md) and [raw numerical results](VALIDATION-RESULTS.json). Actual results from headless JavaScript engine execution.

## Limitations
Overlap correction changes angular momentum, collision timing depends on timestep, and very fast discs can tunnel. No realistic rolling resistance, pockets, or cue deformation. Drag ledger is approximate; grabs and launches are external work. Real-phone and fresh browser checks remain pending.

## Architecture
engine/ contains physics; scenes/ builds worlds; render/ handles canvas, camera, HUD; main.js, ui.js and input.js connect controls. Headless convergence script imports the engine.

## Run locally
From this directory run python -m http.server 8000 and visit http://localhost:8000. Node 20+: node convergence.js or npm run test:week12.

## Credits and references
PHYS 311 Labs 9–13 and Week 11 proposal; course rigid-body impulse and conservation equations. ChatGPT assisted with code, numerical testing and documentation. Independently verify the submission.
