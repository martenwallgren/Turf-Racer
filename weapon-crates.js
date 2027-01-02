function createWeaponCrates1198({scene,boxGeo,boxMat,boxMeshes,renderer,cam,weaponIcon972,ib,ib2}){
// Turf Racer shared weapon crate presentation. All tracks use this module; keep track-specific spawn and reward rules in their engines.
// Shared Turf Racer weapon crates: one soft aura texture, no dynamic lights.
var boxAura1193=null,boxCore1193=null;
function initWeaponCrateGlow1198(){
 let cv=document.createElement('canvas');cv.width=cv.height=128;let cx=cv.getContext('2d'),g=cx.createRadialGradient(64,64,3,64,64,64);
 g.addColorStop(0,'rgba(255,255,255,.92)');g.addColorStop(.24,'rgba(183,245,255,.76)');g.addColorStop(.49,'rgba(125,215,255,.27)');g.addColorStop(.72,'rgba(173,146,255,.10)');g.addColorStop(1,'rgba(125,160,255,0)');cx.fillStyle=g;cx.fillRect(0,0,128,128);
 for(let [x,y,r] of [[30,40,5],[92,28,4],[97,78,6],[43,102,4],[67,13,3]]){let a=cx.createRadialGradient(x,y,0,x,y,r*2);a.addColorStop(0,'rgba(255,255,255,.9)');a.addColorStop(.3,'rgba(160,230,255,.45)');a.addColorStop(1,'rgba(140,200,255,0)');cx.fillStyle=a;cx.fillRect(x-r*2,y-r*2,r*4,r*4);}
 boxAura1193=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),color:0xffffff,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending});
 boxCore1193=new THREE.MeshPhongMaterial({color:0xe9f9ff,emissive:0x9be5ff,emissiveIntensity:.48,shininess:100,specular:0xffffff});
}
function addBoxMesh1193(){let m=new THREE.Mesh(boxGeo,boxCore1193||boxMat);m.visible=false;scene.add(m);if(boxAura1193){let glow=new THREE.Sprite(boxAura1193);glow.visible=false;glow.scale.set(6.6,6.6,1);glow.renderOrder=2;scene.add(glow);m.userData.aura1193=glow;}boxMeshes.push(m);return m;}


// One pooled fragment mesh for visible pickups, regardless of which racer collects the crate.
var crateBurst1361=null,crateBurstDummy1361=null;
function renderWeaponCrates1198(world,pl,t){
 while(boxMeshes.length<world.boxes.length)addBoxMesh1193();
 let bursts=[];
 for(let i=0;i<boxMeshes.length;i++){let b=world.boxes[i],m=boxMeshes[i],glow=m.userData.aura1193;
  let near=!!b&&((b.rowX1189??b.x)-pl.x)**2+((b.rowZ1189??b.z)-pl.z)**2<260*260;
  let timer=b?.t??999,burst=timer>2.16&&timer<=2.6,returning=timer>0&&timer<.42,ready=timer<=0;
  let f=burst?Math.max(0,Math.min(1,(2.6-timer)/.44)):returning?1-timer/.42:1;
  if(near&&burst)bursts.push({b,i,f});
  m.visible=near&&(ready||returning||(burst&&f<.12));if(glow)glow.visible=near&&(ready||burst||returning);
  if(!near||!(ready||burst||returning))continue;
  let scale=burst?Math.max(.03,1-f*8):returning?Math.max(.03,f*f*(3-2*f)):1;
  m.position.set(b.x,b.y+2,b.z);m.scale.setScalar(scale);m.rotation.y=t/600;m.rotation.x=t/900;
  if(glow){let size=ready?6.7+.65*Math.sin(t*.004+i*1.7):burst?(9+14*f)*(1-f):2+8*Math.sin(f*Math.PI*.65);glow.position.copy(m.position);glow.scale.set(size,size,1);}
 }
 if(!crateBurst1361&&bursts.length){crateBurst1361=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff}),384);crateBurst1361.instanceMatrix.setUsage(THREE.DynamicDrawUsage);crateBurst1361.frustumCulled=false;crateBurst1361.count=0;crateBurst1361.name='Weapon crate white-blue pickup explosion fragments';scene.add(crateBurst1361);crateBurstDummy1361=new THREE.Object3D();}
 if(crateBurst1361){let count=0,d=crateBurstDummy1361;for(let {b,i,f} of bursts){for(let j=0;j<12&&count<384;j++){let a=j*2.399+i*.73,r=(3.8+3.1*Math.sin(j*1.93)**2)*f,y=b.y+2+(1.6+3.8*Math.sin(j*2.15)**2)*f-1.6*f*f,scale=(.28+.55*Math.sin(j*1.43)**2)*(1-f);d.position.set(b.x+Math.cos(a)*r,y,b.z+Math.sin(a)*r);d.rotation.set(a+f*7,j+f*5,a*.4-f*4);d.scale.setScalar(Math.max(.01,scale));d.updateMatrix();crateBurst1361.setMatrixAt(count,d.matrix);crateBurst1361.setColorAt(count,new THREE.Color(j%3===0?0xffffff:0x9deaff));count++;}}crateBurst1361.count=count;crateBurst1361.visible=count>0;if(count){crateBurst1361.instanceMatrix.needsUpdate=true;crateBurst1361.instanceColor.needsUpdate=true;}}
}
var rouletteOwner1191=null;
function initWeaponRoulette1198(){let rouletteStyle1191=document.createElement('style');
rouletteStyle1191.textContent='#item.roulettePending1191,#item2.roulettePending1191{opacity:1!important;pointer-events:none!important;border-color:var(--team1191,#16f5e5)!important;box-shadow:0 0 12px var(--team1191,#16f5e5)!important}#item.rouletteReveal1192,#item2.rouletteReveal1192{animation:weaponReveal1192 480ms ease-out both;transform-origin:center;z-index:112;pointer-events:none!important} @keyframes weaponReveal1192{0%{transform:scale(1);border-color:white;box-shadow:0 0 30px 7px var(--team1191,#16f5e5),inset 0 0 24px 6px white}20%{transform:scale(1.48);border-color:white;box-shadow:0 0 30px 8px var(--team1191,#16f5e5),inset 0 0 24px 5px var(--team1191,#16f5e5)}48%{transform:scale(1.30);box-shadow:0 0 18px 4px var(--team1191,#16f5e5)}76%{transform:scale(.96);box-shadow:0 0 7px var(--team1191,#16f5e5)}100%{transform:scale(1);border-color:white;box-shadow:none}}#item.rouletteReveal1192 svg,#item2.rouletteReveal1192 svg{animation:weaponIconReveal1192 480ms ease-out both}@keyframes weaponIconReveal1192{0%{filter:drop-shadow(0 0 9px white)}24%{filter:drop-shadow(0 0 7px white)}100%{filter:none}}';
rouletteStyle1191.textContent+='#item.pickupTarget1193,#item2.pickupTarget1193{opacity:.65!important;pointer-events:none!important;border-color:var(--team1191,#16f5e5)!important} .pickupFly1193{position:fixed;left:0;top:0;width:54px;height:54px;pointer-events:none;z-index:111;will-change:transform,opacity;display:grid;place-items:center;filter:drop-shadow(0 0 7px #c5f5ff) drop-shadow(0 0 12px var(--team1191,#16f5e5))}.pickupFly1193 svg{width:100%;height:100%}';
rouletteStyle1191.textContent+='#item.pickupTarget1193,#item2.pickupTarget1193{opacity:1!important;box-shadow:0 0 16px 3px var(--team1191,#16f5e5),inset 0 0 9px var(--team1191,#16f5e5)!important}.pickupTrail1196{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:110;overflow:visible}#item.rouletteReveal1192::before,#item2.rouletteReveal1192::before{content:"";position:absolute;inset:-3px;border:3px solid var(--team1191,#16f5e5);border-radius:50%;pointer-events:none;animation:weaponRing1196 480ms ease-out both}@keyframes weaponRing1196{0%{transform:scale(.90);opacity:1}100%{transform:scale(1.65);opacity:0}}#item.rouletteReveal1192::after,#item2.rouletteReveal1192::after{content:attr(data-reveal1196);position:absolute;bottom:calc(100% + 7px);left:50%;transform:translateX(-50%);white-space:nowrap;font:900 11px system-ui;letter-spacing:.04em;color:white;background:#09121de8;border:1px solid var(--team1191,#16f5e5);border-radius:9px;padding:4px 7px;box-shadow:0 0 8px var(--team1191,#16f5e5);pointer-events:none}';
document.head.appendChild(rouletteStyle1191);}
function pickupOrigin1193(b){let p=new THREE.Vector3(b.x,b.y+2,b.z).project(cam),rect=renderer.domElement.getBoundingClientRect();let x=rect.left+(p.x+1)*rect.width/2,y=rect.top+(1-p.y)*rect.height/2;if(!Number.isFinite(x)||!Number.isFinite(y)||p.z>1||p.z< -1){x=rect.left+rect.width*.5;y=rect.top+rect.height*.72;}return {x:Math.max(rect.left+15,Math.min(rect.right-15,x)),y:Math.max(rect.top+15,Math.min(rect.bottom-15,y))};}
function queueWeapon1191(w,item,slot,pool,bx){let q=w.weaponRoulette1191||(w.weaponRoulette1191=[]);q.push({item,slot,pool:[...new Set([...pool,item])],start:null,lastIcon:null,button:null,revealed:false,origin:pickupOrigin1193(bx),flyEl:null});}
function removePickup1193(a){if(a.flyEl){a.flyEl.remove();a.flyEl=null;}if(a.trail1196){a.trail1196.remove();a.trail1196=null;}}
function stepPickup1193(a,button,age,team){
 if(!a.flyEl){let el=document.createElement('div');el.className='pickupFly1193';el.style.setProperty('--team1191',team);el.innerHTML='<svg viewBox="0 0 48 48"><path d="M24 3L44 14V35L24 45L4 35V14Z" fill="#daf7ff" stroke="white" stroke-width="2"/><path d="M24 25L44 14V35L24 45Z" fill="#80c7ed"/><path d="M4 14L24 25V45L4 35Z" fill="#b7e5ff"/><path d="M4 14L24 25L44 14M24 25V45" fill="none" stroke="white" stroke-width="1.5"/></svg>';let trail=document.createElementNS('http://www.w3.org/2000/svg','svg');trail.setAttribute('class','pickupTrail1196');trail.innerHTML='<path fill="none" stroke="'+team+'" stroke-width="13" stroke-linecap="round" opacity=".28"/><path fill="none" stroke="'+team+'" stroke-width="6" stroke-linecap="round" opacity=".85"/><path fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>';document.body.appendChild(trail);document.body.appendChild(el);a.trail1196=trail;a.flyEl=el;}
 let rect=button.getBoundingClientRect(),toX=rect.left+rect.width*.5,toY=rect.top+rect.height*.5,p=Math.max(0,Math.min(1,age/420));
 function point(u){let e=u*u*(3-2*u);return [a.origin.x+(toX-a.origin.x)*e,a.origin.y+(toY-a.origin.y)*e-42*Math.sin(Math.PI*u)];}
 let xy=point(p),path='';for(let j=0;j<=8;j++){let t=Math.max(0,p-.34)+Math.min(.34,p)*j/8,q=point(t);path+=(j?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)+' ';}for(let node of a.trail1196.children)node.setAttribute('d',path);
 a.flyEl.style.transform='translate3d('+(xy[0]-27)+'px,'+(xy[1]-27)+'px,0) scale('+(1+.20*Math.sin(Math.PI*p)-.30*p)+') rotate('+(p*130)+'deg)';
 a.flyEl.style.opacity='1';
}

function resetRouletteButton1192(button,w){button.classList.remove('roulettePending1191','rouletteReveal1192','pickupTarget1193');button.style.removeProperty('--team1191');delete button.dataset.reveal1196;let item=button===ib2?w?.player?.reserve:w?.player?.item;button.dataset.item=item||'';button.classList.toggle('has',!!item);button.classList.toggle('loaded',!!item);button.innerHTML=weaponIcon972(item);}
function clearWeaponRoulette1191(){if(rouletteOwner1191){let owner=rouletteOwner1191;(owner.weaponRoulette1191||[]).forEach(removePickup1193);owner.weaponRoulette1191=[];resetRouletteButton1192(ib,owner);resetRouletteButton1192(ib2,owner);}rouletteOwner1191=null;}
function stepWeaponRoulette1191(w,now){
 let q=w.weaponRoulette1191;if(!q?.length&&!rouletteOwner1191)return;
 if(rouletteOwner1191&&rouletteOwner1191!==w)clearWeaponRoulette1191();rouletteOwner1191=w;
 if(!q?.length){clearWeaponRoulette1191();return;}
 // Reserve moves to the main slot if the already-loaded main weapon is used.
 for(let a of q){if(a.slot===1&&w.player.reserve!==a.item&&w.player.item===a.item){a.slot=0;a.lastIcon=null;a.revealed=false;}}
 w.weaponRoulette1191=q=q.filter(a=>{let keep=(a.slot?w.player.reserve:w.player.item)===a.item;if(!keep)removePickup1193(a);return keep;});
 if(!q.length){clearWeaponRoulette1191();return;}
 let activeButtons=new Set(),flight=420,rolling=930,reveal=480;
 for(let a of q){
 let button=a.slot?ib2:ib;if(activeButtons.has(button))continue;
 if(a.button&&a.button!==button){resetRouletteButton1192(a.button,w);a.lastIcon=null;a.revealed=false;}a.button=button;
 if(a.start===null)a.start=now;let age=now-a.start;
 if(age>=flight+rolling+reveal){removePickup1193(a);a.done=true;continue;}
 activeButtons.add(button);let team='#'+(w.player.teamColor||0x16f5e5).toString(16).padStart(6,'0');button.style.setProperty('--team1191',team);
 if(age<flight){button.classList.add('roulettePending1191','pickupTarget1193');button.classList.remove('rouletteReveal1192');if(a.lastIcon!=='__pickup'){button.innerHTML='';a.lastIcon='__pickup';}stepPickup1193(a,button,age,team);continue;}
 removePickup1193(a);button.classList.remove('pickupTarget1193');age-=flight;
 let tick=age<650?Math.floor(age/65):10+Math.floor((age-650)/130),icon=age<rolling?a.pool[tick%a.pool.length]:a.item;
 if(icon!==a.lastIcon){button.innerHTML=weaponIcon972(icon);a.lastIcon=icon;}
 if(age<rolling){button.classList.add('roulettePending1191');button.classList.remove('rouletteReveal1192');}
 else if(!a.revealed){a.revealed=true;button.dataset.reveal1196=({'SKOTT':'SHOT','GRANAT':'GRENADE','MINA':'MINE','TEAM JUMP':'TEAM JUMP','JET POWER':'JET POWER','MAGNETIC SHIELD':'SHIELD','SHARK ATTACK':'SHARK ATTACK'})[a.item]||a.item;button.classList.remove('roulettePending1191');button.classList.add('rouletteReveal1192');}
 }
 w.weaponRoulette1191=q.filter(a=>!a.done);
 for(let button of [ib,ib2])if(!activeButtons.has(button)&&(button.classList.contains('roulettePending1191')||button.classList.contains('rouletteReveal1192')))resetRouletteButton1192(button,w);
 if(!w.weaponRoulette1191.length)clearWeaponRoulette1191();
}


return {initWeaponCrateGlow1198,addBoxMesh1193,renderWeaponCrates1198,initWeaponRoulette1198,queueWeapon1191,stepWeaponRoulette1191,clearWeaponRoulette1191,weaponRouletteActive1198:()=>!!rouletteOwner1191};
}
