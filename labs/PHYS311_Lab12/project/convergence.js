import {World} from './engine/World.js';
import {Body} from './engine/Body.js';
import {vec} from './engine/Vec2.js';
import {Euler,EulerCromer,VelocityVerlet} from './engine/Integrators.js';
import {QuadraticDrag} from './engine/Forces.js';
import {resolveContact} from './engine/Collision.js';
import {collisionBox,springChain,mulberry32} from './scenes/scenes.js';
const dt=1/240;
const loss=w=>Object.values(w.ledger).reduce((a,b)=>a+b,0);
function run(w,h,T){w.captureBaseline();let maxE=0,maxP=0,maxL=0,increase=0,last=w.kineticEnergy();for(let i=0;i<Math.round(T/h);i++){w.step(h);const d=w.drift(),k=w.kineticEnergy();maxE=Math.max(maxE,Math.abs(d.dE));maxP=Math.max(maxP,d.dp);maxL=Math.max(maxL,Math.abs(d.dL));increase=Math.max(increase,k-last);last=k;}return {maxE,maxP,maxL,increase,steps:w.steps,contacts:w.collisionCount,finalE:w.totalEnergy(),initialE:w.baseline.E,ledger:{...w.ledger},residual:w.baseline.E-w.totalEnergy()-loss(w),finalDrift:w.drift().dE};}
function pair(e=1,mu=0,m=1,r=.5){const w=new World({integrator:new EulerCromer()});w.friction=mu;w.add(new Body({pos:vec(-r,0),vel:vec(2,1),mass:m,radius:r,restitution:e}),new Body({pos:vec(r,0),vel:vec(0,0),mass:m,radius:r,restitution:e}));return w;}
export function study(){
const rates=[60,120,240,480,960,7680];const convergence=[EulerCromer,VelocityVerlet].map(I=>{const ref=springChain();ref.integrator=new VelocityVerlet();run(ref,1/7680,2);const yref=ref.bodies[3].pos.y;const rows=rates.map(n=>{const w=springChain();w.integrator=new I();run(w,1/n,2);const y=w.bodies[3].pos.y;return {dt:'1/'+n,y,error:Math.abs(y-yref)};});return {integrator:I.name,reference:yref,rows:rows.map((r,i)=>({...r,ratio:i&&i<5?rows[i-1].error/r.error:null}))};});
const long=run(collisionBox({n:20,e:1,seed:7}),dt,60),isolated=run(collisionBox({n:10,e:1,seed:7,walls:false,spread:2.6}),dt,12);
const compare=[Euler,EulerCromer,VelocityVerlet].map(I=>{const w=springChain();w.integrator=new I();return {integrator:I.name,...run(w,dt,2)};});
const stress=[60,120,240,480].map(n=>{const w=collisionBox({n:50,e:1,seed:7,spread:2});for(const b of w.bodies)b.vel=b.vel.scale(5);return {dt:'1/'+n,...run(w,1/n,3)};});
const small=pair(1,0,.17,.05);const reduction=run(small,dt,.1);
const a=pair(1,.2);a.bodies[0].pos.x=-.499999;a.captureBaseline();resolveContact(...a.bodies,null,.2,a.ledger);const analytic={omegaA:a.bodies[0].omega,omegaB:a.bodies[1].omega,jn:a.bodies[1].vel.x,jt:a.bodies[1].vel.y,pError:a.momentum().sub(a.baseline.p).len(),energyBefore:a.baseline.E,energyAfter:a.totalEnergy(),ledger:a.ledger,residual:a.baseline.E-a.totalEnergy()-loss(a)};
const rnd=mulberry32(42);let pError=0,positiveKE=0,maxResidual=0,contacts=0;
for(let i=0;i<100;i++){const w=pair(rnd(),rnd());w.bodies[0].vel=vec(1+4*rnd(),2*rnd()-1);w.bodies[0].pos.x=-.499999;w.captureBaseline();if(resolveContact(...w.bodies,null,w.friction,w.ledger))contacts++;pError=Math.max(pError,w.momentum().sub(w.baseline.p).len());positiveKE=Math.max(positiveKE,w.totalEnergy()-w.baseline.E);maxResidual=Math.max(maxResidual,Math.abs(w.baseline.E-w.totalEnergy()-loss(w)));}
const dissipative=collisionBox({n:20,e:.6,seed:7});dissipative.friction=.2;const ledger=run(dissipative,dt,20);
const drag=new World({integrator:new EulerCromer()});drag.add(new Body({pos:vec(0,0),vel:vec(5,0),mass:1}));drag.addForce(new QuadraticDrag(.05));const dragRun=run(drag,dt,2);
const perf=[20,50,250].map(n=>{const w=collisionBox({n});w.step(dt);return {n,checks:w.stats.checks};});
return {convergence,long,isolated,compare,stress,reduction,analytic,random:{contacts,pError,positiveKE,maxResidual},ledger,dragRun,perf};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('convergence.js'))console.log(JSON.stringify(study(),null,2));
