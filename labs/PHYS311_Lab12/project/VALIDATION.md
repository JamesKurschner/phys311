# Week 13 — Validation: Spin Billiards

## B1 — Headless convergence study
Actual JavaScript engine runs on November 29, 2026. Six-body spring chain, k=40 N/m, T=2 s, observable: fourth body y-coordinate in m. Reference Verlet at DT=1/7680 s: -0.15684316520632682 m. The smooth spring isolates integration error from discontinuous impacts.

| DT (s) | Euler-Cromer y | Error | Ratio | Verlet y | Error | Ratio |
|---|---:|---:|---:|---:|---:|---:|
|1/60|-0.167792163|0.010948998|—|-0.156145980|0.000697185|—|
|1/120|-0.161628505|0.004785340|2.288|-0.156669782|0.000173383|4.021|
|1/240|-0.159067016|0.002223850|2.152|-0.156799906|0.000043260|4.008|
|1/480|-0.157913264|0.001070099|2.078|-0.156832385|0.000010780|4.013|
|1/960|-0.157367815|0.000524650|2.040|-0.156840502|0.000002663|4.048|
|1/7680|-0.156907646|0.000064481|—|-0.156843165|0|—|

Order log2(ratio) approaches 1 for Euler-Cromer and 2 for Verlet, consistent with their general smooth position accuracy. This does not establish second-order collision timing.

## B2 — Conservation results
20 elastic discs, seed 7, walls on, no gravity, friction or drag, Euler-Cromer, DT=1/240 s, 60 s, 14400 steps, 297 contacts. Final absolute relative energy error 2.7049424e-16; maximum 5.4098848e-16. Isolated 10-disc box, seed 7, spread 2.6 m, walls off, 12 s, 2880 steps: maximum relative momentum error 1.4703047e-16 and angular momentum error 0.04494442. Wall impulses exchange momentum with the environment; overlap correction changes orbital angular momentum.

| Integrator (spring chain, 2 s, DT=1/240) | Maximum relative energy drift |
|---|---:|
| Euler | 0.6022087985 |
| Euler-Cromer | 0.0162044199 |
| Velocity Verlet | 0.0002905075 |

Stress case: 50 crowded elastic discs, seed 7, spread 2 m, velocities multiplied by five, 3 s.

| DT | Contacts | Maximum relative energy drift |
|---|---:|---:|
|1/60|289|7.2517153e-16|
|1/120|357|7.2517153e-16|
|1/240|388|8.7020584e-16|
|1/480|377|5.8013722e-16|

Worst tested stress energy error 8.7020584e-16. Impact counts differ with DT despite energy conservation.

## B3 — Analytic limit and dissipation ledger
Proposal test 1: two 0.17 kg discs, radius .05 m, initial velocity (2,1) and (0,0) m/s, frictionless elastic isolated collision, DT=1/240 s, duration .1 s, 24 steps, 1 collision. Max relative energy error zero, momentum error 7.301571e-17; tolerances .003 and 1e-9 respectively.

Proposal test 2: equal 1 kg disks, radius .5 m, same velocities, e=1, friction .2, horizontal contact normal, tiny initial overlap to invoke solver. Predicted normal impulse 2 N s, tangential impulse 1/6 N s and spin -2/3 rad/s each. Measured 2, .16666666666666666, -.6666666666666666 for both spins (0% error at reported precision); momentum change zero. Energy 2.5 -> 2.4166666666666665 J; friction loss .08333333333333333 J, residual 1.52656e-16 J.

100 seeded randomized contacts with varied initial velocity, e and friction: 100 impacts, max absolute momentum change 0 kg m/s, max positive KE change 0 J, max ledger residual 2.220446e-15 J.

20 s inelastic box, e=.6, friction=.2, 4800 steps, 48 contacts: E0=105.0732518394 J, Ef=4.6408084781 J; normal loss=43.6055204598 J, friction loss=12.3776337754 J, wall loss=44.4492891260 J. Residual -1.421085e-14 J, within 1e-9 J. Normal loss is 0.5(1-e²)vn²/kn; friction loss is -(jt vt + .5 kt jt²); walls use kinetic energy difference across the wall operation.
Quadratic drag only: m=1 kg, v0=5 m/s, b=.05 kg/m, Euler-Cromer, T=2 s. Integrated b|v|³=6.9414672378 J; actual loss=6.9475752260 J; residual .0061079883 J (0.08792%, below 1% tolerance). Trapezoidal work integration is approximate.

## B4 — Limitations
Default DT=1/240 s. Tested smooth range 1/60–1/7680 and crowded elastic range 1/60–1/480; not universal stability bounds. At 20 m/s a ball travels .0833 m per default step; tunneling and contact timing remain possible. Relative angular momentum error reached 4.49% in the isolated box due to overlap correction. No continuous collision detection, rolling resistance, pockets, 3D spin or cue deformation. Prototype discs and table are larger than a realistic billiards table. Brute-force pair checks per step: 20 balls=190; 50=1225; 250=31125. FPS degradation threshold not measured. External grabs, launches and parameter changes invalidate the closed-system ledger. Real phone and fresh browser verification are outstanding.
