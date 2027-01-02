/* Shared WIP Mount Fuji Drift route and scenery. */
(function(G){
const ID='mount-fuji-drift-1200',NAME='Mount Fuji Drift';
function previousRoute1216(T){let k=[[-380,620,0],[-230,620,0],[-70,620,0],[75,614,3],[190,600,22],[232,582,115],[178,568,203],[78,560,212],[20,552,298],[-65,545,311],[-143,539,230],[-220,530,196],[-322,511,224],[-362,492,316],[-280,476,388],[-138,459,412],[-25,444,456],[36,431,526],[-5,418,575],[-93,403,603],[-208,386,644],[-250,368,717],[-146,352,770],[25,335,775],[164,316,790],[285,300,851],[300,281,952],[205,266,1005],[35,249,1019],[-118,233,1000],[-192,217,1063],[-120,201,1150],[50,186,1182],[170,169,1230],[196,153,1310],[119,138,1374],[-50,123,1370],[-190,107,1410],[-210,91,1490],[-128,76,1555],[-45,70,1587],[35,66,1560],[120,62,1512],[196,59,1526],[260,58,1594],[320,58,1620],[390,58,1620],[535,70,1600],[650,155,1450],[735,310,900],[735,465,320],[590,590,-130],[230,620,-220],[-200,620,-185],[-365,620,-105]],c=new T.CatmullRomCurve3(k.map(p=>new T.Vector3(...p)),true,'centripetal');c.arcLengthDivisions=4000;c.updateArcLengths();let points=c.getSpacedPoints(600).map(p=>({x:p.x,y:p.y,z:p.z,w:14,b:0})),finish=0,best=Infinity;for(let i=0;i<600;i++){let p=points[i],d=Math.hypot(p.x-390,p.z-1620);if(d<best){best=d;finish=i;}let a=points[(i+594)%600],b=points[(i+6)%600],ux=p.x-a.x,uz=p.z-a.z,vx=b.x-p.x,vz=b.z-p.z;p.b=-.13*Math.tanh(Math.atan2(ux*vz-uz*vx,ux*vx+uz*vz)*1.6);}let at=(x,z)=>{let b=Infinity,j=0;for(let i=0;i<finish;i++){let p=points[i],d=(p.x-x)**2+(p.z-z)**2;if(d<b){b=d;j=i;}}return j;},ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};let gravity=[at(76,1190),at(82,1380)],jump=[at(65,1378),at(-12,1370)],tunnels=[[at(-148,770),at(65,778)],[at(-120,1150),at(76,1190)-2]],forest=[at(130,174),at(-265,349)];for(let i=0;i<600;i++){let p=points[i];p.w=i<=31?16:i<=62?16-3.5*ease((i-31)/31):i<=100?12.5+1.5*ease((i-62)/38):i>=570?14+2*ease((i-570)/30):14;let u=(i-gravity[0])/(gravity[1]-gravity[0]),en=ease(u/.32)*ease((1-u)/.28);if(i>=gravity[0]&&i<=gravity[1])p.b=p.b*(1-en)-1.65*en;p.fujiJump1207=i>jump[0]&&i<jump[1];p.fujiForest1207=i>=forest[0]&&i<=forest[1];p.fujiTunnel1207=tunnels.some(([a,b])=>i>=a&&i<=b);}Object.assign(points[0],{fuji1200:true,finish782:25,fujiEnd1200:finish,fuji1205:true,fuji1207:true,fuji1208:true,fuji1215:true,gravity1207:gravity,jump1207:jump,tunnels1207:tunnels,forest1207:forest});points[600]={...points[0]};return {id:ID,name:NAME,closed:true,heading:Math.atan2(points[1].z-points[0].z,points[1].x-points[0].x),points,fuji1200:true,versions:[],fuji1205:true,fuji1207:true,fuji1208:true,fuji1215:true};}
// New full driving loop. Keep the approved summit descent, including the first tunnel,
// as exact v1215 sample points; only resample the redesigned remainder.
function route(T){
 const base=previousRoute1216(T),old=base.points,meta=old[0],cut=meta.tunnels1207[0][1]+3,tail=594;
 const k=[[150,318,784],[206,311,792],[247,302,838],[235,292,895],[181,282,928],[92,273,942],[43,264,989],[63,254,1043],[141,245,1061],[218,235,1063],[255,226,1111],[224,216,1167],[139,207,1185],[38,197,1158],[-60,188,1138],[-126,179,1179],[-145,170,1240],[-96,161,1286],[5,152,1295],[91,143,1330],[104,134,1390],[39,125,1430],[-63,116,1410],[-165,107,1380],[-236,98,1418],[-236,89,1490],[-161,80,1532],[-70,73,1510],[15,65,1535],[53,58,1597],[140,56,1625],[245,56,1595],[310,58,1530],[390,64,1510],[478,78,1550],[570,98,1570],[650,117,1525],[665,136,1440],[610,155,1365],[520,174,1310],[490,192,1230],[545,210,1170],[660,229,1185],[776,247,1160],[820,266,1080],[771,284,1000],[655,303,978],[540,322,934],[505,340,848],[558,359,775],[670,377,765],[800,396,735],[840,414,660],[795,432,574],[690,450,554],[560,467,512],[523,484,432],[570,501,352],[680,518,325],[763,535,265],[760,551,180],[677,566,135],[575,581,95],[529,594,11],[478,606,-101],[355,614,-192],[210,620,-220],[40,620,-214],[-145,620,-205],[-260,620,-175],[-340,620,-123]];
 let a=old[cut],b=old[tail],curve=new T.CatmullRomCurve3([new T.Vector3(a.x,a.y,a.z),...k.map(p=>new T.Vector3(...p)),new T.Vector3(b.x,b.y,b.z)],false,'centripetal');curve.arcLengthDivisions=6000;curve.updateArcLengths();
 let points=[...old.slice(0,cut).map(p=>({...p})),...curve.getSpacedPoints(tail-cut).map(p=>({x:p.x,y:p.y,z:p.z,w:14,b:0,fujiJump1207:false,fujiTunnel1207:false,fujiForest1207:false})),...old.slice(tail+1).map(p=>({...p}))];
 let bottom=cut;for(let i=cut;i<tail;i++)if(points[i].y<points[bottom].y)bottom=i;
 for(let i=cut;i<=tail;i++){let p=points[i],a=points[(i+597)%600],b=points[(i+3)%600],ux=p.x-a.x,uz=p.z-a.z,vx=b.x-p.x,vz=b.z-p.z,turn=Math.atan2(ux*vz-uz*vx,ux*vx+uz*vz),fade=Math.min(1,(i-cut)/6,(tail-i)/6);p.b=-.16*Math.tanh(turn*1.35)*fade+(1-fade)*(i<cut+6?old[cut].b:old[tail].b);p.w=14+(i>=bottom?1:0)*Math.min(1,(i-bottom)/8,(tail-i)/8);if(i===tail)p.w=old[tail].w;}
 // Compact the existing layout without deleting its approved corners, start or tunnel.
 for(let p of points){p.x*=.91;p.z*=.91;p.y=56+(p.y-56)*1.12;}
 Object.assign(points[0],{fuji1216:true,fuji1219:true,fuji1220:true,fuji1221:true,finish782:25,fujiEnd1200:bottom,fujiUphill1216:bottom,fujiCut1216:cut,gravity1207:[-20,-19],jump1207:[-20,-19],tunnels1207:[],forest1207:meta.forest1207.slice()});for(let p of points)p.fujiTunnel1207=false;points[600]={...points[0]};
 return withoutTunnel1227(valleyRoute1308(T,widenDescent1232({...base,points,fuji1216:true,fuji1219:true,fuji1220:true,fuji1221:true})));
}
// Shared boost rows. Old summit placements are left intact; new ones are short exit zones
// distributed by distance, with at least two lanes, and no pads across a tight corner.
function boostRows1216(pts,bottom,cut=194,start=25,valley=pts[0]?.fujiValley1308){start=25;let n=pts.length;if(n>1&&Math.hypot(pts[0].x-pts[n-1].x,pts[0].z-pts[n-1].z)<.001)n--;let h=i=>{let a=pts[(i+n-1)%n],b=pts[(i+1)%n];return Math.atan2(b.x-a.x,b.z-a.z);},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),bend=(i,j)=>Math.abs(wrap(h(j)-h(i))),rows=[],sites=[];
 for(let center of [78,125,174]){let c=[];for(let k=center-10;k<=center+10;k++){if(k<=start+10||k+8>=cut)continue;let turn=bend(k,k+7);if(turn<.5)c.push({k,turn});}c.sort((a,b)=>a.turn-b.turn);if(c.length){sites.push(c[0].k);for(let l of [-6.5,6.5])rows.push([c[0].k,l]);}}
 for(let [lo,hi,spacing] of [[cut+5,bottom-5,13],[bottom+5,n-13,12]]){let candidates=[];for(let i=lo;i<hi;i++){let now=bend(i,i+3),next=bend(i+2,i+5),prior=bend(i-3,i);if(now>.32||next>.5)continue;let score=now+next*.75-prior*.40;candidates.push({i,score});}for(let center=lo+4;center<hi;center+=spacing){let c=candidates.filter(q=>Math.abs(q.i-center)<=6&&sites.every(i=>Math.abs(i-q.i)>=7)).sort((a,b)=>a.score-b.score);if(!c.length)continue;let i=c[0].i;sites.push(i);let w=pts[i].w||14,lanes=i>=bottom?[-Math.min(6.5,w*.43),Math.min(6.5,w*.43)]:[-5.5,5.5];for(let l of lanes)rows.push([i,l,3]);}}
 // More paired boost pads on the climb, preferentially on straights and corner exits.
 if(valley){let lo=Math.max(bottom+4,(valley.entry??bottom)+5),hi=Math.min(n-9,valley.end+2);
  for(let center=lo;center<hi;center+=6){let candidates=[];for(let i=Math.max(lo,center-2);i<=Math.min(hi,center+2);i++){if(sites.some(k=>Math.abs(k-i)<4)||pts[i].fujiJump1207||pts[i].editGap735)continue;let turn=bend(i,i+3),next=bend(i+2,i+5);if(turn<.48&&next<.65)candidates.push({i,score:turn+next*.7});}candidates.sort((a,b)=>a.score-b.score);if(!candidates.length)continue;let i=candidates[0].i,w=pts[i].w||14;sites.push(i);for(let l of [-Math.min(6.5,w*.43),Math.min(6.5,w*.43)])rows.push([i,l,3]);}
 }
 return rows.sort((a,b)=>a[0]-b[0]);}
// Legacy flight helpers kept for old archived code paths, not used by the road loop.
const flightGates1214=[{u:.16,l:-9,h:3},{u:.29,l:12,h:9},{u:.43,l:-12,h:-7},{u:.56,l:12,h:8},{u:.70,l:-10,h:5},{u:.81,l:7,h:-5}];
const fcl1214=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),fs1214=v=>{v=fcl1214(v);return v*v*(3-2*v);};
function returnProgress1214(i,n,end,start){let p=i;if(p<start)p+=n;return (p-end)/(n+start-end);}
function flightGap1214(i,n,end,start){return false;}
function flightPose1214(pts,end,start,u,l=0,h=0){
 let n=pts.length;if(n>1&&Math.hypot(pts[0].x-pts[n-1].x,pts[0].z-pts[n-1].z)<.001)n--;u=fcl1214(u);
 let pos=end+(n+start-end)*u,i=Math.floor(pos),f=pos-i,a=pts[i%n],b=pts[(i+1)%n],aa=pts[(i+n-1)%n],bb=pts[(i+2)%n],dx=bb.x-aa.x,dz=bb.z-aa.z,L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L;
 let fade=fs1214(u/.055)*fs1214((.925-u)/.12),rise=175*fs1214(u/.16)*fs1214((.925-u)/.19)+22*fs1214(u/.035)*fs1214((.18-u)/.13);
 let bank=((a.b||0)*(1-f)+(b.b||0)*f)*(1-fade);return {x:a.x+(b.x-a.x)*f+nx*l,y:a.y+(b.y-a.y)*f+rise+h*fade+bank*l,z:a.z+(b.z-a.z)*f+nz*l,heading:Math.atan2(dx,dz),idx:(i+(f>.5?1:0))%n,pos,fade};
}
// Six optional gravel branches through the uphill forest.
function shortcuts1217(pts){
 let result=[];if(pts.length<595)return result;
 for(let [a,b] of [[365,382],[385,401],[408,429],[432,453],[456,481],[504,525]]){
 let p=pts[a],q=pts[b],t0=pts[a+1],t1=pts[b-1],d0=Math.hypot(t0.x-p.x,t0.z-p.z)||1,d1=Math.hypot(q.x-t1.x,q.z-t1.z)||1;
 let len=Math.hypot(q.x-p.x,q.z-p.z),reach=Math.min(43,len*.22),c={x:p.x+(t0.x-p.x)/d0*reach,z:p.z+(t0.z-p.z)/d0*reach},d={x:q.x-(q.x-t1.x)/d1*reach,z:q.z-(q.z-t1.z)/d1*reach},samples=[];
 for(let i=0;i<=48;i++){let u=i/48,v=1-u,x=v*v*v*p.x+3*v*v*u*c.x+3*v*u*u*d.x+u*u*u*q.x,z=v*v*v*p.z+3*v*v*u*c.z+3*v*u*u*d.z+u*u*u*q.z,y=p.y+(q.y-p.y)*u;samples.push({x,y,z,u});}
 let length=0;for(let i=1;i<samples.length;i++)length+=Math.hypot(samples[i].x-samples[i-1].x,samples[i].z-samples[i-1].z);
 result.push({a,b,samples,width:5.7,length,minX:Math.min(...samples.map(p=>p.x)),maxX:Math.max(...samples.map(p=>p.x)),minZ:Math.min(...samples.map(p=>p.z)),maxZ:Math.max(...samples.map(p=>p.z))});
 }return result;
}
function trailProject1217(path,x,z){let best=null,dd=Infinity,ss=path.samples;for(let i=0;i<ss.length-1;i++){let a=ss[i],b=ss[i+1],dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz||1,t=fcl1214(((x-a.x)*dx+(z-a.z)*dz)/L),px=a.x+t*dx,pz=a.z+t*dz,ex=x-px,ez=z-pz,d=ex*ex+ez*ez;if(d<dd){dd=d;let len=Math.sqrt(L);best={x:px,z:pz,y:a.y+t*(b.y-a.y),u:a.u+(b.u-a.u)*t,d:Math.sqrt(d),nx:-dz/len,nz:dx/len,heading:Math.atan2(dx,dz),grade:(b.y-a.y)/len};}}return best;}
function nearTrail1217(paths,x,z,range=80){let best=null;for(let p of paths){if(x<p.minX-range||x>p.maxX+range||z<p.minZ-range||z>p.maxZ+range)continue;let q=trailProject1217(p,x,z);if(!best||q.d<best.d)best={...q,path:p};}return best;}
// Open meadows: the full interior of each bend, not a lane or a hidden track.
function openZones1218(pts){return shortcuts1217(pts).map(path=>{let road=pts.slice(path.a,path.b+1).map((p,i)=>({...p,u:i/(path.b-path.a)})),polygon=[...road,...path.samples.slice(1,-1).reverse()];return {...path,road,polygon,minX:Math.min(...polygon.map(p=>p.x)),maxX:Math.max(...polygon.map(p=>p.x)),minZ:Math.min(...polygon.map(p=>p.z)),maxZ:Math.max(...polygon.map(p=>p.z))};});}
function meadowInfo1218(zone,x,z){if(x<zone.minX-38||x>zone.maxX+38||z<zone.minZ-38||z>zone.maxZ+38)return null;let inside=false,edge=Infinity,poly=zone.polygon;for(let i=0,j=poly.length-1;i<poly.length;j=i++){let a=poly[j],b=poly[i],dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz||1,t=fcl1214(((x-a.x)*dx+(z-a.z)*dz)/L);edge=Math.min(edge,Math.hypot(x-a.x-t*dx,z-a.z-t*dz));if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)inside=!inside;}
 let distance=inside?0:edge;if(distance>34)return null;let road=trailProject1217({samples:zone.road},x,z),chord=trailProject1217(zone,x,z),idx=Math.round(zone.a+(zone.b-zone.a)*road.u),p=zone.road[idx-zone.a],width=p.w||14,lat=(x-road.x)*road.nx+(z-road.z)*road.nz,bank=p.b||0,ry=road.y+bank*Math.max(-width,Math.min(width,lat)),blend=fs1214((road.d-width)/40),height=ry+(chord.y-ry)*blend;
 return {zone,inside,edge,distance,allowed:inside||edge<=10,weight:fs1214(1-distance/34),road,idx,width,lat,height,chord};
}
function openInfo1218(zones,x,z,margin=0){let best=null;for(let zone of zones){let q=meadowInfo1218(zone,x,z);if(!q||(!q.allowed&&!margin))continue;if(!best||q.distance<best.distance||(q.distance===best.distance&&q.road.d<best.road.d))best=q;}return best;}
function terrainSample1218(grid,x,z){if(!grid)return null;let u=fcl1214((x-grid.minX)/(grid.maxX-grid.minX))*grid.nx,v=fcl1214((z-grid.minZ)/(grid.maxZ-grid.minZ))*grid.nz,i=Math.min(grid.nx-1,Math.floor(u)),j=Math.min(grid.nz-1,Math.floor(v)),fx=u-i,fz=v-j,k=j*(grid.nx+1)+i,a=grid.heights[k],b=grid.heights[k+grid.nx+1],d=grid.heights[k+1],c=grid.heights[k+grid.nx+2];return fx+fz<=1?a+(d-a)*fx+(b-a)*fz:c+(b-c)*(1-fx)+(d-c)*(1-fz);}
// Continuous uphill gravel field with shared signed boundary for terrain, wall and physics.
function uphillField1219(pts,bottom=339){let end=Math.min(578,pts.length-1),road=pts.slice(bottom,end+1).map((p,i)=>({...p,u:i/(end-bottom)})),zones=openZones1218(pts),meta=pts[0].fujiValley1308,valley=null;
 if(meta&&pts[meta.start]&&pts[meta.end]){let segment=pts.slice(meta.start,meta.end+1),pad=meta.rev>=1310?285:155;valley={...meta,minX:Math.min(...segment.map(p=>p.x))-pad,maxX:Math.max(...segment.map(p=>p.x))+pad,minZ:Math.min(...segment.map(p=>p.z))-110,maxZ:Math.max(...segment.map(p=>p.z))+110};}
 let pad=valley?315:85;return {road,zones,bottom,end,valley,minX:Math.min(...road.map(p=>p.x))-pad,maxX:Math.max(...road.map(p=>p.x))+pad,minZ:Math.min(...road.map(p=>p.z))-pad,maxZ:Math.max(...road.map(p=>p.z))+pad};}
function valleyPlane1308(meta,z){return meta.y0+(meta.y1-meta.y0)*fcl1214((meta.z0-z)/Math.max(1,meta.z0-meta.z1));}
function valleyBounds1310(v,x,z){
 let u=(v.z0-z)/Math.max(1,v.z0-v.z1),f=fcl1214(u),center=v.cx0+(v.cx1-v.cx0)*f+38*Math.sin(Math.PI*f),half=238+25*Math.sin(Math.PI*f);
 // The valley is a single continuous strip, not a series of road-centred corridors.
 // Soft taper only beyond its end joins; no internal barriers.
 let side=Math.abs(x-center)-half,cap=Math.max(z-v.z0-42,v.z1-z-42),signed=Math.max(side,cap),fade=fs1214((u+.055)/.09)*fs1214((1.055-u)/.09);
 return {signed,side,cap,fade,center,half,u};
}
// v1311: continuous irregular mountain ridges outside the open driving valley.
// v1315: two natural mountain spurs and a freestanding hill at the three marked locations.
function valleyWall1318(v,x,z){let b=valleyBounds1310(v,x,z);if(b.u<=.018||b.u>=.982)return null;let taper=fs1214((b.u-.018)/.06)*fs1214((.982-b.u)/.06),limit=b.half-9+9*(1-taper),side=x<b.center?-1:1;return {signed:Math.abs(x-b.center)-limit,side,u:b.u,center:b.center,limit};}
function valleyMountains1315(v,x,z,road){
 let box=valleyBounds1310(v,x,z),u=box.u,L=v.z0-v.z1;
 if(u<.045||u>.99)return {block:-999,lift:0};
 let best=-999,lift=0;
 for(let [at,side,offset,rx,rz,H] of [[.76,-1,205,151,192,132],[.43,1,218,148,174,146],[.215,-1,100,61,72,65]]){
  let cz=v.z0-L*at,c=valleyBounds1310(v,0,cz),cx=c.center+side*offset,dx=(x-cx)/rx,dz=(z-cz)/rz;
  let a=Math.atan2(dz,dx),rough=1+.095*Math.sin(a*3+at*19)+.055*Math.cos(a*5-at*8);
  let edge=(rough-Math.hypot(dx,dz))*Math.min(rx,rz);
  // Never occupy the asphalt, curb or its immediate runoff. Collision and terrain use the same footprint.
  let block=Math.min(edge,road.d-road.width-18);
  if(block>best)best=block;
  let rise=fs1214(block/Math.min(50,rx*.70)),cap=.66+.22*Math.sin(u*39+at*7)**2+.12*Math.cos(x*.037+z*.022);
  lift=Math.max(lift,H*rise*Math.max(.35,cap));
 }
 return {block:best,lift};
}
// Carve the actual road triangles out of the heightfield, not just its nearest centerline.
// Every grid cell touched by a road triangle has all four corners below that triangle's plane.
function protectRoad1315(pts,grid,attribute){
 let n=pts.length;if(n>1&&Math.hypot(pts[0].x-pts[n-1].x,pts[0].z-pts[n-1].z)<.01)n--;
 let dx=(grid.maxX-grid.minX)/grid.nx,dz=(grid.maxZ-grid.minZ)/grid.nz,edges=[];
 for(let i=0;i<n;i++){let p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n],tx=b.x-a.x,tz=b.z-a.z,L=Math.hypot(tx,tz)||1,w=(p.w||14)*(i<(pts[0].fujiEnd1200??339)?16.7/14:1);edges.push([-1,1].map(s=>({x:p.x-tz/L*w*s,y:p.y+(p.b||0)*w*s,z:p.z+tx/L*w*s})));}
 let cells=0,lowered=0;
 function clip(poly,key,limit,sign){let out=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],da=(a[key]-limit)*sign,db=(b[key]-limit)*sign;if(da>=0)out.push(a);if((da>=0)!==(db>=0)){let t=da/(da-db);out.push({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t});}}return out;}
 function triangle(a,b,c){let ux=b.x-a.x,uz=b.z-a.z,vx=c.x-a.x,vz=c.z-a.z,det=ux*vz-uz*vx;if(Math.abs(det)<.00001)return;
  let gy=((b.y-a.y)*vz-(c.y-a.y)*uz)/det,gz=(ux*(c.y-a.y)-vx*(b.y-a.y))/det;
  let i0=Math.max(0,Math.floor((Math.min(a.x,b.x,c.x)-grid.minX)/dx)),i1=Math.min(grid.nx-1,Math.floor((Math.max(a.x,b.x,c.x)-grid.minX)/dx)),j0=Math.max(0,Math.floor((Math.min(a.z,b.z,c.z)-grid.minZ)/dz)),j1=Math.min(grid.nz-1,Math.floor((Math.max(a.z,b.z,c.z)-grid.minZ)/dz));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){let x=grid.minX+i*dx,z=grid.minZ+j*dz,poly=clip(clip(clip(clip([a,b,c],'x',x,1),'x',x+dx,-1),'z',z,1),'z',z+dz,-1);if(poly.length<3)continue;cells++;
   for(let j2=j;j2<=j+1;j2++)for(let i2=i;i2<=i+1;i2++){let k=j2*(grid.nx+1)+i2,xx=grid.minX+i2*dx,zz=grid.minZ+j2*dz,limit=a.y+gy*(xx-a.x)+gz*(zz-a.z)-.65;if(grid.heights[k]>limit){grid.heights[k]=limit;if(attribute)attribute.setY(k,limit);lowered++;}}
  }
 }
 for(let i=0;i<n;i++){let k=(i+1)%n,[a,b]=edges[i],[c,d]=edges[k];if(pts[i].editGap735||pts[k].editGap735||pts[i].fujiJump1207||pts[k].fujiJump1207)continue;triangle(a,c,b);triangle(b,c,d);}
 return {cells,lowered};
}
function valleyRidge1311(v,x,z){
 let box=valleyBounds1310(v,x,z),u=box.u,side=x<box.center?-1:1,dist=box.side;
 if(dist<0||u<-.075||u>1.075)return null;
 let f=fcl1214(u),phase=side===1?1.15:3.72,end=fs1214((u+.075)/.115)*fs1214((1.075-u)/.115);
 // Angular overlapping peaks of unequal height and width along each side.
 let peaks=side===1?[[.04,173,.12],[.19,253,.12],[.34,151,.085],[.46,284,.135],[.64,211,.10],[.78,302,.13],[.94,200,.11]]:[[.02,120,.13],[.15,190,.11],[.31,133,.10],[.43,225,.12],[.59,162,.10],[.73,241,.13],[.91,181,.14]];
 let H=0;for(let [p,h,w] of peaks){let k=Math.max(0,1-Math.abs(f-p)/w);H=Math.max(H,h*Math.pow(k,.83));}
 H=side===1?95+H*.78:70+H*.73;
 let crest=(side===1?98:47)+(side===1?25:13)*Math.sin(f*22+phase)+9*Math.sin(f*53+phase);
 let outer=side===1?245:142,up=fs1214(dist/Math.max(20,crest)),down=1-fs1214((dist-crest)/Math.max(30,outer-crest));
 let profile=up*down,rough=(7*Math.sin(x*.071+z*.043)+5*Math.cos(x*.113-z*.079)+3*Math.sin(z*.157+x*.048))*profile;
 let floor=valleyPlane1308(v,z)-.65,target=floor+(H*profile+rough)*end;
 // Fill the low strip at the valley rim continuously, then blend into the existing mountain.
 let weight=end*(1-fs1214((dist-outer+35)/75));
 return {target,weight,profile:profile*end,side,dist};
}
// Green valley: keep the approved horizontal route, but match its crossfall to the shared hillside.
function greenValley1313(track){
 let v=track?.points?.[0]?.fujiValley1308;if(!v||v.grass1313)return track;
 let pts=track.points.map(p=>({...p})),grade=(v.y1-v.y0)/Math.max(1,v.z0-v.z1);
 for(let i=v.start;i<=v.end;i++){let p=pts[i],a=pts[i-1],b=pts[i+1],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1,f=fs1214((i-v.start)/5)*fs1214((v.end-i)/5);p.b=(p.b||0)*(1-f)-grade*dx/L*f;}
 pts[0].fujiValley1308={...v,grass1313:true};
 if(Math.hypot(pts[0].x-pts.at(-1).x,pts[0].z-pts.at(-1).z)<.01)pts[pts.length-1]={...pts[0]};
 return {...track,points:pts};
}
function valleyRoute1308(T,track){
 if(!track?.points?.length)return track;
 if(track.points[0]?.fujiValley1308?.rev===1312)return greenValley1313(track);
 let pts=track.points.map(p=>({...p})),n=pts.length-(Math.hypot(pts[0].x-pts.at(-1).x,pts[0].z-pts.at(-1).z)<.01?1:0);
 let prev=pts[0].fujiValley1308,base=prev?null:waterPlan1234(T,pts),start=prev?.start??(base?base.end+12:Math.round((pts[0].fujiEnd1200??339)+28)),end=prev?.end??Math.min(n-24,base?base.end+140:start+128);
 if(end-start<50||!pts[start]||!pts[end]||pts[start].z-pts[end].z<150)return track;
 let A=pts[start],B=pts[end],L=A.z-B.z,meta={start,end,z0:A.z,z1:B.z,y0:A.y,y1:B.y,cx0:A.x,cx1:B.x,entry:prev?.entry??base?.end??start-12,rev:1312};
 // Two broad sweepers instead of repeated hairpins; keep the exact connections and their tangents.
 let knots=[[0,A.x],[.15,A.x+Math.min(142,L*.14)],[.28,A.x+Math.min(112,L*.11)],[.43,A.x-Math.min(126,L*.12)],[.55,B.x-Math.min(83,L*.08)],[.70,B.x+Math.min(151,L*.15)],[.82,B.x+Math.min(122,L*.12)],[1,B.x]];
 let g0=(A.x-pts[start-1].x)/Math.max(2,pts[start-1].z-A.z)*L,g1=(pts[end+1].x-B.x)/Math.max(2,B.z-pts[end+1].z)*L;
 function tangent(k){if(k===0)return Math.max(-2*L,Math.min(2*L,g0));if(k===knots.length-1)return Math.max(-2*L,Math.min(2*L,g1));let a=knots[k-1],b=knots[k],c=knots[k+1],p=(b[1]-a[1])/(b[0]-a[0]),q=(c[1]-b[1])/(c[0]-b[0]);return p*q>0?2*p*q/(p+q):0;}function xpos(u){let k=0;while(k<knots.length-2&&u>knots[k+1][0])k++;let [a,x]=knots[k],[b,y]=knots[k+1],d=b-a,f=(u-a)/d,m0=tangent(k),m1=tangent(k+1);return (2*f*f*f-3*f*f+1)*x+(f*f*f-2*f*f+f)*d*m0+(-2*f*f*f+3*f*f)*y+(f*f*f-f*f)*d*m1;}
 // Resample by horizontal distance so drift and AI look-ahead remain consistent.
 let dense=[],length=0;for(let i=0;i<=1200;i++){let u=i/1200,x=xpos(u),z=A.z-L*u;if(i)length+=Math.hypot(x-dense.at(-1).x,z-dense.at(-1).z);dense.push({x,z,d:length});}
 let cursor=1,aw=A.w||15,bw=B.w||15,ab=A.b||0,bb=B.b||0;
 for(let i=start+1;i<end;i++){let d=length*(i-start)/(end-start);while(cursor<dense.length-1&&dense[cursor].d<d)cursor++;let a=dense[cursor-1],b=dense[cursor],u=(d-a.d)/Math.max(.00001,b.d-a.d),p=pts[i];p.x=a.x+(b.x-a.x)*u;p.z=a.z+(b.z-a.z)*u;p.y=valleyPlane1308(meta,p.z);let f=(i-start)/(end-start),e=fs1214(f/.06),g=fs1214((1-f)/.06);p.w=19+(aw-19)*(1-e)+(bw-19)*(1-g);p.b=ab*(1-e)+bb*(1-g);p.gap=false;p.fujiJump1207=false;p.fujiTunnel1207=false;}
 pts[0].fujiValley1308=meta;if(n<pts.length)pts[n]={...pts[0]};
 return greenValley1313({...track,points:pts,fujiValley1308:true});
}
function fieldInfo1219(f,x,z){if(x<f.minX||x>f.maxX||z<f.minZ||z>f.maxZ)return null;let r=trailProject1217({samples:f.road},x,z),pos=f.bottom+(f.end-f.bottom)*r.u,idx=Math.round(pos),a=f.road[Math.floor(pos)-f.bottom],b=f.road[Math.min(f.road.length-1,Math.floor(pos)-f.bottom+1)],u=pos-Math.floor(pos),w=(a.w||14)*(1-u)+(b.w||14)*u,bank=(a.b||0)*(1-u)+(b.b||0)*u,lat=(x-r.x)*r.nx+(z-r.z)*r.nz,roadY=r.y+bank*Math.max(-w,Math.min(w,lat)),extra=30*fs1214((pos-f.bottom+1)/7)*fs1214((f.end-pos)/9),signed=r.d-w-extra,meadow=null;
 for(let z0 of f.zones){let q=meadowInfo1218(z0,x,z);if(!q)continue;let d=(q.inside?-q.edge:q.edge)-18;if(d<signed)signed=d;if(!meadow||q.distance<meadow.distance||(q.distance===meadow.distance&&q.road.d<meadow.road.d))meadow=q;}
 let blend=fs1214((r.d-w)/42),height=roadY+(meadow?meadow.height-roadY:0)*blend,valleyWeight=0,valleySide=null;
 if(f.valley?.rev>=1310){let v=f.valley,box=valleyBounds1310(v,x,z);valleySide=box.side;
  if(box.u>-.055&&box.u<1.055){signed=Math.min(signed,box.signed);valleyWeight=box.fade*(1-fs1214(Math.max(0,box.signed)/55));height+=(valleyPlane1308(v,z)-height)*valleyWeight;}}
 if(f.valley?.rev===1312&&pos>=f.valley.entry-1&&pos<f.valley.start){let fade=fs1214((pos-f.valley.entry+1)/4),edge=r.d-w-98*fade;signed=Math.min(signed,edge);valleyWeight=Math.max(valleyWeight,fade*(1-fs1214(Math.max(0,edge)/26)));height=roadY+(height-roadY)*(1-fade*.85);}
 let green=false;
 if(f.valley?.grass1313){let v=f.valley,box=valleyBounds1310(v,x,z);
  if(box.u>=0&&box.u<=1&&box.side<=0){signed=Math.min(signed,box.side);height=valleyPlane1308(v,z);valleyWeight=1;green=true;}
  else if(pos>=v.entry-.8&&pos<=v.end+2&&signed<=1&&valleyWeight>.1){green=true;if(pos<v.start)height=roadY+(height-roadY)*.18;}
 }
 let mountain=-999;
 if(f.valley?.grass1313){let o=valleyMountains1315(f.valley,x,z,{d:r.d,width:w});mountain=o.block;if(o.block>0){signed=Math.max(signed,o.block);green=false;}}
 let wall=f.valley?.grass1313?valleyWall1318(f.valley,x,z):null;
 if(wall&&r.d>w+14){signed=Math.max(signed,wall.signed);if(wall.signed>0)green=false;}
 return {signed,idx,pos,road:r,width:w,lat,roadY,height,meadow,extra,valleyWeight,valleySide,green,mountain,wall};}
// Pink and lavender sunset, procedural cloud layers, shared between race and preview.
// Volume-integrated clouds: periodic 3D density field, height-dependent extinction and sun transmission.
// Bake a small angular atlas once; the sky pass only samples the result.
let clouds1329=null;
function volumeClouds1329(T){
 if(clouds1329)return clouds1329;
 const W=320,H=160,S=32,grid=new Float32Array(S*S*S),data=new Uint8Array(W*H*4);let seed=43929;
 for(let i=0;i<grid.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;grid[i]=seed/4294967296;}
 const mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t),cl=t=>Math.max(0,Math.min(1,t));
 const at=(x,y,z)=>grid[((z&31)*S+(y&31))*S+(x&31)];
 function noise(x,y,z){let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=sm(x-a),v=sm(y-b),w=sm(z-c);return mix(mix(mix(at(a,b,c),at(a+1,b,c),u),mix(at(a,b+1,c),at(a+1,b+1,c),u),v),mix(mix(at(a,b,c+1),at(a+1,b,c+1),u),mix(at(a,b+1,c+1),at(a+1,b+1,c+1),u),v),w);}
 function density(x,y,z){let h=(y-.55)/.75;if(h<=0||h>=1)return 0;let shape=sm(cl(h/.22))*sm(cl((1-h)/.32));let broad=noise(x*.65+4,y*.8,z*.65+9),detail=noise(x*1.65+12,y*2.7,z*1.65),n=broad*.72+detail*.28;return cl((n-.46)*2.65)*shape;}
 for(let j=0;j<H;j++){let elev=(j+.5)/H*Math.PI/2,dy=Math.sin(elev),horizontal=Math.cos(elev);if(dy<.025)continue;let lo=.55/dy,hi=Math.min(1.30/dy,24),step=(hi-lo)/12;if(step<=0)continue;let horizon=sm(cl((dy-.025)/.07));
 for(let i=0;i<W;i++){let az=(i+.5)/W*2*Math.PI-Math.PI,dx=Math.sin(az)*horizontal,dz=Math.cos(az)*horizontal,g=Math.max(0,dx*.38+dy*.10+dz*.919),warm=Math.pow(g,3),trans=1,r=0,b=0,c=0;
 for(let k=0;k<12&&trans>.035;k++){let t=lo+(k+.5)*step,x=dx*t,y=dy*t,z=dz*t,d=density(x,y,z);if(d<.012)continue;let occ=density(x+.65,y+.17,z+1.55),light=Math.exp(-2.2*(occ+d*.36)),alpha=1-Math.exp(-d*step*2.1),f=trans*alpha;let shadow=[.53+.10*warm,.58+.035*warm,.64-.035*warm],sun=[.88+.09*warm,.89-.035*warm,.90-.12*warm];r+=f*mix(shadow[0],sun[0],light);c+=f*mix(shadow[1],sun[1],light);b+=f*mix(shadow[2],sun[2],light);trans*=1-alpha;}
 let opacity=1-trans,k=(j*W+i)*4;if(opacity>.001){data[k]=Math.round(255*cl(r/opacity));data[k+1]=Math.round(255*cl(c/opacity));data[k+2]=Math.round(255*cl(b/opacity));data[k+3]=Math.round(255*opacity*horizon);}
 }}
 clouds1329=new T.DataTexture(data,W,H,T.RGBAFormat);clouds1329.wrapS=T.ClampToEdgeWrapping;clouds1329.magFilter=clouds1329.minFilter=T.LinearFilter;clouds1329.needsUpdate=true;return clouds1329;
}
function sunset1220(T){return new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:{volumeCloud1329:{value:volumeClouds1329(T)}},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',fragmentShader:`varying vec3 v;uniform sampler2D volumeCloud1329;
void main(){vec3 d=normalize(v),sd=normalize(vec3(.38,.10,.919));float h=max(0.,d.y),g=max(0.,dot(d,sd));
 vec3 horizon=mix(vec3(.47,.75,.88),vec3(.85,.83,.77),pow(g,7.)*.60);
 vec3 c=mix(horizon,vec3(.16,.55,.80),smoothstep(.0,.42,h));c=mix(c,vec3(.075,.35,.64),smoothstep(.38,1.,h));
 float rad=acos(clamp(dot(d,sd),-1.,1.));c+=vec3(.10,.065,.028)*exp(-rad*6.);
 if(d.y>0.){vec2 cuv=vec2(atan(d.x,d.z)/6.2831853+.5,asin(clamp(d.y,0.,1.))/1.5707963);vec4 cloud=texture2D(volumeCloud1329,cuv);c=mix(c,cloud.rgb,cloud.a*.48);}
 float disc=1.-smoothstep(.010,.019,rad);c=mix(c,vec3(1.,.98,.93),disc*.86);
 c=mix(c,vec3(.46,.66,.77),smoothstep(0.,.20,-d.y));gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});}
// Clip painted shapes against the exact two asphalt triangles of every segment.
 // The paint is offset only after projecting onto the real triangle plane.
function roadDecal1316(poly,point,n,h,v,ix,valid=()=>true){
 if(poly.length<3)return;
 function clip(p,fn){let out=[];for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],da=fn(a),db=fn(b);if(da>=-1e-9)out.push(a);if((da>=0)!==(db>=0)){let f=da/(da-db);if(f>1e-9&&f<1-1e-9)out.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);}}return out;}
 let lo=Math.floor(Math.min(...poly.map(p=>p[0]))),hi=Math.ceil(Math.max(...poly.map(p=>p[0])));
 for(let i=lo;i<hi;i++){let k=(i+n)%n;if(!valid(k))continue;let p=clip(clip(clip(clip(poly,q=>q[0]-i),q=>i+1-q[0]),q=>q[1]+14),q=>14-q[1]);if(p.length<3)continue;
  let A=point(k,-14,0),B=point(k,14,0),C=point(k+1,-14,0),D=point(k+1,14,0);
  for(let side of [-1,1]){let q=clip(p,a=>side*(a[0]-i+(a[1]+14)/28-1));if(q.length<3)continue;let base=v.length/3;
   for(let a of q){let u=a[0]-i,w=(a[1]+14)/28,weights=side<0?[1-u-w,w,u,0]:[0,1-u,1-w,u+w-1];let pos=[0,0,0];[A,B,C,D].forEach((b,j)=>{for(let m=0;m<3;m++)pos[m]+=weights[j]*b[m];});pos[1]+=h;v.push(...pos);}
   for(let j=1;j<q.length-1;j++)ix.push(base,base+j,base+j+1);
  }
 }
}
function lakeMaterial1319(T,y){return new T.ShaderMaterial({side:T.DoubleSide,depthWrite:true,uniforms:{clock1319:{value:0},reflection1319:{value:null},reflectionMatrix1319:{value:new T.Matrix4()},reflectEnabled1319:{value:0},mirrorAnchor1326:{value:new T.Vector3()},mirrorLocal1326:{value:0}},vertexShader:`varying vec3 wp1319;varying vec4 rp1319;uniform mat4 reflectionMatrix1319;
void main(){vec4 w=modelMatrix*vec4(position,1.);wp1319=w.xyz;rp1319=reflectionMatrix1319*w;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 wp1319;varying vec4 rp1319;uniform float clock1319,reflectEnabled1319,mirrorLocal1326;uniform vec3 mirrorAnchor1326;uniform sampler2D reflection1319;
void main(){vec2 p=wp1319.xz;vec3 V=normalize(cameraPosition-wp1319),S=normalize(vec3(.38,.10,.919));
 float t=clock1319;float a=dot(p,vec2(.24,.43))-t*1.6,b=dot(p,vec2(-.61,.14))+t*1.15,c=dot(p,vec2(.11,-.86))-t*1.9;
 vec2 slope=vec2(.035,.063)*cos(a)+vec2(-.060,.018)*cos(b)+vec2(.014,-.049)*cos(c);
 float dist=length(cameraPosition-wp1319);slope*=1.-smoothstep(180.,1800.,dist)*.95;
 vec3 N=normalize(vec3(-slope.x,1.,-slope.y)),R=reflect(-V,N);
 float fres=.16+.84*pow(1.-clamp(dot(N,V),0.,1.),3.0);
 float h=max(0.,R.y),g=max(0.,dot(R,S));
 vec3 sky=mix(vec3(.43,.72,.87),vec3(.12,.48,.75),smoothstep(.0,.45,h));sky=mix(sky,vec3(.92,.85,.73),exp(-pow((h-.095)/.14,2.))*.35*pow(g,5.));sky=mix(sky,vec3(1.,.91,.73),pow(g,24.)*.55);
 float ripple=.5+.5*sin(p.x*.095+p.y*.23+sin(p.y*.067+t*.6)*2.1+t*.9);
 vec3 water=mix(vec3(.025,.16,.29),vec3(.07,.38,.55),ripple*.36*(1.-smoothstep(180.,1250.,dist)));
 vec3 col=mix(water,sky,.24+.53*fres);vec2 rh=normalize(R.xz+vec2(.0001)),sh=normalize(S.xz);float az=1.-clamp(dot(rh,sh),0.,1.);float sunPath=exp(-az*110.)*exp(-abs(R.y-S.y)*5.5);float micro=.75+.25*cos(a*3.+b*2.);float glint=pow(max(0.,dot(R,S)),155.)*.90+sunPath*.66*micro;col+=vec3(1.,.85,.56)*glint*(1.-smoothstep(700.,4300.,dist)*.62);
 if(reflectEnabled1319>.5&&rp1319.w>0.){float closeCar=1.-smoothstep(12.,55.,distance(wp1319.xz,mirrorAnchor1326.xz));float local=1.-mirrorLocal1326*smoothstep(3.,18.,abs(wp1319.y-mirrorAnchor1326.y));vec2 uv=rp1319.xy/rp1319.w*.5+.5+slope*mix(.012,.0009,closeCar); if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 r=texture2D(reflection1319,uv);vec3 reflected=mix(r.rgb,vec3(dot(r.rgb,vec3(.2126,.7152,.0722))),.04)*.98;col=mix(col,reflected,clamp(r.a*local*mix(.86+.14*fres,1.,closeCar),0.,1.));}}
 col=mix(col,vec3(.36,.59,.73),smoothstep(1600.,5500.,dist)*.48);gl_FragColor=vec4(clamp(col,0.,1.),1.);}`});}
// Share the actual 3D reflection with the sloped racing river and foaming river sheet.
function waterMirrorOverlay1326(mat,u){
 if(!mat||mat.userData.fujiMirror1326)return;mat.userData.fujiMirror1326=true;
 let previous=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 mat.onBeforeCompile=function(shader,renderer){previous.call(this,shader,renderer);
  for(let k of ['clock1319','reflection1319','reflectionMatrix1319','reflectEnabled1319','mirrorAnchor1326','mirrorLocal1326'])shader.uniforms[k]=u[k];
  shader.vertexShader='varying vec3 mirrorWP1326;varying vec4 mirrorRP1326;uniform mat4 reflectionMatrix1319;\n'+shader.vertexShader.replace('#include <project_vertex>','mirrorWP1326=(modelMatrix*vec4(transformed,1.)).xyz;mirrorRP1326=reflectionMatrix1319*vec4(mirrorWP1326,1.);\n#include <project_vertex>');
  shader.fragmentShader='varying vec3 mirrorWP1326;varying vec4 mirrorRP1326;uniform sampler2D reflection1319;uniform float clock1319,reflectEnabled1319,mirrorLocal1326;uniform vec3 mirrorAnchor1326;\n'+shader.fragmentShader.replace('#include <fog_fragment>',`if(reflectEnabled1319>.5&&mirrorRP1326.w>0.){float nearCar=1.-smoothstep(18.,65.,distance(mirrorWP1326.xz,mirrorAnchor1326.xz));float nearLevel=1.-smoothstep(4.,22.,abs(mirrorWP1326.y-mirrorAnchor1326.y));vec2 rip=vec2(sin(mirrorWP1326.z*.31-clock1319*1.7),cos(mirrorWP1326.x*.27+clock1319*1.4))*.00055;vec2 uv=mirrorRP1326.xy/mirrorRP1326.w*.5+.5+rip;if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 r=texture2D(reflection1319,uv);gl_FragColor.rgb=mix(gl_FragColor.rgb,r.rgb*.98,clamp(r.a*nearCar*nearLevel,0.,1.));}}\n#include <fog_fragment>`);
 };mat.customProgramCacheKey=()=>key+'|fuji-water-mirror-1326';mat.needsUpdate=true;
}
// A small isolated mirror scene avoids traversing the entire track and changing the main scene's fog/clipping shaders.
function mirrorProxy1327(T,state,src,dynamic){let p=state.proxies.get(src);if(!p){p=src.isInstancedMesh?new T.InstancedMesh(src.geometry,src.material,src.count):new T.Mesh(src.geometry,src.material);if(src.isInstancedMesh){p.instanceMatrix=src.instanceMatrix;p.instanceColor=src.instanceColor;}p.matrixAutoUpdate=false;p.frustumCulled=src.isInstancedMesh?false:src.frustumCulled;p.castShadow=p.receiveShadow=false;p.name=src.name;state.proxies.set(src,p);state.scene.add(p);src.updateWorldMatrix(true,false);p.matrix.copy(src.matrixWorld);p.matrixWorldNeedsUpdate=true;}if(dynamic){p.matrix.copy(src.matrixWorld);p.matrixWorldNeedsUpdate=true;}p.material=src.material;p.visible=true;state.activeMeshes.push(p);}
// A single adaptive planar reflection pass: flat lake or the local sloped water surface.
function lakeReflection1319(T,renderer,scene,cam,car,player,dt,cars=[],racers=[],budget=1){
 let lake=scene.userData.fujiLake1319;if(!lake)return;let u=lake.material.uniforms;u.clock1319.value+=Math.min(.06,Math.max(0,dt||0));
 let plan=scene.userData.fujiWater1234,run=player?.waterRun1234;
 let onWater=!!(plan&&run&&run.d>=plan.launch&&run.d<plan.land&&player.fujiWaterHover1234);
 let river=!!(onWater&&plan.mountainWater1303&&run.d>=plan.gravelStart1301);
 let disable=()=>{u.reflectEnabled1319.value=0;if(lake.reflection)lake.reflection.active=false;};
 if(!plan){disable();return;}
 let y=river?waterSurface1303(plan,run.d,run.lane||0):lake.y;
 let normal=new T.Vector3(0,1,0),point=new T.Vector3(player?.x||0,y,player?.z||0);
 if(river){let q=sampleWater1234(plan,run.d,run.lane||0),lo=Math.max(plan.gravelStart1301,run.d-3),hi=Math.min(plan.land,run.d+3),grade=(waterSurface1303(plan,hi,run.lane||0)-waterSurface1303(plan,lo,run.lane||0))/Math.max(.1,hi-lo);let sideGrade=(waterSurface1303(plan,run.d,(run.lane||0)+1)-waterSurface1303(plan,run.d,(run.lane||0)-1))*.5;normal.set(-q.tx*grade+q.tz*sideGrade,1,-q.tz*grade-q.tx*sideGrade).normalize();point.set(q.x,y,q.z);}
 let cameraHeight=normal.dot(cam.position)-normal.dot(point);
 let near=onWater||!!(run&&run.d>=plan.launch-65&&run.d<=plan.land+65)||((cameraHeight<105)&&plan.boats1312?.some(b=>Math.hypot(b.x-cam.position.x,b.z-cam.position.z)<480));
 if(!near||cameraHeight<=.1||(!onWater&&cameraHeight>120)){disable();return;}
 let state=lake.reflection;if(!state){state=lake.reflection={target:new T.WebGLRenderTarget(384,Math.max(128,Math.round(384/(cam.aspect||1.8))),{format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false}),camera:new T.PerspectiveCamera(),forward:new T.Vector3(),up:new T.Vector3(),clear:new T.Color(),scene:new T.Scene(),proxies:new Map(),activeMeshes:[],lights:new Map()};state.scene.matrixAutoUpdate=false;}
 let interval=onWater?(budget<.78?1/18:1/24):1/8;
 state.elapsed=(state.elapsed||0)+Math.max(0,dt||0);
 if(state.active&&state.river===river&&state.onWater===onWater&&state.elapsed<interval)return;
 state.elapsed=0;state.active=true;state.river=river;state.onWater=onWater;
 let size=budget<.78?192:288;if(state.target.width!==size)state.target.setSize(size,Math.max(128,Math.round(size/(cam.aspect||1.8))));
 cam.updateMatrixWorld(true);let mirror=state.camera;
 mirror.position.copy(cam.position).addScaledVector(normal,-2*cameraHeight);
 cam.getWorldDirection(state.forward);state.forward.reflect(normal);
 state.up.set(0,1,0).applyQuaternion(cam.quaternion).reflect(normal);mirror.up.copy(state.up);
 mirror.lookAt(mirror.position.clone().add(state.forward));mirror.projectionMatrix.copy(cam.projectionMatrix);mirror.projectionMatrixInverse.copy(cam.projectionMatrixInverse);mirror.layers.set(0);mirror.updateMatrixWorld(true);
 for(let p of state.activeMeshes)p.visible=false;state.activeMeshes.length=0;state.scene.fog=scene.fog;
 let model=o=>{if(!o||!o.visible)return;o.updateWorldMatrix(true,true);o.traverseVisible(m=>{if(m.isMesh&&m!==o.userData.shadow&&(!m.material?.transparent||m.material?.opacity>=.8))mirrorProxy1327(T,state,m,true);});};
 // The player's actual car is always included while surfing, irrespective of its height above the lake.
 if(car&&player&&(onWater||Math.abs(player.y-y)<35))model(car);
 let rivals=[];for(let k=0;k<cars.length;k++){let c=racers[k],m=cars[k];if(m&&c&&m!==car&&Math.abs(c.y-y)<25){let d=Math.hypot(c.x-cam.position.x,c.z-cam.position.z);if(d<115)rivals.push({m,d});}}rivals.sort((a,b)=>a.d-b.d);for(let q of rivals.slice(0,budget<.78?0:1))model(q.m);
 if(!river){let boats=(plan.boats1312||[]).map(b=>({b,d:Math.hypot(b.x-cam.position.x,b.z-cam.position.z)})).filter(q=>q.d<420).sort((a,b)=>a.d-b.d);for(let q of boats.slice(0,budget<.78?1:3))model(q.b.model);if(budget>=.78)for(let m of lake.harborMeshes||[])if(m.visible)mirrorProxy1327(T,state,m,false);}
 let buoys=scene.userData.fujiBuoys1351;if(buoys){for(let m of [buoys.body,buoys.band])mirrorProxy1327(T,state,m,true);}
 for(let o of scene.children){if(!o.isLight)continue;let l=state.lights.get(o);if(!l){l=o.clone(false);l.castShadow=false;state.lights.set(o,l);state.scene.add(l);if(l.target)state.scene.add(l.target);}l.color.copy(o.color);l.intensity=o.intensity;l.visible=o.visible;l.position.copy(o.position);if(l.groundColor&&o.groundColor)l.groundColor.copy(o.groundColor);if(l.target&&o.target)l.target.position.copy(o.target.position);}
 let target=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),auto=renderer.autoClear;renderer.getClearColor(state.clear);
 try{renderer.setRenderTarget(state.target);renderer.setClearColor(0x000000,0);renderer.autoClear=true;state.scene.updateMatrixWorld(true);renderer.render(state.scene,mirror);u.reflection1319.value=state.target.texture;u.reflectionMatrix1319.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);u.mirrorAnchor1326.value.copy(point);u.mirrorLocal1326.value=river?1:0;u.reflectEnabled1319.value=1;}finally{renderer.setRenderTarget(target);renderer.setClearColor(state.clear,alpha);renderer.autoClear=auto;}
}
// Desaturate non-emissive environment surfaces without flattening the light and shadow contrast.
function gradeFuji1321(host){
 let seen=new Set(),waterY=host.userData.fujiLake1319?.y??50,start=host.userData.fujiStartLight1343;host.traverse(o=>{if(!o.isMesh||o.userData.nurbBoost950)return;for(let m of Array.isArray(o.material)?o.material:[o.material]){
 if(!m||seen.has(m)||m.userData.fujiGrade1321||!(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial)||m.transparent)continue;seen.add(m);m.userData.fujiGrade1321=true;let old=m.onBeforeCompile,key=m.customProgramCacheKey();m.onBeforeCompile=function(shader,renderer){old.call(this,shader,renderer);shader.uniforms.fujiMistY1331={value:waterY};shader.uniforms.fujiStart1343={value:new Float32Array([start?.x??0,start?.y??688,start?.z??0])};shader.vertexShader='varying vec3 fujiMistWorld1331;\n'+shader.vertexShader.replace('#include <project_vertex>','vec4 mistP1331=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nmistP1331=instanceMatrix*mistP1331;\n#endif\nfujiMistWorld1331=(modelMatrix*mistP1331).xyz;\n#include <project_vertex>');shader.fragmentShader='varying vec3 fujiMistWorld1331;uniform float fujiMistY1331;uniform vec3 fujiStart1343;\n'+shader.fragmentShader.replace('#include <fog_fragment>','float fujiLuma1321=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));gl_FragColor.rgb=mix(vec3(fujiLuma1321),gl_FragColor.rgb,.94);\nfloat startSoft1343=(1.-smoothstep(175.,380.,distance(fujiMistWorld1331.xz,fujiStart1343.xz)))*smoothstep(585.,650.,fujiMistWorld1331.y);gl_FragColor.rgb=clamp((gl_FragColor.rgb-.5)*mix(1.095,.91,startSoft1343)+.5,0.,1.);\n#include <fog_fragment>\nfloat mistDistance1331=length(fujiMistWorld1331-cameraPosition);float mistLow1331=1.-smoothstep(25.,370.,max(0.,fujiMistWorld1331.y-fujiMistY1331));float mist1331=smoothstep(95.,1550.,mistDistance1331)*(.13+.29*mistLow1331);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.60,.71,.79),mist1331);');};m.customProgramCacheKey=()=>key+'|fuji-film-mist-1343';m.needsUpdate=true;
 }});
}
// Bake directional terrain occlusion into the existing shadow texture; no extra per-frame pass.
function terrainShadows1321(grid){
 let W=224,H=280,cv=document.createElement('canvas');cv.width=W;cv.height=H;let ctx=cv.getContext('2d'),im=ctx.createImageData(W,H),dx=.38/.10,dz=.919/.10;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){let x=grid.minX+(i+.5)/W*(grid.maxX-grid.minX),z=grid.minZ+(j+.5)/H*(grid.maxZ-grid.minZ),y=terrainSample1218(grid,x,z)+2.4,occ=0;
 for(let height=5;height<=220;height+=5+height*.09){let xx=x+height*dx,zz=z+height*dz;if(xx>grid.maxX||zz>grid.maxZ)break;let diff=terrainSample1218(grid,xx,zz)-y-height;occ=Math.max(occ,Math.min(1,Math.max(0,diff/12)));if(occ>=1)break;}
 let k=(j*W+i)*4;im.data[k]=im.data[k+1]=im.data[k+2]=Math.round(occ*148);im.data[k+3]=255;}
 ctx.putImageData(im,0,0);return cv;
}
const normalCache1329=new Map();
function normalMap1329(T,kind='asphalt'){
 if(normalCache1329.has(kind))return normalCache1329.get(kind);
 const n=128,heights=new Float32Array(n*n),data=new Uint8Array(n*n*4);let seed=kind==='asphalt'?9281:kind==='terrain'?8291:7291;
 for(let z=0;z<n;z++)for(let x=0;x<n;x++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let a=x*2*Math.PI/n,b=z*2*Math.PI/n,r=seed/4294967296;heights[z*n+x]=kind==='water'? .40*Math.sin(a*5+b*3)+.24*Math.sin(b*9-a*2)+.18*Math.cos(a*11+b*7):kind==='terrain'?r*.27+.20*Math.sin(a*13+b*7)+.15*Math.sin(b*17-a*9):r*.55+.14*Math.sin(a*21+b*9)+.09*Math.cos(b*25-a*13);}
 const get=(x,y)=>heights[((y+n)%n)*n+(x+n)%n];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let dx=(get(x-1,y)-get(x+1,y))*.72,dy=(get(x,y-1)-get(x,y+1))*.72,l=Math.hypot(dx,dy,1),k=(y*n+x)*4;data[k]=Math.round(127.5*(1+dx/l));data[k+1]=Math.round(127.5*(1+dy/l));data[k+2]=Math.round(127.5*(1+1/l));data[k+3]=255;}
 let tex=new T.DataTexture(data,n,n,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.anisotropy=2;tex.needsUpdate=true;normalCache1329.set(kind,tex);return tex;
}
let env1329=null;
// Low-resolution HDR-like sky lighting approximation; baked once, no live cube-camera passes.
function pbrSky1329(T){if(env1329)return env1329;let n=64,faces=[];for(let face=0;face<6;face++){let cv=document.createElement('canvas');cv.width=cv.height=n;let ctx=cv.getContext('2d'),im=ctx.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let u=2*(x+.5)/n-1,w=2*(y+.5)/n-1,d=[[1,-w,-u],[-1,-w,u],[u,1,w],[u,-1,-w],[u,-w,1],[-u,-w,-1]][face],l=Math.hypot(...d),h=Math.max(0,d[1]/l),g=Math.max(0,(d[0]*.38+d[1]*.10+d[2]*.919)/l),a=Math.pow(g,8),k=(y*n+x)*4;let col=d[1]<0?[.17,.23,.32]:[.48-.32*h,.73-.29*h,.88-.20*h];for(let j=0;j<3;j++)im.data[k+j]=Math.round(255*Math.min(1,col[j]+a*[.48,.29,.12][j]));im.data[k+3]=255;}ctx.putImageData(im,0,0);faces.push(cv);}env1329=new T.CubeTexture(faces);env1329.encoding=T.sRGBEncoding;env1329.needsUpdate=true;return env1329;}
let asphaltTex1330=null;function roadMaterial(T,g){if(!asphaltTex1330){let cv=document.createElement('canvas');cv.width=cv.height=256;let ctx=cv.getContext('2d'),im=ctx.createImageData(256,256),seed=1200;for(let k=0;k<im.data.length;k+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let v=54+seed/4294967296*19;im.data[k]=v;im.data[k+1]=v;im.data[k+2]=v+2;im.data[k+3]=255;}ctx.putImageData(im,0,0);let t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;asphaltTex1330=t;}let t=asphaltTex1330;let a=g.attributes.position,uv=[],paintUV=[],run=0,px=0,pz=0;for(let i=0;i<a.count;i++){uv.push(a.getX(i)/8,a.getZ(i)/8);if(i%2===0){let x=(a.getX(i)+a.getX(i+1))*.5,z=(a.getZ(i)+a.getZ(i+1))*.5;if(i)run+=Math.hypot(x-px,z-pz);px=x;pz=z;}paintUV.push(i%2?14:-14,run);}g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('fujiPaintUV1317',new T.Float32BufferAttribute(paintUV,2));
 // Give each road triangle the same cubic centreline parameters for its segment.
 // The asphalt geometry stays unchanged. Paint has a shared tangent at each join.
 if(g.index&&a.count>=6&&a.count%2===0){
 let count=a.count/2,closed=Math.hypot((a.getX(0)+a.getX(1)-a.getX(a.count-2)-a.getX(a.count-1))*.5,(a.getZ(0)+a.getZ(1)-a.getZ(a.count-2)-a.getZ(a.count-1))*.5)<.1,n=closed?count-1:count;
 let centers=Array.from({length:count},(_,i)=>[(a.getX(i*2)+a.getX(i*2+1))*.5,(a.getZ(i*2)+a.getZ(i*2+1))*.5,Math.hypot(a.getX(i*2)-a.getX(i*2+1),a.getZ(i*2)-a.getZ(i*2+1))*.5]);
 let tangent=i=>{let p=centers[closed?(i+n-1)%n:Math.max(0,i-1)],q=centers[closed?(i+1)%n:Math.min(count-1,i+1)],x=q[0]-p[0],z=q[1]-p[1],l=Math.hypot(x,z)||1;return [x/l,z/l];};
 let ix=g.index.array,flat=g.toNonIndexed(),ab=[],tt=[],ww=[],local=[];
 for(let k=0;k<ix.length;k+=3){let i=Math.min(Math.floor(ix[k]/2),Math.floor(ix[k+1]/2),Math.floor(ix[k+2]/2)),p=centers[i],q=centers[i+1],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz)||1,A=tangent(i),B=tangent(closed?(i+1)%n:i+1);
 for(let m=0;m<3;m++){let k0=ix[k+m];ab.push(dx,dz,0,0);tt.push(A[0]*l,A[1]*l,B[0]*l,B[1]*l);ww.push(p[2],q[2],Math.floor(k0/2)-i);local.push(a.getX(k0)-p[0],a.getZ(k0)-p[1]);}}
 g.setIndex(null);for(let key of Object.keys(flat.attributes))g.setAttribute(key,flat.attributes[key]);g.setAttribute('fujiChord1318',new T.Float32BufferAttribute(ab,4));g.setAttribute('fujiTangent1318',new T.Float32BufferAttribute(tt,4));g.setAttribute('fujiWidths1318',new T.Float32BufferAttribute(ww,3));g.setAttribute('fujiLocal1318',new T.Float32BufferAttribute(local,2));
 }let mat=new T.MeshPhongMaterial({map:t,bumpMap:t,bumpScale:.045,color:0xf2f2f2,shininess:12,specular:0x202428,reflectivity:0,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});mat.userData.fujiRoad1206=true;mat.extensions={...mat.extensions,derivatives:true};
 // Analytic antialiasing of the actual asphalt surface, independent of geometry overlays.
 mat.onBeforeCompile=function(shader){
  shader.vertexShader='attribute vec2 fujiPaintUV1317;attribute vec4 fujiChord1318;attribute vec4 fujiTangent1318;attribute vec3 fujiWidths1318;attribute vec2 fujiLocal1318;varying vec2 fujiPaint1317;varying vec4 fc1318,ft1318;varying vec3 fw1318;varying vec2 fl1318;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfujiPaint1317=fujiPaintUV1317;fc1318=fujiChord1318;ft1318=fujiTangent1318;fw1318=fujiWidths1318;fl1318=fujiLocal1318;');
  shader.fragmentShader='varying vec2 fujiPaint1317;varying vec4 fc1318,ft1318;varying vec3 fw1318;varying vec2 fl1318;\nfloat fujiStripe1317(float d,float halfWidth,float aa){return clamp((halfWidth-d)/aa+.5,0.,1.)-clamp((-halfWidth-d)/aa+.5,0.,1.);}\nvec2 cp1318(float u){return (3.*u*u-2.*u*u*u)*fc1318.xy+(u*u*u-2.*u*u+u)*ft1318.xy+(u*u*u-u*u)*ft1318.zw;}\nvec2 ct1318(float u){return (6.*u-6.*u*u)*fc1318.xy+(3.*u*u-4.*u+1.)*ft1318.xy+(3.*u*u-2.*u)*ft1318.zw;}\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float lane1317=abs(fujiPaint1317.x);
 float aa1317=clamp(fwidth(fujiPaint1317.x)*0.65,0.008,0.22);
 float u1318=clamp(fw1318.z,0.,1.);vec2 t1318=ct1318(u1318);
 u1318=clamp(u1318+dot(fl1318-cp1318(u1318),t1318)/max(.001,dot(t1318,t1318)),0.,1.);
 t1318=ct1318(u1318);vec2 n1318=normalize(vec2(-t1318.y,t1318.x)+vec2(1e-8));
 float smoothLane1318=abs(dot(fl1318-cp1318(u1318),n1318))*14./max(.1,mix(fw1318.x,fw1318.y,u1318));
 float aaCenter1318=clamp(fwidth(smoothLane1318),.012,.9);
 float center1317=fujiStripe1317(smoothLane1318-.49,.19,aaCenter1318);
 float edge1317=fujiStripe1317(lane1317-13.49,.18,aa1317);
 float dash1317=fujiStripe1317(mod(fujiPaint1317.y,26.0)-6.5,6.5,clamp(fwidth(fujiPaint1317.y)*.65,.02,3.0));
 float divider1317=fujiStripe1317(lane1317-7.0,.13,aa1317)*dash1317;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.52,.025),center1317);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.93,.87),max(edge1317,divider1317));`);
 };mat.customProgramCacheKey=()=> 'fuji-aa-paint-1318';return mat;}
function torii1220(T,scene,pts,FINISH,matchNC2=true){let N=pts.length,HW=18,P=pts.map(p=>new T.Vector3(p.x,p.y,p.z)),TN=P.map((p,i)=>{let a=P[(i+N-1)%N],b=P[(i+1)%N],d=Math.hypot(b.x-a.x,b.z-a.z)||1;return{x:(b.x-a.x)/d,z:(b.z-a.z)/d};}),roadY=(i,l)=>pts[i].y+(pts[i].b||0)*l;
 let i=FINISH,p=P[i],t=TN[i],g=new T.Group();g.name='NC2 Torii finish gate';g.position.set(p.x,Math.max(roadY(i,-HW),roadY(i,HW)),p.z);g.rotation.y=Math.atan2(-t.x,-t.z);scene.add(g);
 let red=new T.MeshPhongMaterial({color:0xa43a2c,shininess:30,emissive:0x491009,emissiveIntensity:.045,side:T.DoubleSide}),black=new T.MeshPhongMaterial({color:0x202126,shininess:92,specular:0x797b80,side:T.DoubleSide}),gold=new T.MeshPhongMaterial({color:0xb08a45,shininess:75}),warm=new T.MeshBasicMaterial({color:0xc2a98e}),box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.57,1,16),o=new T.Object3D(),batches=new Map();
 function add(mat,geo,x,y,z,w,h,d,rx=0,ry=0,rz=0){o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix();let key=mat.uuid+geo.uuid;if(!batches.has(key))batches.set(key,{mat,geo,ms:[]});batches.get(key).ms.push(o.matrix.clone());}
 let post=HW+7,span=post*1.72,top=39;
 // Fuji terrain can lie below the banked road; support every column down to actual ground.
 let foundations1231=[],grid1231=matchNC2?scene.userData.fujiOpenTerrain1218:null;
 function foundation1231(cx,cy,cz,angle,x,z,diameter){if(!grid1231)return;let wx=cx+Math.cos(angle)*x+Math.sin(angle)*z,wz=cz-Math.sin(angle)*x+Math.cos(angle)*z,ground=terrainSample1218(grid1231,wx,wz);if(!Number.isFinite(ground)||ground>=cy-.15)return;let bottom=ground-.65,h=cy-bottom+.22;foundations1231.push([wx,bottom+h/2,wz,diameter,h]);}
 if(matchNC2)for(let side of [-1,1]){foundation1231(g.position.x,g.position.y,g.position.z,g.rotation.y,side*post,0,7.3);for(let z of [-5.7,5.7])foundation1231(g.position.x,g.position.y,g.position.z,g.rotation.y,side*post,z,5);for(let z of [-8,8])foundation1231(g.position.x,g.position.y,g.position.z,g.rotation.y,side*(post+2),z,2.4);}
 for(let side of [-1,1]){let x=side*post;add(red,cyl,x-side*.55,top*.5,0,6.1,top,6.1,0,0,side*.028);add(black,cyl,x,2.1,0,7.2,4.2,7.2);add(red,cyl,x-side*1.05,top-1.6,0,7.9,3.0,7.9);
 // Short auxiliary posts in front and behind the primary columns, not in the driving lane.
 for(let z of [-5.7,5.7]){add(red,cyl,x,11,z,4.2,22,4.2);add(black,cyl,x,1.8,z,4.9,3.6,4.9);add(black,box,x,22,z,5.6,1.15,5.6);add(red,box,x,23,z,4.6,.7,4.6);for(let y of [8,17])add(gold,box,x,y,z+Math.sign(z)*2.12,1.05,2.3,.32);}
 for(let z of [-8,8]){add(black,box,x+side*2,.55,z,2.1,1.1,2.2);add(warm,box,x+side*2,1.18,z,1.5,.18,1.5);}
 }
 // Nuki: long simple red crossbeam with a thin dark top, and a central framed plaque.
 add(red,box,0,30,0,span*1.62,3.1,4.8);add(black,box,0,31.72,0,span*1.64,.35,5.1);
 add(red,box,0,35,0,3.5,8,3.9);
 for(let side of [-1,1]){add(gold,box,0,35.6,side*2.67,4.2,7.6,.42);add(black,box,0,35.6,side*2.93,3.55,6.95,.36);for(let k=0;k<4;k++)add(gold,box,0,37.5-k*1.2,side*3.16,1.25-(k%2)*.28,.25,.12);}
 // Three long stacked solid curved beams, no pagoda roof: ends flare upward.
 function sweep(mat,half,bottom,height,depth,curve,parent=g){let v=[],ix=[],N=48;for(let j=0;j<=N;j++){let u=j/N*2-1,x=u*half,y=bottom+curve*(.34*u*u+.66*Math.pow(Math.abs(u),6)),h=height*(1-.18*Math.pow(Math.abs(u),6));for(let [z,dy] of [[-depth*.43,0],[depth*.43,0],[depth*.5,h],[ -depth*.5,h]])v.push(x,y+dy,z);if(j){let q=(j-1)*4;for(let k=0;k<4;k++){let l=(k+1)%4;ix.push(q+k,q+4+k,q+l,q+l,q+4+k,q+4+l);}}}ix.push(0,1,2,0,2,3,N*4,N*4+2,N*4+1,N*4,N*4+3,N*4+2);let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ix);geo=geo.toNonIndexed();geo.computeVertexNormals();if(parent)parent.add(new T.Mesh(geo,mat));return geo;}
 sweep(red,span*.88,37.8,4.0,6.2,2.6);sweep(black,span*.97,41.45,1.45,8.0,3.2);sweep(black,span,42.85,.85,9.0,3.5);
 // Localized theatrical amber-white uplighting on the gate only; no global shadow pass.
 for(let mat of [red,black,gold]){mat.onBeforeCompile=shader=>{shader.uniforms.toriiPost1154={value:post};shader.vertexShader='varying vec3 tp1154; varying vec3 tn1154;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vec4 q=vec4(position,1.);vec3 nn=normal;\n#ifdef USE_INSTANCING\n q=instanceMatrix*q;mat3 im=mat3(instanceMatrix);nn=im*(normal/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));\n#endif\n tp1154=q.xyz;tn1154=normalize(nn);');shader.fragmentShader='uniform float toriiPost1154;varying vec3 tp1154;varying vec3 tn1154;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float lit=0.;for(int j=0;j<4;j++){float side=mod(float(j),2.)*2.-1.;float front=floor(float(j)/2.)*2.-1.;vec3 src=vec3(side*(toriiPost1154+2.),1.,front*8.);vec3 ray=tp1154-src;float d=length(ray);vec3 dir=ray/max(d,.01);float cone=smoothstep(.48,.91,dot(dir,normalize(vec3(-side*.16,1.,-front*.32))));lit+=cone*(.27+2.05*max(0.,dot(normalize(tn1154),-dir)))/(1.+d*d*.0009);}
 totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.79,.57)*lit*.20;
 `);};mat.customProgramCacheKey=()=> 'FujiToriiSoft1343';}
 for(let {mat,geo,ms} of batches.values()){let m=new T.InstancedMesh(geo,mat,ms.length);ms.forEach((v,j)=>m.setMatrixAt(j,v));m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;g.add(m);}
 // Slender torii exclusively before the main gate, with generous spacing along the solid approach.
 function gatePath1164(dir){let path=[{i:FINISH,d:0}],d=0;for(let k=1;k<=Math.min(120,N-1);k++){let a=(FINISH+dir*k+N)%N,b=(FINISH+dir*(k-1)+N)%N;if(pts[a]?.gap||pts[a]?.editGap735)break;d+=Math.hypot(P[a].x-P[b].x,P[a].z-P[b].z);path.push({i:a,d});}return path;}
 let rear1164=gatePath1164(-1),rearGrid1164=rear1164[Math.min(40,rear1164.length-1)].d,spacing1164=Math.max(16,rearGrid1164*.94/10);
 let r1162=new T.MeshPhongMaterial({color:0xa43a2c,shininess:30,emissive:0x491009,emissiveIntensity:.045,side:T.DoubleSide}),b1162=new T.MeshPhongMaterial({color:0x202126,shininess:92,specular:0x797b80,side:T.DoubleSide}),p1162=HW+3.4,h1162=25.5,half1162=p1162+4.4;
 // Match the main torii's amber-white uplighting in each small gate's local coordinate system.
 for(let mat of [r1162,b1162]){mat.onBeforeCompile=shader=>{
 shader.uniforms.smallPost1168={value:p1162};
 shader.vertexShader='attribute vec4 gateFrame1168; varying vec3 gateP1168; varying vec3 gateN1168;\n'+shader.vertexShader;
 shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 q1168=instanceMatrix*vec4(position,1.); mat3 m1168=mat3(instanceMatrix); vec3 n1168=m1168*(normal/vec3(dot(m1168[0],m1168[0]),dot(m1168[1],m1168[1]),dot(m1168[2],m1168[2]))); vec3 d1168=q1168.xyz-gateFrame1168.xyz; float c1168=cos(gateFrame1168.w),s1168=sin(gateFrame1168.w); gateP1168=vec3(c1168*d1168.x-s1168*d1168.z,d1168.y,s1168*d1168.x+c1168*d1168.z);gateN1168=normalize(vec3(c1168*n1168.x-s1168*n1168.z,n1168.y,s1168*n1168.x+c1168*n1168.z));');
 shader.fragmentShader='uniform float smallPost1168; varying vec3 gateP1168; varying vec3 gateN1168;\n'+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float lit1168=0.;for(int j=0;j<4;j++){float side=mod(float(j),2.)*2.-1.;float front=floor(float(j)/2.)*2.-1.;vec3 src=vec3(side*(smallPost1168+1.4),.6,front*4.);vec3 ray=gateP1168-src;float d=length(ray);vec3 dir=ray/max(d,.01);float cone=smoothstep(.48,.91,dot(dir,normalize(vec3(-side*.16,1.,-front*.24))));lit1168+=cone*(.27+2.05*max(0.,dot(normalize(gateN1168),-dir)))/(1.+d*d*.0018);}
 totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.79,.57)*lit1168*.20;
 `);};mat.customProgramCacheKey=()=> 'FujiSmallToriiSoft1343';}
 let roof1162=sweep(r1162,half1162*.92,h1162,1.65,2.1,1.35,null),cap1162=sweep(b1162,half1162,h1162+1.55,.65,2.65,1.65,null);
 let gate1162=new T.Object3D(),part1162=new T.Object3D(),sets1162=new Map();
 function add1162(mat,geo,x,y,z,w,h,d,rz=0){part1162.position.set(x,y,z);part1162.rotation.set(0,0,rz);part1162.scale.set(w,h,d);part1162.updateMatrix();let key=mat.uuid+geo.uuid;if(!sets1162.has(key))sets1162.set(key,{mat,geo,ms:[],frames:[]});let batch1168=sets1162.get(key);batch1168.ms.push(gate1162.matrix.clone().multiply(part1162.matrix));batch1168.frames.push(gate1162.position.x,gate1162.position.y,gate1162.position.z,gate1162.rotation.y);}
 let path1162=rear1164,usable1164=Math.max(0,path1162.at(-1).d-8);if(matchNC2){let t=TN[FINISH];for(let j=1;j<path1162.length;j++){let q=TN[path1162[j].i],turn=Math.acos(Math.max(-1,Math.min(1,t.x*q.x+t.z*q.z)));if(turn>Math.PI/7){usable1164=Math.min(usable1164,Math.max(0,path1162[j-1].d-4));break;}}}let count1165=matchNC2?Math.min(10,Math.floor(usable1164/6)):Math.min(20,Math.floor(usable1164/14)),step1164=count1165?Math.min(matchNC2?16.89524682893224:spacing1164,usable1164/count1165):0;for(let k=1;k<=count1165;k++){let distance=k*step1164,j=1;while(j<path1162.length-1&&path1162[j].d<distance)j++;let a=path1162[j-1],b=path1162[j],u=(distance-a.d)/Math.max(.001,b.d-a.d),center=P[a.i].clone().lerp(P[b.i],u),tx=TN[a.i].x*(1-u)+TN[b.i].x*u,tz=TN[a.i].z*(1-u)+TN[b.i].z*u;
 let left=roadY(a.i,-p1162)*(1-u)+roadY(b.i,-p1162)*u,right=roadY(a.i,p1162)*(1-u)+roadY(b.i,p1162)*u,base=Math.max(left,right);
 gate1162.position.set(center.x,base,center.z);gate1162.rotation.set(0,Math.atan2(-tx,-tz),0);gate1162.updateMatrix();
 for(let side of [-1,1]){let foot=(side<0?left:right)-base,hh=h1162-foot;if(matchNC2){foundation1231(center.x,base+foot,center.z,gate1162.rotation.y,side*p1162,0,2.2);for(let z of [-4,4])foundation1231(center.x,base+foot,center.z,gate1162.rotation.y,side*(p1162+1.4),z,1.35);}add1162(r1162,cyl,side*(p1162-.32),foot+hh/2,0,1.65,hh,1.65,side*.018);add1162(b1162,cyl,side*p1162,foot+.85,0,2.1,1.7,2.1);add1162(r1162,cyl,side*(p1162-.54),h1162-.5,0,2.3,1.15,2.15);for(let z of [-4,4]){add1162(b1162,box,side*(p1162+1.4),foot+.3,z,1.25,.6,1.3);add1162(warm,box,side*(p1162+1.4),foot+.65,z,.95,.10,.95);}}
 add1162(r1162,box,0,h1162-4.7,0,(p1162+1.4)*2,1.12,1.45);add1162(b1162,box,0,h1162-4.05,0,(p1162+1.6)*2,.18,1.65);
 add1162(r1162,box,0,h1162-2.35,0,1.3,3.8,1.3);add1162(b1162,box,0,h1162-2.35,.76,.95,2.7,.18);
 add1162(r1162,roof1162,0,0,0,1,1,1);add1162(b1162,cap1162,0,0,0,1,1,1);
 }
 for(let {mat,geo,ms,frames} of sets1162.values()){let localGeo=geo.clone();localGeo.setAttribute('gateFrame1168',new T.InstancedBufferAttribute(new Float32Array(frames),4));let m=new T.InstancedMesh(localGeo,mat,ms.length);ms.forEach((v,j)=>m.setMatrixAt(j,v));m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;m.name='NC2 twenty slender start torii';scene.add(m);}
 if(foundations1231.length){let geo=new T.CylinderGeometry(.50,.54,1,12),mat=new T.MeshLambertMaterial({color:0x39383a}),m=new T.InstancedMesh(geo,mat,foundations1231.length);let q=new T.Object3D();foundations1231.forEach((p,i)=>{q.position.set(p[0],p[1],p[2]);q.scale.set(p[3],p[4],p[3]);q.updateMatrix();m.setMatrixAt(i,q.matrix);});m.instanceMatrix.needsUpdate=true;m.name='Fuji grounded torii stone foundations';scene.add(m);}return {accent:warm,additionalGates:count1165,spacing:step1164,foundations:foundations1231.length};
}
// One-time migration: widen the descent of the actual saved track, never replace its geometry.
function widenDescent1232(track){
 if(!track?.points?.length||track.points[0]?.fujiWidth1232)return track;
 let points=track.points.map(p=>({...p})),n=points.length,closed=n>3&&Math.hypot(points[0].x-points[n-1].x,points[0].z-points[n-1].z)<.01;
 if(closed)n--;let start=Math.max(0,Math.min(n-1,Math.round((points[0].finish782??25)*n/600))),bottom=Math.max(start,Math.min(n-1,Math.round((points[0].fujiEnd1200??339)*n/600)));
 if(bottom<=start+5)return track;
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);},width=points.map(p=>Number(p.w)||14),dist=[0],radius=[];
 for(let i=0;i<n;i++){let a=points[(i+n-1)%n],b=points[i],c=points[(i+1)%n],A=Math.hypot(b.x-a.x,b.z-a.z),B=Math.hypot(c.x-b.x,c.z-b.z),C=Math.hypot(c.x-a.x,c.z-a.z),cross=Math.abs((b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x));radius[i]=cross>1e-6?A*B*C/(2*cross):1e6;if(i)dist[i]=dist[i-1]+A;}
 let target=width.slice();
 for(let i=start;i<=bottom;i++){let d=dist[i]-dist[start],end=dist[bottom]-dist[i],f=ease((d-55)/105)*ease(end/130),bend=ease((120-radius[i])/80),desired=width[i]*(1+(.28+.14*bend)*f),cap=radius[i]*.72;
 // Guard against overlapping adjacent bends, including custom user edits.
 for(let j=0;j<n;j++){let sep=Math.min(Math.abs(i-j),n-Math.abs(i-j));if(sep<7)continue;let d=Math.hypot(points[i].x-points[j].x,points[i].z-points[j].z);if(d<100)cap=Math.min(cap,d*.45);}
 target[i]=Math.max(width[i],Math.min(desired,cap,23));}
 // Constrain the extra width to change gradually over physical distance.
 for(let i=start;i<=bottom;i++){let extra=target[i]-width[i];for(let j=Math.max(start,i-8);j<=Math.min(bottom,i+8);j++)extra=Math.min(extra,target[j]-width[j]+Math.abs(dist[i]-dist[j])*.075);points[i].w=width[i]+Math.max(0,extra);}
 points[0].fujiWidth1232=true;if(closed)points[n]={...points[0]};return {...track,points};
}
function withoutTunnel1227(track){let points=track.points.map((p,i)=>{let q={...p};if(q.fujiTunnel1207){q.fujiTunnel1207=false;if(q.terrain769==='Tunnel')q.terrain769='Cut';}if(Array.isArray(q.tunnels1207)&&q.tunnels1207.length)q.tunnels1207=[];return q;});if(points[0]?.fuji1200&&points[0].finish782===25&&!points[0].finishAligned1325){let n=points.length-(Math.hypot(points[0].x-points.at(-1).x,points[0].z-points.at(-1).z)<.01?1:0),d=[0];for(let i=1;i<=n;i++){let a=points[i-1],b=points[i%n];d.push(d[i-1]+Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z));}let target=d[n]*25/600,j=1;while(j<n-1&&d[j]<target)j++;if(target-d[j-1]<d[j]-target)j--;points[0].finish782=Math.round(j*600/n);points[0].finishAligned1325=true;if(n<points.length){points[n].finish782=points[0].finish782;points[n].finishAligned1325=true;}}return {...track,points};}
// WIP lakeside incident: a shared visual and driveable detour, independent of stored road edits.
// v1307: one continuous signed grade profile, with zero acceleration at the grade joins.
function gradeProfile1307(d,L,y0,y1,g0=0,g1=0,A=40,B=40){
 if(L<=.001)return y1;
 d=Math.max(0,Math.min(L,d));let sec=(y1-y0)/L;
 A=Math.min(A,L*.40);B=Math.min(B,L*.40);
 if(Math.abs(sec)<.00001)return y0;
 let sign=Math.sign(sec);g0=sign*Math.max(0,Math.min(Math.abs(sec)*1.5,g0*sign));g1=sign*Math.max(0,Math.min(Math.abs(sec)*1.5,g1*sign));
 let g=(y1-y0-g0*A*.5-g1*B*.5)/(L-(A+B)*.5),I=u=>u*u*u*(1-.5*u);
 if(d<A){let u=d/A;return y0+g0*d+(g-g0)*A*I(u);}
 let y=y0+(g0+g)*A*.5;
 if(d<=L-B)return y+g*(d-A);
 let x=d-(L-B),u=x/B;return y+g*(L-B-A)+g*x+(g1-g)*B*I(u);
}
function smoothMountain1307(plan){
 if(!plan?.flightClimb)return plan;
 let lo=plan.climbStart,hi=plan.land,L=hi-lo,y0=plan.waterY+3.4,land=sampleWater1234(plan,hi),end=sampleWater1234(plan,Math.min(plan.length,hi+15)),g1=(end.y-land.y)/Math.max(1,Math.min(plan.length-hi,15));
 for(let p of plan.samples){if(p.d>=plan.launch&&p.d<=lo)p.y=y0;else if(p.d>lo&&p.d<=hi)p.y=gradeProfile1307(p.d-lo,L,y0,land.y,0,g1,Math.min(135,L*.18),Math.min(165,L*.20));}
 plan.smoothWater1307=true;plan.mountainWater1303=true;plan.waterOnly1300=true;
 // Keep placed rocks and their hit tests on the same rebuilt surface.
 for(let rock of plan.gravelRocks1302||[])rock.y=sampleWater1234(plan,rock.d,rock.lane).y;
 return plan;
}
function waterPlan1234(T,input,originalMarina=false){
 let pts=input.slice(),n=pts.length;if(n<30)return null;if(Math.hypot(pts[0].x-pts[n-1].x,pts[0].z-pts[n-1].z)<.01){pts.pop();n--;}
 if(pts.some(p=>p.editGap735))return null;
 let low=Math.min(...pts.map(p=>p.y)),front=Math.max(...pts.map(p=>p.z)),dist=[0],best=null;
 for(let i=1;i<n;i++)dist[i]=dist[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z);
 for(let i=2;i<n-12;i++){let a=pts[i];if(a.y>low+35||a.z<front-180)continue;
 for(let j=i+6;j<Math.min(n-3,i+45);j++){let c=pts[j],len=dist[j]-dist[i],span=Math.abs(c.x-a.x);if(len<110||len>240||span<95||c.y>low+35||c.z<front-180)continue;
 let mid=pts[Math.round((i+j)/2)],sign=Math.sign(c.x-a.x),bend=0;
 for(let k=i+1;k<j;k++){let p=pts[k];if((p.x-pts[k-1].x)*sign<0)bend+=Math.abs(p.x-pts[k-1].x);}
 if(bend>span*.24)continue;
 let score=Math.abs(span-175)*.6+Math.abs(len-185)*.25+(a.y+c.y-2*low)*2.1+(2*front-a.z-c.z)*.35+bend*3+Math.abs(mid.z-(a.z+c.z)*.5)*.8;
 if(!best||score<best.score)best={i,j,score};
 }}
 if(!best)return null;
 // The piers start at the outer ends of the lakefront, not in the middle.
 let i=best.i,j=best.j;
 while(i>2&&dist[best.i]-dist[i]<88&&pts[i-1].y<low+46&&pts[i-1].z>front-225)i--;
 while(j<n-3&&dist[j]-dist[best.j]<88&&pts[j+1].y<low+46&&pts[j+1].z>front-225)j++;
 let oldExit=j,oldEntry=i,oldSpan=Math.abs(pts[j].x-pts[i].x);while(j<n-4&&dist[j]-dist[oldExit]<94&&pts[j+1].z>front-245&&pts[j+1].y<low+75)j++;while(i>2&&dist[oldEntry]-dist[i]<62&&pts[i-1].y<low+58&&pts[i-1].z>front-245)i--;if(!originalMarina)i=Math.max(2,i-7);let a=pts[i],c=pts[j],sign=Math.sign(c.x-a.x),span=Math.abs(c.x-a.x),waterY=low-4;
 if(span<145)return null;
 let tangent=k=>{let p=pts[k-1],q=pts[k+1],d=Math.hypot(q.x-p.x,q.z-p.z)||1;return{x:(q.x-p.x)/d,z:(q.z-p.z)/d};},ta=tangent(i),tc=tangent(j),V=(x,z)=>new T.Vector3(x,0,z);
 // Use the same road envelope as the actual shoreline so short piers reach open water.
 let bottom=Math.round(pts[0].fujiEnd1200??339),field=uphillField1219(pts,bottom);
 function shore(x){let edge=-Infinity;for(let k=0;k<n;k++){let p=pts[k],q=pts[(k+1)%n],steps=Math.max(1,Math.ceil(Math.hypot(q.x-p.x,q.z-p.z)/7));for(let l=0;l<=steps;l++){let f=l/steps,xx=p.x+(q.x-p.x)*f,zz=p.z+(q.z-p.z)*f,w=(p.w||14)*(1-f)+(q.w||14)*f+(k>=bottom&&k<field.end?45:24),dx=x-xx;if(Math.abs(dx)<w)edge=Math.max(edge,zz+Math.sqrt(w*w-dx*dx));}}let z=Math.max(front-260,Number.isFinite(edge)?edge:front+100);for(let k=0;k<16;k++){let q=fieldInfo1219(field,x,z);if(!q||!Number.isFinite(q.signed)||q.signed>12)break;z+=12;}return z;}
 let shift=Math.min(32,oldSpan*.095),startX=a.x+sign*(originalMarina?Math.min(36,span*.10):Math.min(18,span*.045)),endX=c.x-sign*Math.min(15,shift*.5);
 function launchZ(x,base){return Math.max(base+58,...[-24,-12,0,12,24].map(dx=>shore(x+dx)+23));}
 let A=V(startX,launchZ(startX,a.z)),B=V(endX,launchZ(endX,c.z)),gap=Math.abs(B.x-A.x),radius=Math.max(43,Math.min(83,gap*.31)),reach=Math.max(260,Math.min(420,gap*1.05)),deep=Math.max(A.z,B.z)+reach;
 function bez(a,b,c,d){let q=new T.CubicBezierCurve3(a,b,c,d);q.arcLengthDivisions=1200;q.updateArcLengths();return q;}
 let h1=Math.min(38,Math.hypot(A.x-a.x,A.z-a.z)*.30),h2=Math.min(38,Math.hypot(B.x-c.x,B.z-c.z)*.30);
 let first=bez(V(a.x,a.z),V(a.x+ta.x*h1,a.z+ta.z*h1),V(A.x,A.z-h1),A),last=bez(B,V(B.x,B.z-h2),V(c.x-tc.x*h2,c.z-tc.z*h2),V(c.x,c.z));
 // Winding harbor course: alternating sweepers and a long final ramp approach.
 let flight=new T.CatmullRomCurve3(originalMarina?[A,V(A.x,A.z+reach*.22),V(A.x+sign*gap*.09,A.z+reach*.55),V(A.x+sign*gap*.25,deep-reach*.12),V(A.x+sign*gap*.43,deep-reach*.08),V(A.x+sign*gap*.55,deep-reach*.28),V(A.x+sign*gap*.68,deep-reach*.39),V(A.x+sign*gap*.82,deep-reach*.30),V(B.x+sign*gap*.09,B.z+reach*.48),V(B.x+sign*gap*.05,B.z+reach*.23),B]:[A,V(A.x,A.z+reach*.22),V(A.x+sign*gap*.09,A.z+reach*.55),V(A.x-sign*gap*.12,deep+reach*.08),V(A.x+sign*gap*.02,deep+reach*.42),V(A.x+sign*gap*.30,deep+reach*.46),V(A.x+sign*gap*.46,deep+reach*.20),V(A.x+sign*gap*.57,deep-reach*.05),V(A.x+sign*gap*.84,deep-reach*.03),V(A.x+sign*gap*1.16,deep+reach*.12),V(A.x+sign*gap*1.32,deep-reach*.17),V(B.x+sign*gap*.13,B.z+reach*.45),V(B.x+sign*gap*.04,B.z+reach*.22),B],false,'centripetal');flight.arcLengthDivisions=originalMarina?1600:2400;flight.updateArcLengths();
 let crash=Math.min(j-3,originalMarina?Math.max(oldEntry+3,best.i+1):i+3);
 // The truck sits after the branch has separated, not across the wooden deck.
 for(let k=crash;originalMarina&&k<Math.min(j-2,best.i+7);k++){let p=pts[k],clear=Infinity;for(let q of first.getSpacedPoints(35))clear=Math.min(clear,Math.hypot(q.x-p.x,q.z-p.z));if(clear>Math.max(a.w||14,18)+13){crash=k;break;}crash=k;}
 let flightWidth=Math.min(40,Math.max(24,gap*.105));
 let samples=[],length=0;const ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
 // Keep the launch deck high, but make the return pier a continuous submerged slipway.
 function deckHeight1239(curve,exit){let h=exit?c.y:a.y;for(let k=0;k<=80;k++){let p=curve.getPointAt(exit?1-k/80:k/80),q=roadEdge1237(pts,p.x,p.z);if(q.signed>=0){h=q.y;break;}}return Math.max(waterY+5,h);}
 let entryY=deckHeight1239(first,false)+2.4,exitY=deckHeight1239(last,true),flightLength=flight.getLength(),lowY=waterY+3.4;let rampLength=last.getLength();for(let k=1;k<=100;k++){let p=last.getPointAt(k/100);if(roadEdge1237(pts,p.x,p.z).signed<=2){rampLength=Math.max(1,last.getLength()*k/100);break;}}function lowFlight1241(u){return lowY+(entryY-lowY)*(1-ease(u*flightLength/105));}
 for(let [q,phase] of [[first,0],[flight,1],[last,2]]){let count=Math.max(12,Math.ceil(q.getLength()/3));for(let k=0;k<=count;k++){if(samples.length&&k===0)continue;let u=k/count,p=q.getPointAt(u),y=phase===0?entryY:phase===2?exitY:lowFlight1241(u);let prev=samples.at(-1);if(prev)length+=Math.hypot(p.x-prev.x,p.z-prev.z);samples.push({x:p.x,y,z:p.z,d:length,phase,u,w:phase===1?18+(flightWidth-18)*ease(Math.min(u,1-u)/.15)*(0.85+0.15*Math.cos(u*Math.PI*4)):Math.max(18,Math.min(21,(phase===0?a.w:c.w)||18))});}}
 let launch=samples[samples.findIndex(p=>p.phase===1)-1].d,land=samples[samples.findIndex(p=>p.phase===2)-1].d;let rampPlan={waterY,entryY,exitY,launch,land,rampLength,roadPoints:pts};for(let p of samples){if(p.phase===1)continue;p.y=deckHeight1242(rampPlan,p,p.d);if(p.phase===2)p.y=landingRide1242(rampPlan,p.y);}
 for(let k=0;k<samples.length;k++){let p=samples[k],a=samples[Math.max(0,k-1)],c=samples[Math.min(samples.length-1,k+1)],d=Math.hypot(c.x-a.x,c.z-a.z)||1;p.tx=(c.x-a.x)/d;p.tz=(c.z-a.z)/d;p.heading=Math.atan2(p.tx,p.tz);}
 // Extend the driveable first pier along the existing straight water approach,
 // so the car reaches the lake without the former raised lip and abrupt drop.
 let entryEdge1307=0;
 if(!originalMarina){
  let oldLaunch=launch;launch=Math.min(land-200,oldLaunch+54);
  for(let p of samples){if(p.d>oldLaunch)break;if(roadEdge1237(pts,p.x,p.z).signed<=0)entryEdge1307=p.d;}
  let edge=sampleWater1234({samples,length},entryEdge1307),edgeY=roadEdge1237(pts,edge.x,edge.z).y;
  let prior=sampleWater1234({samples,length},Math.max(0,entryEdge1307-8)),g0=(edgeY-roadEdge1237(pts,prior.x,prior.z).y)/Math.max(1,entryEdge1307-Math.max(0,entryEdge1307-8));
  for(let p of samples){if(p.d<=entryEdge1307){p.y=roadEdge1237(pts,p.x,p.z).y;p.phase=0;}else if(p.d<=launch){p.y=gradeProfile1307(p.d-entryEdge1307,launch-entryEdge1307,edgeY,lowY,g0,0,20,24);p.phase=0;}else if(p.d<=land)p.y=lowY;}
  // Explicit knot at the pier tip, rather than interpolating across a phase change.
  let at=samples.findIndex(p=>p.d>launch);if(at>0&&Math.abs(samples[at-1].d-launch)>.00001){let q=sampleWater1234({samples,length},launch);samples.splice(at,0,{...q,d:launch,y:lowY,phase:0,u:1});}
 }
 let gates=[];for(let u of [.09,.23,.39,.59,.76,.90]){let d=launch+(land-launch)*u,p=sampleWater1234({samples,length},d,0);gates.push({...p,d,offset:0,alt:0});}
 // Locate the overturned vehicle relative to the actual pier, not a fixed point index.
 let closure1257=null;
 if(!originalMarina){
  let deck=samples.filter(q=>q.phase===0),mouth=deck.find(q=>roadEdge1237(pts,q.x,q.z).signed>=0)||deck.at(-1),lip=deck.at(-1);
  let edgeX=Math.max(...deck.filter(q=>q.d>=mouth.d).map(q=>sign*q.x));
  let targetX=edgeX+lip.w+4;
  function poseAt(d){
   let k=i;while(k<j-1&&dist[k+1]<d)k++;
   let a=pts[k],b=pts[k+1],f=fcl1214((d-dist[k])/Math.max(.001,dist[k+1]-dist[k])),dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;
   return {x:a.x+dx*f,z:a.z+dz*f,y:a.y+(b.y-a.y)*f,w:(a.w||18)+((b.w||18)-(a.w||18))*f,tx:dx/L,tz:dz/L,idx:k,d};
  }
  let bestScore=Infinity;
  for(let d=dist[i];d<=Math.min(dist[j]-20,dist[i]+240);d+=1){
   let p=poseAt(d);if(sign*p.x<edgeX+lip.w-6)continue;
   let half=Math.max(43,2*p.w+13)*.5,clear=Infinity;
   for(let l=-half;l<=half;l+=3)for(let f of [-5.5,0,5.5]){
    let x=p.x-p.tz*l+p.tx*f,z=p.z+p.tx*l+p.tz*f;
    for(let q of deck)clear=Math.min(clear,Math.hypot(x-q.x,z-q.z)-q.w);
   }
   if(clear<5)continue;
   let score=Math.abs(sign*p.x-targetX)+Math.abs(p.z-mouth.z)*.18;
   if(score<bestScore){bestScore=score;closure1257={...p,clear,barrier:poseAt(Math.min(dist[j]-1,d+14))};}
  }
  if(closure1257)crash=closure1257.idx;
 }
 let plan={start:i,end:j,crash,closure1257,samples,length,launch,land,waterY,gates,entryY,exitY,rampLength,roadPoints:pts,smoothLaunch1307:!originalMarina,entryEdge1307};
 if(!originalMarina){
  let edge=length;for(let p of samples){if(p.d<=land)continue;if(roadEdge1237(pts,p.x,p.z).signed<=0){edge=p.d;break;}}
  let e=sampleWater1234(plan,edge),ey=roadEdge1237(pts,e.x,e.z).y;
  let next=sampleWater1234(plan,Math.min(length,edge+8)),g=(roadEdge1237(pts,next.x,next.z).y-ey)/Math.max(1,Math.min(length-edge,8));
  for(let p of samples){if(p.d>=land&&p.d<=edge)p.y=gradeProfile1307(p.d-land,edge-land,waterY+3.4,ey,0,g,24,24);else if(p.d>edge)p.y=roadEdge1237(pts,p.x,p.z).y;}
  plan.smoothReturn1308=true;plan.returnEdge1308=edge;plan.waterOnly1300=true;
 }
 return plan;
}
// Signed distance to the existing asphalt, using interpolated local widths and banking.
function roadEdge1237(pts,x,z){let best=Infinity,yy=0;for(let i=0;i<pts.length;i++){let p=pts[i],q=pts[(i+1)%pts.length],dx=q.x-p.x,dz=q.z-p.z,L=dx*dx+dz*dz;if(L<.00001)continue;let f=Math.max(0,Math.min(1,((x-p.x)*dx+(z-p.z)*dz)/L)),xx=x-p.x-dx*f,zz=z-p.z-dz*f,w=(p.w||14)*(1-f)+(q.w||14)*f,lat=(-dz*xx+dx*zz)/Math.sqrt(L),d=Math.hypot(xx,zz)-w;if(d<best){best=d;yy=p.y+(q.y-p.y)*f+((p.b||0)*(1-f)+(q.b||0)*f)*Math.max(-w,Math.min(w,lat));}}return {signed:best,y:yy};}
function deckHeight1242(plan,p,d){let q=roadEdge1237(plan.roadPoints,p.x,p.z);if(plan.smoothLaunch1307&&d<=plan.launch){let f=(1-fs1214(Math.max(0,q.signed)/12))*(1-fs1214((d-plan.entryEdge1307)/28));return p.y+(q.y-p.y)*f;}if(plan.smoothReturn1308&&d>=plan.land){let f=fs1214((d-plan.returnEdge1308+14)/14)*(1-fs1214(Math.max(0,q.signed)/12));return p.y+(q.y-p.y)*f;}let tip=plan.waterY-1.2,height=d<=plan.launch?plan.entryY:tip+(plan.exitY-tip)*fs1214((d-plan.land)/Math.max(1,plan.rampLength)),f=1-fs1214(d<=plan.launch?q.signed/20:(q.signed+1)/15);return height*(1-f)+q.y*f;}
// Soft contact: skim above water until the sloping deck catches the vehicle.
function landingRide1242(plan,y){let floor=plan.waterY+3.4,k=.8,h=Math.max(k-Math.abs(y-floor),0)/k;return Math.max(y,floor)+h*h*k*.25;}
function deckGeometry1242(plan,d,lane=0){let p=sampleWater1234(plan,d,lane);p.y=deckHeight1242(plan,p,d);return p;}
function mergeHeight1307(plan,x,z){let pts=plan.roadPoints,best=Infinity,y=0;for(let i=Math.max(0,plan.end-5);i<Math.min(pts.length-1,plan.end+3);i++){let a=pts[i],b=pts[i+1],dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz;if(L<.00001)continue;let f=fcl1214(((x-a.x)*dx+(z-a.z)*dz)/L),xx=x-a.x-dx*f,zz=z-a.z-dz*f,dist=xx*xx+zz*zz;if(dist<best){best=dist;let lat=(-dz*xx+dx*zz)/Math.sqrt(L),w=(a.w||15)*(1-f)+(b.w||15)*f;y=a.y+(b.y-a.y)*f+((a.b||0)*(1-f)+(b.b||0)*f)*Math.max(-w,Math.min(w,lat));}}return y;}
function deckSurface1241(plan,d,lane=0){if(plan.smoothWater1307&&d>=plan.land-55){let p=sampleWater1234(plan,d,lane);if(d>=plan.land){p.y=mergeHeight1307(plan,p.x,p.z);}else{let c=sampleWater1234(plan,d),f=fs1214((d-plan.land+55)/55);p.y+=(mergeHeight1307(plan,p.x,p.z)-mergeHeight1307(plan,c.x,c.z))*f;}return p;}if(plan.flightClimb&&d>=plan.land){let p=sampleWater1234(plan,d,lane),q=roadEdge1237(plan.roadPoints,p.x,p.z);p.y=q.y;return p;}if(d>plan.launch&&d<plan.land)return sampleWater1234(plan,d,lane);let p=deckGeometry1242(plan,d,lane);if(d>=plan.land&&!plan.smoothReturn1308)p.y=landingRide1242(plan,p.y);return p;}
function sampleWater1234(plan,d,lane=0){let s=plan.samples;d=Math.max(0,Math.min(plan.length,d));let lo=0,hi=s.length-1;while(hi-lo>1){let k=(lo+hi)>>1;if(s[k].d<d)lo=k;else hi=k;}let a=s[lo],b=s[hi],f=(d-a.d)/Math.max(.00001,b.d-a.d),tx=a.tx+(b.tx-a.tx)*f,tz=a.tz+(b.tz-a.tz)*f,L=Math.hypot(tx,tz)||1;tx/=L;tz/=L;return {x:a.x+(b.x-a.x)*f-tz*lane,y:a.y+(b.y-a.y)*f,z:a.z+(b.z-a.z)*f+tx*lane,tx,tz,heading:Math.atan2(tx,tz),w:a.w+(b.w-a.w)*f,phase:f<.5?a.phase:b.phase};}

 // Continue directly from the lake into a wide ascending air corridor and
 // merge tangentially with the upper road. The original marina stays intact.
 function mountainFlight1247(T,base,pts,ground){
  if(!base||pts.length<430)return base;
  let touch=Math.min(pts.length-6,base.end+140),end=touch+3,c=pts[touch],a=pts[touch-1],b=pts[touch+1],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;
  let B=sampleWater1234(base,base.land),curve=new T.CatmullRomCurve3([new T.Vector3(B.x,0,B.z),new T.Vector3(B.x+B.tx*330,0,B.z+B.tz*330),new T.Vector3(pts[Math.min(touch-10,base.end+106)].x+110,0,pts[Math.min(touch-10,base.end+106)].z),new T.Vector3(c.x-dx/L*165,0,c.z-dz/L*165),new T.Vector3(c.x-dx/L*75,0,c.z-dz/L*75),new T.Vector3(c.x,0,c.z)],false,'centripetal');
  curve.arcLengthDivisions=1200;curve.updateArcLengths();
  let total=curve.getLength(),n=Math.ceil(total/3),samples=base.samples.filter(p=>p.d<=base.land).map(p=>({...p})),start=samples.at(-1),startY=Math.max(start.y,base.waterY+42),climbStart=base.land-120;
  let rampLow=base.waterY+3.4;for(let p of samples)if(p.d>=climbStart){let u=fcl1214((p.d-climbStart)/120);p.y=rampLow+(startY-rampLow)*u*u*(2-u);}
  start.y=startY;
  let d=start.d,land=0;
  for(let k=1;k<=n;k++){
   let u=k/n,p=curve.getPointAt(u),t=curve.getTangentAt(u),w=18+(132-18)*Math.pow(Math.sin(Math.PI*u),1.15);
   w=w+(Math.max(14,c.w||15)-18)*fs1214((u-.8)/.2);
   let y=startY+(c.y-startY)*fs1214(u/.85)+50*Math.pow(Math.sin(Math.PI*u),2),highest=-Infinity;
   for(let j=-4;j<=4;j++){let l=w*j/4;highest=Math.max(highest,ground(p.x-t.z*l,p.z+t.x*l).y);}
   let clearance=42*fs1214((1-u)/.12);y=Math.max(y,highest+clearance);if(k===n)y=c.y;
   let prev=samples.at(-1);d+=Math.hypot(p.x-prev.x,p.z-prev.z);samples.push({x:p.x,z:p.z,y,d,w,phase:1,u,tx:t.x,tz:t.z,heading:Math.atan2(t.x,t.z)});
  }
  land=d;
  // Smooth a conservative height envelope, including terrain discontinuities.
  let first=samples.findIndex(q=>q.d>=climbStart-100),last=samples.length-1;
  for(let k=last-1;k>=first;k--)samples[k].y=Math.max(samples[k].y,samples[k+1].y-.82*(samples[k+1].d-samples[k].d));
  for(let k=first+1;k<last;k++)samples[k].y=Math.max(samples[k].y,samples[k-1].y-.68*(samples[k].d-samples[k-1].d));
  for(let pass=0;pass<8;pass++){let ys=samples.map(q=>q.y);for(let k=first+1;k<last;k++)samples[k].y=Math.max(ys[k],(ys[k-1]+2*ys[k]+ys[k+1])/4);}
  // Final approach converges to the exact road altitude, without a last-frame drop.
  let mergeLen=155;for(let k=last-1;k>=first&&land-samples[k].d<mergeLen;k--){let q=samples[k],f=fs1214((land-q.d)/mergeLen),roadY=c.y-(land-q.d)*.24;q.y=roadY+(q.y-roadY)*f;}
  for(let k=touch+1;k<=end;k++){let p=pts[k],prev=samples.at(-1),a=pts[k-1],b=pts[k+1],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;d+=Math.hypot(p.x-prev.x,p.z-prev.z);samples.push({x:p.x,z:p.z,y:p.y,d,w:p.w||15,phase:2,tx:dx/L,tz:dz/L,heading:Math.atan2(dx,dz)});}
  for(let p of samples)if(p.d>=climbStart&&p.d<=base.land){let u=fcl1214((p.d-climbStart)/120);p.y=rampLow+(startY-rampLow)*u*u*(2-u);}let plan={...base,samples,length:d,land,end,climbStart,rampStart:climbStart,rampEnd:base.land,lakeLand:base.land,flightClimb:true,exitY:pts[end].y,roadPoints:pts,oldLakePlan:base};
  let gates=base.gates.filter(g=>g.d<climbStart-20).map(g=>({...g}));for(let [u,offset] of [[.13,0],[.29,-48],[.29,48],[.46,-65],[.46,65],[.63,-65],[.63,65],[.79,-38],[.79,38],[.91,0]]){let dd=base.land+(land-base.land)*u,p=sampleWater1234(plan,dd);gates.push({...p,d:dd,offset,alt:0});}
  plan.gates=gates.filter(g=>g.d<base.land);plan.waterOnly1300=true;plan.gravelStart1301=base.land;plan.gravelBoosts1301=[];
 // A continuous navigable mountain river follows the former aerial corridor.
 for(let p of samples){if(p.d>=climbStart&&p.d<=base.land){let u=fs1214((p.d-climbStart)/120);p.y=base.waterY+3.4+(startY-base.waterY-3.4)*u;} }
 return plan;
 }

function gravelLanes1301(plan,d,titan){
 let q=sampleWater1234(plan,d),w=q.w-6,near=titan?Math.abs(d-titan.d):Infinity;
 if(near<200){let l=Math.min(w-6,Math.max(9,titan.pass||30));return [-l,l];}
 return [-Math.min(12,w*.48),Math.min(12,w*.48)];
}
function waterSurface1303(plan,d,lane=0){let p=deckSurface1241(plan,d,lane);return p.y-3.4*fs1214((plan.land-d)/35)*(plan.smoothWater1307?fs1214((d-plan.gravelStart1301)/35):1);}
function buildMountainWater1303(T,host,plan){
 let lo=plan.gravelStart1301,hi=plan.land,steps=Math.max(1,Math.ceil((hi-lo)/3)),v=[],uv=[],ix=[];
 let cv=document.createElement('canvas');cv.width=cv.height=128;let ctx=cv.getContext('2d'),im=ctx.createImageData(128,128);
 for(let j=0;j<128;j++)for(let i=0;i<128;i++){let x=i*Math.PI/64,z=j*Math.PI/64,w=.5+.24*Math.sin(x*5+Math.sin(z*3)*1.3)+.15*Math.sin(z*9+x*3)+.09*Math.cos(x*13-z*7),f=Math.pow(Math.max(0,(w-.69)/.31),2),k=(j*128+i)*4;im.data[k]=24+35*w+145*f;im.data[k+1]=80+53*w+95*f;im.data[k+2]=99+64*w+82*f;im.data[k+3]=255;}
 ctx.putImageData(im,0,0);let tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
 let edgeV=[],edgeI=[];
 for(let i=0;i<=steps;i++){let d=lo+(hi-lo)*i/steps,p=sampleWater1234(plan,d),y=waterSurface1303(plan,d);
  for(let j=0;j<=8;j++){let l=p.w*(j/4-1),q=sampleWater1234(plan,d,l);v.push(q.x,waterSurface1303(plan,d,l),q.z);uv.push(l/32,d/42);if(i&&j){let a=(i-1)*9+j-1,b=i*9+j-1;ix.push(a,a+1,b,a+1,b+1,b);}}
  for(let side of [-1,1]){let q=sampleWater1234(plan,d,side*p.w);let yy=waterSurface1303(plan,d,side*p.w);edgeV.push(q.x,yy+.25,q.z,q.x,yy-13,q.z);}if(i)for(let k of [0,2]){let a=(i-1)*4+k,b=i*4+k;edgeI.push(a,a+1,b,a+1,b+1,b);}
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
 let normal1329=normalMap1329(T,'water');let mat=new T.MeshStandardMaterial({map:tex,normalMap:normal1329,normalScale:new T.Vector2(.38,.38),color:0xffffff,roughness:.23,metalness:0,envMap:pbrSky1329(T),envMapIntensity:.42,side:T.DoubleSide});let m=new T.Mesh(geo,mat);m.name='Low flowing mountain river racing surface';m.onBeforeRender=()=>{tex.offset.y=(performance.now()*.00033)%1;normal1329.offset.y=tex.offset.y;};host.add(m);
 let eg=new T.BufferGeometry();eg.setAttribute('position',new T.Float32BufferAttribute(edgeV,3));eg.setIndex(edgeI);eg.computeVertexNormals();let edge=new T.Mesh(eg,new T.MeshLambertMaterial({color:0x494542,side:T.DoubleSide}));edge.name='Rocky river bed sides';host.add(edge);
}
function buildGravel1301(T,host,plan){
 if(plan.mountainWater1303){buildMountainWater1303(T,host,plan);return;}
 const lo=plan.gravelStart1301,hi=plan.land;
 let cv=document.createElement('canvas');cv.width=cv.height=128;let ctx=cv.getContext('2d');ctx.fillStyle='#41403e';ctx.fillRect(0,0,128,128);
 let seed=1301;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 for(let i=0;i<4700;i++){let c=48+Math.floor(rnd()*48);ctx.fillStyle='rgb('+c+','+(c-2)+','+(c-5)+')';ctx.fillRect(rnd()*128,rnd()*128,1+rnd()*2,1+rnd()*1.5);}
 let tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
 let v=[],uv=[],ix=[],rv=[],ri=[],steps=Math.max(1,Math.ceil((hi-lo)/3));
 for(let i=0;i<=steps;i++){let d=lo+(hi-lo)*i/steps,p=sampleWater1234(plan,d);for(let l of [-p.w,0,p.w]){let q=sampleWater1234(plan,d,l);v.push(q.x,q.y+.035,q.z);uv.push(l/12,d/12);}for(let side of [-1,1]){let q=sampleWater1234(plan,d,side*p.w);rv.push(q.x,q.y,q.z,q.x,q.y-18,q.z);}if(i){let a=(i-1)*3,b=i*3;for(let j=0;j<2;j++)ix.push(a+j,a+j+1,b+j,a+j+1,b+j+1,b+j);for(let k of [0,2]){let x=(i-1)*4+k,y=i*4+k;ri.push(x,x+1,y,x+1,y+1,y);}}}
 function mesh(v,ix,mat,name,uv){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();let m=new T.Mesh(g,mat);m.name=name;host.add(m);}
 mesh(v,ix,new T.MeshLambertMaterial({map:tex,color:0x999590,side:T.DoubleSide}),'Dark compact gravel raceway',uv);
 mesh(rv,ri,new T.MeshLambertMaterial({color:0x363434,side:T.DoubleSide}),'Gravel retaining rock edges');
}
function gravelRocksBuild1302(T,host,plan){
 if(!plan?.gravelRocks1302?.length)return;
 let geo=new T.IcosahedronGeometry(1,1);
 for(let [i,p] of plan.gravelRocks1302.entries()){let m=new T.Mesh(geo,new T.MeshLambertMaterial({color:[0x57524d,0x6a625c,0x464448][i%3],flatShading:true}));m.position.set(p.x,p.y+p.r*.45,p.z);m.scale.set(p.r,p.r*.95,p.r*.86);m.rotation.set(.16+i*.3,i*1.9,.25-i*.13);m.name='Solid river boulder '+(i+1);host.add(m);}
}
function gravelBoostBuild1301(T,host,plan,titan){
 if(!plan||!Number.isFinite(plan.gravelStart1301))return;
 let v=[],ix=[],lo=plan.gravelStart1301,hi=plan.land;plan.gravelBoosts1301=[];
 for(let d=lo+23;d<hi-25;d+=48){for(let lane of gravelLanes1301(plan,d,titan)){if(plan.gravelRocks1302?.some(r=>Math.abs(r.d-d-10)<r.r+18&&Math.abs(r.lane-lane)<r.r+7))continue;let w=4.5,len=7;plan.gravelBoosts1301.push({d,lane,w});for(let j=0;j<3;j++){let k=v.length/3;for(let [a,b] of [[0,-1],[.55,0],[0,1],[.35,1],[1,0],[.35,-1]]){let q=sampleWater1234(plan,d+j*8+a*len,lane+b*w);v.push(q.x,(plan.mountainWater1303?waterSurface1303(plan,d+j*8+a*len):q.y)+.16,q.z);}ix.push(k,k+1,k+5,k+1,k+4,k+5,k+1,k+2,k+3,k+1,k+3,k+4);}}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);let m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));m.name='Functional gravel boost arrow rows';host.add(m);
}
function gateModel1234(T,host,x,y,z,nx,nz,index=0,alt=0){
 let g=new T.Group();g.name='NC2 boost portal';g.position.set(x,y,z);g.rotation.y=Math.atan2(nx,nz);
 let ringGeo=new T.TorusGeometry(13,.85,6,6),outerGeo=new T.TorusGeometry(13,1.35,6,6),core=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:0xffffff,fog:false})),halo=new T.Mesh(outerGeo,new T.MeshBasicMaterial({color:0x00dfff,transparent:true,opacity:.65,depthWrite:false,fog:false})),pulse=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:0x00dfff,transparent:true,opacity:0,depthWrite:false,fog:false}));pulse.visible=false;let lines855=[];
 for(let j=0;j<5;j++){let v=[];for(let k=0;k<6;k++){let a=k*Math.PI/3;v.push(new T.Vector3(13*Math.cos(a),13*Math.sin(a),0));}let l=new T.LineLoop(new T.BufferGeometry().setFromPoints(v),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,fog:false}));l.visible=false;g.add(l);lines855.push(l);}g.add(core,halo,pulse);host.add(g);return {x,y,z,nx,nz,index,alt,core,halo,pulse,lines855,flash:0,tint:new T.Color(0x00dfff)};
}

 // Marina sits INSIDE the U-shaped water detour, never in the driving corridor.
 function harborLayout1243(plan,shore){
  if(!plan)return {docks:[],boats:[],quay:[]};
  const A=sampleWater1234(plan,plan.launch),B=sampleWater1234(plan,plan.land),left=Math.min(A.x,B.x),right=Math.max(A.x,B.x),deep=Math.max(...plan.samples.filter(p=>p.phase===1).map(p=>p.z)),docks=[],boats=[],quay=[];
  function clear(x,z,pad=0){return plan.samples.every(p=>Math.hypot(x-p.x,z-p.z)>p.w+pad+5);}
  function safe(x,z,rx,rz){for(let dx of [-rx,0,rx])for(let dz of [-rz,0,rz])if(!clear(x+dx,z+dz,2))return false;return true;}
  for(let f of [.12,.26,.40,.54,.68,.82,.92]){
   let x=left+(right-left)*f,s=shore(x);if(s===null||!Number.isFinite(s))continue;
   let start=s+6,end=start;for(let z=start;z<Math.min(start+120,deep-15);z+=2){if(!safe(x,z,5,1))break;end=z;}
   if(end-start>=34)docks.push({x,start,end,w:7.6});
  }
  for(let j=0;j<docks.length;j++){
   let p=docks[j];for(let side of [-1,1]){
    let types=[['motor','sail'],['fishing','motor'],['sail','fishing'],['motor','ferry']],type=types[j%4][side>0?1:0],size={motor:[5.6,15],sail:[6.5,19],fishing:[8,23],ferry:[10,29]}[type],x=p.x+side*(p.w/2+size[0]/2+2.8),z=p.start+(p.end-p.start)*(side>0?.70:.39);
    if(z-size[1]/2<shore(x)+4)z=shore(x)+size[1]/2+5;
    if(safe(x,z,size[0]/2,size[1]/2)&&z+size[1]/2<=p.end+8&&docks.every(q=>q===p||Math.abs(q.x-x)>q.w/2+size[0]/2+3))boats.push({x,z,w:size[0],l:size[1],type,j,side});
    if(type==='motor'&&p.end-p.start>77){let zz=z+(side<0?30:-30);if(zz-size[1]/2>shore(x)+5&&zz+size[1]/2<p.end&&safe(x,zz,size[0]/2,size[1]/2))boats.push({x,z:zz,w:5.6,l:15,type,j,side:-side});}
   }
  }
  if(docks.length>1){let l=docks[0].x-7,r=docks.at(-1).x+7;for(let x=l;x<r;x+=5){let nx=Math.min(r,x+5),s=shore(x),t=shore(nx);if(Number.isFinite(s)&&Number.isFinite(t)&&safe((x+nx)/2,(s+t)/2+6,3,7))quay.push({x,z:s+6,nx,nz:t+6});}}
  // Follow the racing contour with a spaced fleet, leaving the full driving corridor clear.
  for(let d=plan.launch+65;d<plan.land-125;d+=48){let p=sampleWater1234(plan,d);for(let side of [-1,1]){let w=10,l=24,x=p.x-p.tz*side*(p.w+22),z=p.z+p.tx*side*(p.w+22);if(z-l/2<shore(x)+6||!clear(x,z,17)||boats.some(b=>Math.hypot(b.x-x,b.z-z)<30)||docks.some(b=>Math.abs(b.x-x)<18&&z>b.start-15&&z<b.end+15))continue;boats.push({x,z,w,l,type:Math.floor(d/48)%3===0?'ferry':'fishing',side,heading:p.heading});}}
  // Populate both sides of the course with moored and offshore vessels.
  let types=['ferry','fishing','sail','motor','ferry','motor'],seed=1277,rr=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let k=0;k<260&&boats.length<32;k++){let x=left-85+rr()*(right-left+170),z=Math.min(A.z,B.z)-10+rr()*(deep-Math.min(A.z,B.z)+90),type=types[k%types.length],large=k%4===0,w=large?18:type==='ferry'?12:7,l=large?48:type==='ferry'?32:18,s=shore(x);if(!Number.isFinite(s)||z-l/2<s+8||!safe(x,z,w/2+5,l/2+5)||docks.some(p=>Math.abs(p.x-x)<w/2+p.w/2+5&&z+l/2>p.start&&z-l/2<p.end)||boats.some(p=>Math.abs(p.x-x)<(p.w+w)/2+5&&Math.abs(p.z-z)<(p.l+l)/2+6))continue;boats.push({x,z,w,l,type,side:k%2?1:-1});}
  return {docks,boats,quay};
 }


// v1351: shared physical meadow wall and lightweight team-lit floating course markers.

// v1360: functional uphill meadow shortcut and downhill roadside chevrons.
function meadowBoost1360(T,host,field){
 let v=field.valley,grid=host.userData.fujiOpenTerrain1218;if(!v?.grass1313||!grid)return;
 let verts=[],idx=[],pads=[],L=v.z0-v.z1;
 for(let u=.125;u<=.295;u+=.026){
  let z=v.z0-L*u,b=valleyBounds1310(v,0,z),x=b.center-193;
  for(let lane of [-5,5]){
   let xx=x+lane,q=fieldInfo1219(field,xx,z);if(!q?.green||q.mountain> -8||q.road.d<q.width+7)continue;
   let valid=true;for(let dz of [-9,9])for(let dx of [-3.5,3.5]){let p=fieldInfo1219(field,xx+dx,z+dz);if(!p?.green||p.mountain> -3)valid=false;}if(!valid)continue;
   pads.push({x:xx,z,w:4.7,l:11});
   for(let j=0;j<3;j++){let k=verts.length/3,zz=z+7-j*7;for(let [a,b] of [[0,-1],[.55,0],[0,1],[.35,1],[1,0],[.35,-1]]){let X=xx+b*3.4,Z=zz-a*5.2;verts.push(X,terrainSample1218(grid,X,Z)+.28,Z);}idx.push(k,k+1,k+5,k+1,k+4,k+5,k+1,k+2,k+3,k+1,k+3,k+4);}
  }
 }
 if(!pads.length)return;let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);let m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-4}));m.name='Functional meadow shortcut boost arrows';m.userData.nurbBoost950=true;host.add(m);host.userData.fujiMeadowBoost1360=pads;
}
function meadowBoostHit1360(host,c,px,pz,dt){
 let pads=host.userData.fujiMeadowBoost1360;if(!pads||c.waterRun1234||c.fujiLift1205||c.lap<0||(c.hop||0)>2.4)return;
 c.meadowBoostTimer1360=Math.max(0,(c.meadowBoostTimer1360||0)-dt);
 if(c.meadowBoostTimer1360>0||c.z>=pz-.01)return;
 let dx=c.x-px,dz=c.z-pz,L=dx*dx+dz*dz||1;
 for(let p of pads){let t=Math.max(0,Math.min(1,((p.x-px)*dx+(p.z-pz)*dz)/L));if(Math.abs(px+dx*t-p.x)>p.w||Math.abs(pz+dz*t-p.z)>p.l)continue;
  c.boost=Math.max(c.boost||0,1.8);c.v+=8;c.meadowBoostTimer1360=.65;break;
 }
}
function downhillBends1363(pts,start,end){
 let h=i=>Math.atan2(pts[i+1].x-pts[i-1].x,pts[i+1].z-pts[i-1].z),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),turns=[],run=null;
 let flush=()=>{if(run&&run.sum>=14*Math.PI/180&&run.end>run.start)turns.push(run);run=null;};
 for(let i=Math.max(2,start+3);i<=Math.min(end,pts.length-3);i++){
  if(pts[i].fujiJump1207||pts[i].editGap735||pts[i].fujiTunnel1207){flush();continue;}
  let d=wrap(h(i+1)-h(i-1)),side=Math.abs(d)>=6*Math.PI/180?Math.sign(d):0;
  if(side){if(run&&run.side===side&&i-run.end<=2){run.end=i;run.sum+=Math.abs(d)*.5;}else{flush();run={start:i,end:i,side,sum:Math.abs(d)*.5};}}
  else if(run&&i-run.end>1)flush();
 }
 flush();return turns;
}
function descentSigns1360(T,host,pts,waterPlan){
 let grid=host.userData.fujiOpenTerrain1218;if(!grid||pts.length<320)return;
 let group=new T.Group();group.name='Continuous chevron boards on every downhill curve';host.add(group);
 let dark=new T.MeshLambertMaterial({color:0x202a2d,side:T.DoubleSide}),metal=new T.MeshLambertMaterial({color:0x777e81}),white=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});
 let post=new T.BoxGeometry(.24,1,.24),posts=[];
 function mesh(v,ix,mat){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();let m=new T.Mesh(g,mat);group.add(m);return m;}
 // Detect the bends from signed local curvature, ending before the pier. Never wrap the total turn angle.
 let start=Math.round((pts[0].finish782??27)*pts.length/600),end=Math.min(pts.length-3,(waterPlan?.start??pts[0].fujiEnd1200??339)-1);
 for(let {start:lo,end:hi,side} of downhillBends1363(pts,start,end)){
  let rows=[],dist=0;
  for(let i=lo;i<=hi;i++){
   let p=pts[i],a=pts[i-1],b=pts[i+1],tx=b.x-a.x,tz=b.z-a.z,L=Math.hypot(tx,tz)||1;tx/=L;tz/=L;
   let offset=(p.w||14)+3.6,x=p.x-tz*side*offset,z=p.z+tx*side*offset;
   let ground=terrainSample1218(grid,x,z),roadY=p.y+(p.b||0)*side*(p.w||14);
   let y=Math.max(roadY+3.1,ground+3.1);
   if(rows.length)dist+=Math.hypot(x-rows.at(-1).x,z-rows.at(-1).z);
   rows.push({x,y,z,ground,d:dist});
  }
  let at=d=>{d=Math.max(0,Math.min(dist,d));let i=0;while(i<rows.length-2&&rows[i+1].d<d)i++;let a=rows[i],b=rows[i+1],f=(d-a.d)/Math.max(.001,b.d-a.d),dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;return {x:a.x+dx*f,z:a.z+dz*f,y:a.y+(b.y-a.y)*f,ground:a.ground+(b.ground-a.ground)*f,tx:dx/L,tz:dz/L};};
  // Trim both ends; keep the connected board and supports within the central bend.
  let trim=Math.min(24,dist*.15),loD=trim,hiD=dist-trim,span=hiD-loD;
  let central=[at(loD),...rows.filter(p=>p.d>loD&&p.d<hiD),at(hiD)];
  let v=[],ix=[];for(let i=0;i<central.length;i++){let p=central[i];v.push(p.x,p.y-2,p.z,p.x,p.y+2,p.z);if(i){let k=i*2;ix.push(k-2,k-1,k,k-1,k+1,k);}}
  mesh(v,ix,dark).name='Seamless curved dark sign strip';
  let av=[],ai=[],spacing=4.8;
  for(let d=loD+2.5;d<hiD-2.5;d+=spacing){let k=av.length/3;
   for(let [x,y] of [[-1.6,-1.35],[.25,0],[-1.6,1.35],[-.50,1.35],[1.35,0],[-.50,-1.35]]){
    let p=at(d+x);av.push(p.x+p.tz*side*.17,p.y+y,p.z-p.tx*side*.17);
   }
   ai.push(k,k+1,k+5,k+1,k+4,k+5,k+1,k+2,k+3,k+1,k+3,k+4);
  }
  if(ai.length)mesh(av,ai,white).name='Connected forward directional chevrons';
  for(let d of [loD,...Array.from({length:Math.floor(span/14)},(_,i)=>loD+(i+1)*14).filter(d=>d<hiD-4),hiD]){
   let p=at(d),height=Math.max(1,p.y-1.7-p.ground);posts.push([p.x,p.y-1.7-height/2,p.z,height]);
  }
 }
 if(posts.length){let mesh=new T.InstancedMesh(post,metal,posts.length),o=new T.Object3D();posts.forEach(([x,y,z,h],i)=>{o.position.set(x,y,z);o.scale.set(1,h,1);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);});mesh.instanceMatrix.needsUpdate=true;mesh.name='Shared roadside sign support posts';group.add(mesh);}
}

function meadowStone1351(T,host,field,pts){
 let v=field.valley,grid=host.userData.fujiOpenTerrain1218;if(!v?.grass1313||!grid)return;
 let z=v.z0-(v.z0-v.z1)*.47,b=valleyBounds1310(v,0,z),roadX=null;
 for(let i=v.start;i<v.end;i++){let a=pts[i],c=pts[i+1];if((a.z-z)*(c.z-z)<=0&&Math.abs(c.z-a.z)>.001){roadX=a.x+(c.x-a.x)*(z-a.z)/(c.z-a.z);break;}}
 if(roadX===null)return;
 let x=roadX,limit=b.center+b.half-3;
 while(x<limit){let q=fieldInfo1219(field,x,z);if(q&&q.road.d>q.width+4)break;x+=1;}
 let start=x,end=start;
 for(;end<limit;end+=1){let q=fieldInfo1219(field,end,z);if(!q||q.mountain>1||q.road.d<q.width+2||q.signed>0)break;}
 end-=Math.min(32,(end-start)*.20); // leave a drivable passage before the mountain
 if(end-start<15)return;
 let h=3.6,half=1.65,n=Math.ceil((end-start)/3.2),step=(end-start)/n,dummy=new T.Object3D(),geo=new T.DodecahedronGeometry(1,0),mat=new T.MeshLambertMaterial({color:0xffffff}),stones=new T.InstancedMesh(geo,mat,n*3),color=new T.Color(),seed=1351;
 let random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 let k=0;
 for(let i=0;i<n;i++){let xx=start+(i+.5)*step,yy=terrainSample1218(grid,xx,z);for(let row=0;row<3;row++){dummy.position.set(xx+(random()-.5)*.24,yy+.56+row*1.12,z+(random()-.5)*.28);dummy.rotation.set((random()-.5)*.16,random()*.55,(random()-.5)*.15);dummy.scale.set(step*.70,.82,half*(row===2?.79:1));dummy.updateMatrix();stones.setMatrixAt(k,dummy.matrix);color.setHex([0x777873,0x93918a,0x696d69,0x85837d][Math.floor(random()*4)]);stones.setColorAt(k++,color);}}
 stones.instanceMatrix.needsUpdate=true;stones.instanceColor.needsUpdate=true;stones.castShadow=true;stones.receiveShadow=true;stones.name='Jumpable dry stone meadow wall';host.add(stones);
 host.userData.fujiMeadowStone1351={start,end,z,half,h,grid};
}
function meadowStoneHit1351(host,c,px,pz){
 let w=host.userData.fujiMeadowStone1351;if(!w||c.waterRun1234||c.fujiLift1205||c.lap<0)return false;
 let dx=c.x-px,dz=c.z-pz,r=2.15,x0=w.start-r,x1=w.end+r,z0=w.z-w.half-r,z1=w.z+w.half+r;
 if(Math.max(px,c.x)<x0||Math.min(px,c.x)>x1||Math.max(pz,c.z)<z0||Math.min(pz,c.z)>z1){c.meadowStoneTouch1355=false;return false;}
 let lo=0,hi=1,nx=0,nz=0,inside=px>x0&&px<x1&&pz>z0&&pz<z1;
 for(let [p,d,a,b,axis] of [[px,dx,x0,x1,0],[pz,dz,z0,z1,1]]){if(Math.abs(d)<1e-7){if(p<a||p>b)return false;}else{let t=(a-p)/d,u=(b-p)/d,entry=Math.min(t,u);if(entry>=lo){lo=entry;nx=axis?0:-Math.sign(d);nz=axis?-Math.sign(d):0;}hi=Math.min(hi,Math.max(t,u));if(lo>hi)return false;}}
 let x=px+dx*lo,ground=terrainSample1218(w.grid,Math.max(w.start,Math.min(w.end,x)),w.z);
 if(!Number.isFinite(ground)||c.y+(c.hop||0)>ground+w.h+.35||c.y<ground-12){c.meadowStoneTouch1355=false;return false;}
 if(inside||(!nx&&!nz)){let a=[Math.abs(px-x0),Math.abs(px-x1),Math.abs(pz-z0),Math.abs(pz-z1)],i=a.indexOf(Math.min(...a));nx=i===0?-1:i===1?1:0;nz=i===2?-1:i===3?1:0;}
 // Remove only the component into the wall, keep tangential movement and allow escape in either direction.
 if(nx){c.x=nx<0?x0-.45:x1+.45;c.z=pz+dz;}else{c.z=nz<0?z0-.45:z1+.45;c.x=px+dx;}
 let fx=Math.sin(c.h),fz=Math.cos(c.h),inward=fx*nx+fz*nz;
 if(inward<-.08){let tx=fx-nx*inward,tz=fz-nz*inward;if(Math.hypot(tx,tz)<.20){if(nz){tx=c.x<(w.start+w.end)*.5?-1:1;tz=0;}else{tx=0;tz=c.z<w.z?-1:1;}}let h=Math.atan2(tx+nx*.24,tz+nz*.24);c.h=h;c.drift=0;c.charge=0;c.exitDrift=0;}
 if(!c.meadowStoneTouch1355){c.v=Math.max(Math.min(c.v,12),c.v*.58);c.boost=0;c.slipBoost=0;}c.meadowStoneTouch1355=true;
 return true;
}
function buildBuoys1351(T,host,group,plan){
 let end=Math.min(plan.land-10,plan.rampStart??plan.land),start=plan.launch+8;if(end<=start)return;
 let rows=[],links=[],count=Math.max(1,Math.ceil((end-start)/5.7));
 for(let side of [-1,1]){let prev=-1;for(let i=0;i<=count;i++){let d=start+(end-start)*i/count,p=sampleWater1234(plan,d),lane=side*(p.w-.65),q=sampleWater1234(plan,d,lane),river=plan.mountainWater1303&&d>=plan.gravelStart1301,y=river?waterSurface1303(plan,d,lane):plan.waterY;let slope=river?(waterSurface1303(plan,Math.min(plan.land,d+1),lane)-waterSurface1303(plan,Math.max(plan.launch,d-1),lane))*.5:0;let lateral=river?(waterSurface1303(plan,d,lane+1)-waterSurface1303(plan,d,lane-1))*.5:0;let row={x:q.x,y,z:q.z,tx:q.tx,tz:q.tz,slope,lateral,side,phase:d*.19};let j=rows.push(row)-1;if(prev>=0)links.push([prev,j]);prev=j;}}
 let body=new T.InstancedMesh(new T.SphereGeometry(1,10,7),new T.MeshStandardMaterial({color:0xe37c49,roughness:.48,metalness:.08}),rows.length),bandMat=new T.MeshBasicMaterial({color:0x16f5e5}),band=new T.InstancedMesh(new T.TorusGeometry(1,.13,5,12),bandMat,rows.length);
 let rope=new T.InstancedMesh(new T.CylinderGeometry(.065,.065,1,5),new T.MeshLambertMaterial({color:0x786952}),links.length);
 let cv=document.createElement('canvas');cv.width=cv.height=64;let ctx=cv.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,.70)');g.addColorStop(.35,'rgba(255,255,255,.26)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
 let glowMat=new T.MeshBasicMaterial({color:0x16f5e5,map:new T.CanvasTexture(cv),transparent:true,opacity:.58,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 let glow=new T.InstancedMesh(new T.PlaneGeometry(1,1),glowMat,rows.length);glow.renderOrder=8;let dummy=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3(),normal=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),plane=new T.Vector3(0,0,1);
 for(let [m,name] of [[body,'Orange floating race buoys'],[band,'Team luminous buoy rings'],[rope,'Connected buoy ropes'],[glow,'Buoy colored water reflection halos']]){m.name=name;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(m);}
 let state=host.userData.fujiBuoys1351={rows,links,body,band,rope,glow,bandMat,glowMat,time:0,elapsed:0,dummy,up,dir,normal,a,b,plane};tickBuoys1351(host,[],0,true);
}
function tickBuoys1351(host,cars,dt,force=false){
 let s=host.userData.fujiBuoys1351;if(!s)return;let leader=null;for(let c of cars||[])if(!leader||(c.prog??-Infinity)>(leader.prog??-Infinity))leader=c;
 let col=leader?.teamColor??0x16f5e5;s.bandMat.color.setHex(col);s.glowMat.color.setHex(col);s.time+=Math.min(.1,Math.max(0,dt||0));s.elapsed+=dt||0;if(!force&&s.elapsed<1/18)return;s.elapsed=0;
 let {rows,links,dummy,up,dir,normal,a,b,plane}=s,t=s.time;
 for(let i=0;i<rows.length;i++){let q=rows[i],bob=.13*Math.sin(t*2.15+q.phase);q.by=q.y+.40+bob;
 dummy.position.set(q.x,q.by,q.z);dummy.rotation.set(.05*Math.sin(t+q.phase),0,.05*Math.cos(t+q.phase));dummy.scale.set(1.16,1.08,1.16);dummy.updateMatrix();s.body.setMatrixAt(i,dummy.matrix);
 dummy.position.y=q.by+.36;dummy.rotation.set(-Math.PI/2,0,.03*Math.sin(t+q.phase));dummy.scale.set(1.08,1.08,1);dummy.updateMatrix();s.band.setMatrixAt(i,dummy.matrix);
 let inset=.75;dummy.position.set(q.x+q.tz*q.side*inset,q.y+.12-q.lateral*q.side*inset,q.z-q.tx*q.side*inset);normal.set(-q.tx*q.slope+q.tz*q.lateral,1,-q.tz*q.slope-q.tx*q.lateral).normalize();dummy.quaternion.setFromUnitVectors(plane,normal);dummy.scale.set(5.1+.35*Math.sin(t*2+q.phase),5.1,1);dummy.updateMatrix();s.glow.setMatrixAt(i,dummy.matrix);
 }
 for(let i=0;i<links.length;i++){let p=rows[links[i][0]],q=rows[links[i][1]];a.set(p.x,p.by-.12,p.z);b.set(q.x,q.by-.12,q.z);dir.subVectors(b,a);let len=dir.length();dummy.position.copy(a).addScaledVector(dir,.5);dummy.quaternion.setFromUnitVectors(up,dir.normalize());dummy.scale.set(1,len,1);dummy.updateMatrix();s.rope.setMatrixAt(i,dummy.matrix);}
 for(let m of [s.body,s.band,s.rope,s.glow])m.instanceMatrix.needsUpdate=true;
}

function buildWater1234(T,host,pts,plan){
 if(!plan)return;let activePlan=plan;if(plan.flightClimb)plan=plan.oldLakePlan;let group=new T.Group();group.name='Fuji accident and water detour';host.add(group);let batches=new Map(),dummy=new T.Object3D(),box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.57,1,9);
 function part(color,geo,x,y,z,w,h,d,yaw=0,roll=0,lit=false){let key=color+':'+geo.uuid+':'+lit;if(!batches.has(key))batches.set(key,{geo,mat:lit?new T.MeshBasicMaterial({color}):new T.MeshLambertMaterial({color}),rows:[]});dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,roll);dummy.scale.set(w,h,d);dummy.updateMatrix();batches.get(key).rows.push(dummy.matrix.clone());}
 let plankColors=[0x8e6348,0xa77b54,0x77533c],wood=0x5c4235,waterY=plan.waterY;
 // The wood is clipped to the asphalt boundary; no deck, planks or piles sit on the road.
 for(let [lo,hi] of (activePlan.flightClimb?[[0,plan.launch]]:[[0,plan.launch],[plan.land,plan.length]])){
  let v=[],ix=[],colors=[],last=-100;
  function vertex(d,l){let p=deckGeometry1242(plan,d,l),q=roadEdge1237(pts,p.x,p.z);return{x:p.x,y:p.y+.075,z:p.z,s:q.signed-.12};}
  function clip(poly){let result=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length];if(a.s>=0)result.push(a);if((a.s>=0)!==(b.s>=0)){let t=a.s/(a.s-b.s);result.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,s:0});}}return result;}
  for(let d=lo;d<hi-.001;d=Math.min(hi,d+2.2)){let next=Math.min(hi,d+2.2),p=sampleWater1234(plan,d),q=sampleWater1234(plan,next),col=new T.Color(plankColors[Math.floor((d-lo)/2.2)%3]);
   for(let j=0;j<20;j++){let f=j/20*2-1,g=(j+1)/20*2-1,poly=clip([vertex(d,p.w*f),vertex(d,p.w*g),vertex(next,q.w*g),vertex(next,q.w*f)]);if(poly.length<3)continue;
    let k=v.length/3;for(let a of poly){v.push(a.x,a.y,a.z);colors.push(col.r,col.g,col.b);}for(let n=1;n<poly.length-1;n++)ix.push(k,k+n,k+n+1);
   }
   if(d-last>8){last=d;for(let side of [-1,1]){let q=deckGeometry1242(plan,d,side*(p.w-1.2));if(roadEdge1237(pts,q.x,q.z).signed<3)continue;let h=Math.max(4,q.y-waterY+4);part(wood,cyl,q.x,q.y-h/2,q.z,1.2,h,1.2);part(wood,box,q.x,q.y+1,q.z,.65,2.6,.65);part(0xffcc88,box,q.x,q.y+2.5,q.z,.65,.6,.65,0,0,true);}}
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix);geo.computeVertexNormals();let deck=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));deck.name='Driveable wide wooden pier';group.add(deck);
 }
 buildBuoys1351(T,host,group,activePlan);
 // Low stone guide walls along the final water ramp.
 for(let d=(activePlan.rampStart??plan.land)-22;d<(activePlan.rampEnd??plan.land)-5;d+=5){let p=sampleWater1234(activePlan,d);for(let side of [-1,1]){let q=sampleWater1234(activePlan,d,side*(p.w+2));part(0x655b54,box,q.x,q.y+1.4,q.z,3,3.8,5.3,p.heading);part(0xf4d9b4,box,q.x,q.y+3.4,q.z,3.2,.35,5.3,p.heading);}}
 // The overturned lorry blocks the old asphalt between the two docks.
 let p=plan.closure1257||pts[plan.crash],a=pts[plan.crash-1],b=pts[plan.crash+1],yaw=(plan.closure1257?Math.atan2(p.tx,p.tz):Math.atan2(b.x-a.x,b.z-a.z))+Math.PI/2,truck=new T.Group();truck.name='Overturned delivery truck';truck.position.set(p.x,p.y+4.4,p.z);truck.rotation.set(0,yaw,Math.PI/2,'YXZ');group.add(truck);
 function tbox(color,x,y,z,w,h,d){let m=new T.Mesh(box,new T.MeshLambertMaterial({color}));m.position.set(x,y,z);m.scale.set(w,h,d);truck.add(m);}
 let len=Math.max(43,2*(p.w||14)+13);tbox(0xd8d9d4,0,0,-len*.12,8.5,8,len*.76);tbox(0xd44b30,0,-.7,len*.39,8.5,6.8,len*.25);tbox(0x263e50,0,.7,len*.50,5.35,2.1,.35);tbox(0x373a3f,0,-3.15,-len*.05,5.6,.7,len*.96);for(let z of [-len*.37,-len*.22,len*.31])for(let x of [-3.1,3.1]){let m=new T.Mesh(new T.CylinderGeometry(1.65,1.65,1.1,12),new T.MeshLambertMaterial({color:0x252326}));m.rotation.z=Math.PI/2;m.position.set(x,-3.1,z);truck.add(m);}
 let tangent=yaw-Math.PI/2;for(let side of [-1,1])for(let k=-2;k<=2;k++){let x=p.x+Math.sin(tangent)*side*10+Math.cos(tangent)*k*4,z=p.z+Math.cos(tangent)*side*10-Math.sin(tangent)*k*4;part(0xff822c,box,x,p.y+.55,z,.9,1.1,.9,tangent);part(0xffdc95,box,x,p.y+1.25,z,.55,.3,.55,0,0,true);}
 // Visible illuminated timber edges and a bright portal-like launch lip, no direction signs.
 for(let d=0;d<plan.launch;d+=4){let p=sampleWater1234(plan,d);for(let side of [-1,1]){let q=deckGeometry1242(plan,d,side*(p.w-1.6));if(roadEdge1237(pts,q.x,q.z).signed<2)continue;part(0x71442b,box,q.x,p.y+.36,q.z,.65,.65,4.2,p.heading);part(0xffdca0,box,q.x,p.y+.75,q.z,.48,.12,3.8,p.heading,0,true);}}
 let lip=sampleWater1234(plan,plan.launch-2);for(let l=-lip.w+1;l<lip.w;l+=2) {let q=deckGeometry1242(plan,plan.launch-2,l);part(0xffd69a,box,q.x,q.y+.12,q.z,1.9,.13,1.1,q.heading,0,true);}
 let barricade=plan.closure1257?.barrier||pts[Math.min(pts.length-2,plan.crash+1)],bt=pts[Math.min(pts.length-1,plan.crash+2)],ba=plan.closure1257?Math.atan2(barricade.tx,barricade.tz):Math.atan2(bt.x-barricade.x,bt.z-barricade.z),bw=barricade.w||14;
 for(let l=-bw+1;l<bw;l+=3.8){let x=barricade.x+Math.cos(ba)*l,z=barricade.z-Math.sin(ba)*l;part(0x323236,box,x,barricade.y+.45,z,3.8,.9,1.7,ba);part(Math.round((l+bw)/3.8)%2?0xff542b:0xffe6c6,box,x,barricade.y+1.6,z,3.8,1.4,.65,ba);part(0xff9f22,box,x,barricade.y+2.55,z,.55,.5,.55,0,0,true);}
 if(!activePlan.flightClimb||activePlan.waterOnly1300){waterBoats1312(T,group,activePlan,part,box,cyl);resetBoats1318(activePlan);if(!activePlan.flightClimb)returnBoost1314(T,group,activePlan);}
 for(let [key,g] of batches){let m=new T.InstancedMesh(g.geo,g.mat,g.rows.length);g.rows.forEach((v,i)=>m.setMatrixAt(i,v));m.instanceMatrix.needsUpdate=true;group.add(m);}
 if(activePlan.flightClimb){
 let v=[],ix=[],colors=[],lo=activePlan.rampStart,hi=activePlan.rampEnd;
 for(let d=lo;d<hi-.001;d=Math.min(hi,d+2.2)){let next=Math.min(hi,d+2.2),col=new T.Color(plankColors[Math.floor((d-lo)/2.2)%3]),k=v.length/3;
 for(let [dd,side] of [[d,-1],[d,1],[next,1],[next,-1]]){let p=sampleWater1234(activePlan,dd),q=sampleWater1234(activePlan,dd,side*p.w);v.push(q.x,q.y+.075,q.z);colors.push(col.r,col.g,col.b);}
 ix.push(k,k+1,k+2,k,k+2,k+3);
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix);geo.computeVertexNormals();let deck=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));deck.name='Extended wooden takeoff ramp';group.add(deck);
 for(let d=lo+8;d<hi;d+=12){let p=sampleWater1234(activePlan,d);for(let side of [-1,1]){let q=sampleWater1234(activePlan,d,side*(p.w-1));let height=Math.max(2,q.y-waterY+4),post=new T.Mesh(cyl,new T.MeshLambertMaterial({color:wood}));post.position.set(q.x,q.y-height/2,q.z);post.scale.set(1.5,height,1.5);group.add(post);}}
 }
 if(activePlan.flightClimb){let vv=[],ii=[];function arrow(d,l,w,len){let k=vv.length/3;for(let [a,b] of [[0,-1],[.55,0],[0,1],[.35,1],[1,0],[.35,-1]]){let q=sampleWater1234(activePlan,d+a*len,l+b*w);vv.push(q.x,q.y+.24,q.z);}ii.push(k,k+1,k+5,k+1,k+4,k+5,k+1,k+2,k+3,k+1,k+3,k+4);}
 activePlan.rampBoosts=[];for(let d=activePlan.rampStart+12;d<activePlan.rampEnd-12;d+=18){activePlan.rampBoosts.push(d);for(let l of [-7,7])arrow(d,l,5,9);}
 for(let d=activePlan.land;d<Math.min(activePlan.length-3,activePlan.land+35);d+=8)for(let l of [-7,7])arrow(d,l,5,6);
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vv,3));g.setIndex(ii);let m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));m.name='Ramp boost and landing guidance arrows';group.add(m);}
 if(activePlan.flightClimb&&activePlan.waterOnly1300&&Number.isFinite(activePlan.lakeLand)&&!Number.isFinite(activePlan.gravelStart1301)){let vv=[],ii=[],rv=[],ri=[];let lo=activePlan.lakeLand,hi=activePlan.land;for(let d=lo,i=0;;d=Math.min(hi,d+3),i++){let p=sampleWater1234(activePlan,d);for(let side of [-1,1]){let q=sampleWater1234(activePlan,d,side*p.w);vv.push(q.x,q.y-3.4,q.z);for(let y of [-3.6,.6])rv.push(q.x,q.y+y,q.z);}if(i){let a=(i-1)*2,b=i*2;ii.push(a,a+1,b,a+1,b+1,b);for(let k of [0,2]){let x=(i-1)*4+k,y=i*4+k;ri.push(x,x+1,y,x+1,y+1,y);}}if(d>=hi)break;}for(let [verts,indices,color,name] of [[vv,ii,0x236b83,'Mountain river water surface'],[rv,ri,0x64442e,'Mountain river timber edges']]){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();let m=new T.Mesh(g,new T.MeshPhongMaterial({color,shininess:color===0x236b83?85:12,side:T.DoubleSide}));m.name=name;group.add(m);}}
 if(Number.isFinite(activePlan.gravelStart1301))buildGravel1301(T,group,activePlan);
 activePlan.portalModels=activePlan.gates.map((p,i)=>{let q=sampleWater1234(activePlan,p.d,p.offset);return gateModel1234(T,group,q.x,q.y+2+p.alt,q.z,q.tx,q.tz,i,p.alt);});host.userData.fujiWater1234=activePlan;
}

function returnBoost1314(T,group,plan){
 let v=[],ix=[];plan.returnBoost1314=[];
 let end=Math.min(plan.returnEdge1308??plan.length,plan.length)-8;
 for(let d=plan.land+10;d<end-8;d+=17){plan.returnBoost1314.push(d);let p=sampleWater1234(plan,d);
  for(let lane of [-Math.min(7,p.w*.35),Math.min(7,p.w*.35)]){
   let a=v.length/3;for(let [off,l] of [[0,-3.6],[4.4,0],[0,3.6],[1.8,3.6],[6.2,0],[1.8,-3.6]]){let q=deckSurface1241(plan,d+off,lane+l);v.push(q.x,q.y+.24,q.z);}ix.push(a,a+1,a+5,a+1,a+4,a+5,a+1,a+2,a+3,a+1,a+3,a+4);
  }
 }
 if(ix.length){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);let m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));m.name='Return ramp working boost arrows';group.add(m);}
}
function mergeBoat1322(T,model){
 let batches=[{p:[],n:[],c:[]},{p:[],n:[],c:[]}],pos=new T.Vector3(),normal=new T.Vector3(),nm=new T.Matrix3();
 for(let m of model.children.slice()){if(!m.isMesh)continue;m.updateMatrix();nm.getNormalMatrix(m.matrix);let g=m.geometry,pa=g.attributes.position,na=g.attributes.normal,index=g.index,rows=batches[m.material.isMeshBasicMaterial?1:0],col=m.material.color;
 for(let k=0;k<(index?index.count:pa.count);k++){let i=index?index.getX(k):k;pos.fromBufferAttribute(pa,i).applyMatrix4(m.matrix);normal.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();rows.p.push(pos.x,pos.y,pos.z);rows.n.push(normal.x,normal.y,normal.z);rows.c.push(col.r,col.g,col.b);}
 model.remove(m);m.material.dispose();
 }
 for(let i=0;i<2;i++){let b=batches[i];if(!b.p.length)continue;let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.computeBoundingSphere();model.add(new T.Mesh(g,i?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}))); }
}
function waterBoats1312(T,group,plan,part,box,cyl){
 let hullV=[],hullI=[],outline=[[-.49,-.50],[.49,-.50],[.50,.12],[.34,.38],[0,.58],[-.34,.38],[-.50,.12]];
 for(let [k,y] of [[.72,-.50],[1,.50]])for(let [x,z] of outline)hullV.push(x*k,y,z*k);
 let N=outline.length;for(let i=0;i<N;i++){let j=(i+1)%N;hullI.push(i,j,i+N,j,j+N,i+N);}for(let i=1;i<N-1;i++)hullI.push(N,N+i,N+i+1,0,i+1,i);
 let hull=new T.BufferGeometry();hull.setAttribute('position',new T.Float32BufferAttribute(hullV,3));for(let i=0;i<hullI.length;i+=3){let tmp=hullI[i+1];hullI[i+1]=hullI[i+2];hullI[i+2]=tmp;}hull.setIndex(hullI);hull.computeVertexNormals();
 plan.boats1312=[];let safeEnd=plan.flightClimb?Math.min(plan.rampStart??plan.lakeLand,plan.gravelStart1301??plan.land):plan.land;let gates=plan.gates.filter(g=>g.d>plan.launch+12&&g.d<safeEnd-12),sites=[[0,1,-7,11,23],[1,2,7,13,28],[2,3,-7,11,24],[3,4,0,12,25],[4,5,-8,10,20],[2,3,9,10,19,.78],[3,4,11,10,20,.78],[0,1,8,9,18,.80],[1,2,-9,10,20,.82],[4,5,8,9,19,.82],[0,1,-1,9,19,.13,true],[1,2,1,10,20,.14,true],[2,3,-1,10,22,.20,true],[4,5,1,9,19,.17,true]];
 for(let [i,j,l,w,len,u=.5,edge=false] of sites){if(!gates[i]||!gates[j])continue;let d=gates[i].d+(gates[j].d-gates[i].d)*u,center=sampleWater1234(plan,d);if(d-len*.65<plan.launch+8||d+len*.65>safeEnd-8)continue;if(edge)l=Math.sign(l)*(center.w-w/2-1.6);let p=sampleWater1234(plan,d,l);if(!edge&&p.w-Math.abs(l)-w/2<11)continue;let yaw=p.heading+(edge?.025:.12)*Math.sin(i+1),y=plan.waterY,paint=[0xe85a20,0xffac20,0xf5f1df,0xe34927][plan.boats1312.length%4];
  let model=new T.Group();model.name='Moving harbor race boat';model.position.set(p.x,y,p.z);model.rotation.y=yaw;group.add(model);let boat={d,lane:l,w,len,x:p.x,z:p.z,edge,model,home:d,slotLane:l};plan.boats1312.push(boat);
  function add(col,geo,x,yy,z,sx,sy,sz,lit=false){let m=new T.Mesh(geo,lit?new T.MeshBasicMaterial({color:col}):new T.MeshLambertMaterial({color:col}));m.position.set(x,yy,z);m.scale.set(sx,sy,sz);model.add(m);}
  add(paint,hull,0,1.35,0,w,4.7,len);add(0xfff4da,box,0,3.7,-len*.075,w*.79,.42,len*.68);
  add(0xfff5e1,box,0,5.55,-len*.13,w*.72,3.7,len*.34);add(0x152b3c,box,0,6.1,len*.045,w*.64,1.6,.25);add(0x152b3c,box,-w*.365,6.1,-len*.13,.22,1.6,len*.24);add(0x152b3c,box,w*.365,6.1,-len*.13,.22,1.6,len*.24);
  add(0xff6b19,box,0,7.6,-len*.13,w*.78,.52,len*.38);add(0x343a42,cyl,0,9.3,-len*.18,.65,3,.65);add(0xffd24f,box,0,11,-len*.18,1.2,.85,1.2,true);for(let end of [-1,1]){for(let k=-2;k<=2;k++)add(k%2===0?0xffe9ba:0xff6b19,box,k*w*.125,4.0,end*len*.36,w*.12,.65,.38,true);}
  for(let side of [-1,1]){add(0xffe6aa,box,side*w*.36,4.25,len*.27,1.0,.95,1.0,true);add(0xffb52b,box,side*w*.36,4.25,-len*.35,.9,.8,.9,true);add(0x2d3b40,box,side*w*.34,2.8,-len*.38,.7,.5,2.4);}mergeBoat1322(T,model);
 }
}
function resetBoats1318(plan,random=Math.random){
 if(!plan?.boats1312)return;
 // Each boat owns a non-overlapping longitudinal slot and alternates course sides.
 let boats=plan.boats1312.slice().sort((a,b)=>a.home-b.home);
 for(let i=0;i<boats.length;i++){let b=boats[i],prev=boats[i-1],next=boats[i+1],nearGate=Infinity;for(let g of plan.gates)nearGate=Math.min(nearGate,Math.abs(g.d-b.home));
 let spare=Math.max(2,Math.min(14,(b.home-(prev?.home??plan.launch)-(b.len+(prev?.len??0))*.58)/2-3,((next?.home??plan.land)-b.home-(b.len+(next?.len??0))*.58)/2-3,nearGate-b.len*.58-6,(plan.flightClimb?(plan.rampStart??plan.lakeLand):plan.land)-b.home-b.len*.65-8));
 b.travel=spare;b.phase=random()*Math.PI*2;b.omega=.12+random()*.09;b.side=random()<.5?-1:1;b.baseLane=b.edge?0:3+random()*11;b.clock=0;
 }tickBoats1318(plan,0);
}
function tickBoats1318(plan,dt){
 for(let b of plan?.boats1312||[]){if(!b.model)continue;b.clock=(b.clock||0)+dt;let f=(b.phase||0)+b.clock*(b.omega||.15);b.prevD1339=b.d??b.home;b.prevLane1339=b.lane??b.slotLane??0;b.d=b.home+(b.travel||0)*Math.sin(f);let q=sampleWater1234(plan,b.d),lane=b.edge?b.side*(q.w-b.w*.5-1.6):b.side*(b.baseLane||Math.abs(b.slotLane))+1.2*Math.sin(f*.73);b.lane=Math.max(-q.w+b.w*.5+1,Math.min(q.w-b.w*.5-1,lane||0));q=sampleWater1234(plan,b.d,b.lane);b.speed1348=Math.abs((b.travel||0)*(b.omega||.15)*Math.cos(f));b.heading1348=q.heading+(Math.cos(f)<0?Math.PI:0);b.x=q.x;b.z=q.z;b.model.position.set(q.x,plan.waterY+.14*Math.sin(f*2),q.z);b.model.rotation.set(.012*Math.sin(f*2),q.heading+(Math.cos(f)<0?Math.PI:0),.025*Math.cos(f*1.7));}
}
function quake1259(T,host,plan,ground,nearest){
 if(!plan?.flightClimb)return;
 let group=new T.Group();group.name='Fuji earthquake zone';host.add(group);
 let seed=1259,rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 let span=plan.land-plan.lakeLand,air=plan.samples.filter(p=>p.d>=plan.lakeLand&&p.d<=plan.land),batches=[[],[],[]];
 function ceiling(x,z,r=0){let y=Infinity;for(let p of air){let dx=x-p.x,dz=z-p.z;if(Math.abs(dx*p.tx+dz*p.tz)<12+r&&Math.abs(-dx*p.tz+dz*p.tx)<p.w+r+8)y=Math.min(y,p.y);}return y;}
 function safe(x,z,r){let p=nearest(x,z);return (p.idx>plan.oldLakePlan.end+5&&p.idx<plan.end-12)||p.d>p.width+r+9;}
 // Choose a roomy central valley site on both original and edited track layouts.
 let site=null;
 for(let u of [.525,.50,.475,.55,.45,.575,.60,.625,.65,.675,.70])for(let l of [-25,0,25,-50,50,-75,75]){
  let q=sampleWater1234(plan,plan.lakeLand+span*u),cx=q.x-q.tz*l,cz=q.z+q.tx*l,yaw=Math.atan2(-q.tx,-q.tz),ca=Math.cos(yaw),sa=Math.sin(yaw);
  let floor=-Infinity,top=Infinity,ok=true;
  for(let x=-58;x<=58;x+=9.66)for(let z=-44;z<=44;z+=8.8){let xx=cx+ca*x+sa*z,zz=cz-sa*x+ca*z;floor=Math.max(floor,ground(xx,zz).y);top=Math.min(top,ceiling(xx,zz));if(!safe(xx,zz,7))ok=false;}
  let H=Math.min(68,(top-floor-23)/1.14),score=H-35*Math.abs(u-.525)-Math.abs(l)*.045;
  if(ok&&Number.isFinite(top)&&H>=38&&(!site||score>site.score))site={cx,cz,yaw,floor,top,H,score};
 }
 function rock(x,z,r,h){let y=ground(x,z).y;if(!safe(x,z,r*1.35)||y+h*1.6+22>ceiling(x,z,r*1.45)||site&&Math.hypot(x-site.cx,z-site.cz)<72+r*.6)return;
  batches[Math.floor(rnd()*3)].push({x,z,y:y+h*.19,r,h,rot:rnd()*6.283,tilt:(rnd()-.5)*.8});}
 for(let k=0;k<335;k++){let q=sampleWater1234(plan,plan.lakeLand+span*(.14+rnd()*.73)),l=(rnd()-.5)*q.w*1.75,r=5+Math.pow(rnd(),2)*24;rock(q.x-q.tz*l,q.z+q.tx*l,r,r*(.5+rnd()*.85));}
 for(let k=plan.oldLakePlan.end+8;k<plan.end-15;k+=2){let p=plan.roadPoints[k];if(!p)continue;let a=plan.roadPoints[k-1],b=plan.roadPoints[k+1],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;for(let j=0;j<3;j++){let l=(rnd()-.5)*(p.w||16)*2.3,r=4+rnd()*11;rock(p.x-dz/L*l,p.z+dx/L*l,r,r*(.5+rnd()*.8));}}
 let dummy=new T.Object3D(),geo=new T.IcosahedronGeometry(1,0);
 for(let [i,rows] of batches.entries()){if(!rows.length)continue;let m=new T.InstancedMesh(geo,new T.MeshLambertMaterial({color:[0x4e5053,0x626164,0x79736e][i]}),rows.length);rows.forEach((p,k)=>{dummy.position.set(p.x,p.y,p.z);dummy.scale.set(p.r,p.h,p.r*(.65+((k*17)%19)/25));dummy.rotation.set(p.tilt,p.rot,p.tilt*.7);dummy.updateMatrix();m.setMatrixAt(k,dummy.matrix);});m.instanceMatrix.needsUpdate=true;m.name='Earthquake angular boulders';group.add(m);}
 function mesh(v,ix,mat,name,parent=group){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();let m=new T.Mesh(g,mat);m.name=name;parent.add(m);return m;}
 let vv=[],ii=[];
 for(let k=0;k<20;k++){let q=sampleWater1234(plan,plan.lakeLand+span*(.20+rnd()*.59)),l=(rnd()-.5)*q.w*1.35,x=q.x-q.tz*l,z=q.z+q.tx*l,a=rnd()*6.283;
  for(let j=0;j<9;j++){let nx=x+Math.cos(a)*8+(rnd()-.5)*5,nz=z+Math.sin(a)*8+(rnd()-.5)*5;
   if(safe(x,z,2)&&safe(nx,nz,2)&&(!site||Math.hypot(x-site.cx,z-site.cz)>76)){let k=vv.length/3,w=1.2+rnd()*1.8,L=Math.hypot(nx-x,nz-z)||1,sx=-(nz-z)/L*w,sz=(nx-x)/L*w;for(let [xx,zz] of [[x+sx,z+sz],[x-sx,z-sz],[nx+sx,nz+sz],[nx-sx,nz-sz]])vv.push(xx,ground(xx,zz).y+.45,zz);ii.push(k,k+1,k+2,k+1,k+3,k+2);}
   x=nx;z=nz;a+=(rnd()-.5)*.85;
  }
 }
 if(ii.length)mesh(vv,ii,new T.MeshBasicMaterial({color:0x201c22,side:T.DoubleSide}),'Jagged earthquake fissures');
 if(site){
  let {cx,cz,yaw,floor,H}=site,cave=new T.Group();cave.name='Giant hollow earthquake cave';cave.position.set(cx,floor+.5,cz);cave.rotation.y=yaw;group.add(cave);
  let N=15,depths=[-40,-23,-5,17,40],v=[],ix=[],inside=[],inIx=[],rim=[],rimIx=[];
  function pos(j,k,inner){let a=Math.PI*j/N,rough=1+.09*Math.sin(j*5.2+k*2.7)+.035*Math.cos(j*2.1-k);return [Math.cos(a)*(inner?35:51)*rough,Math.sin(a)*(inner?H*.69:H)*rough-(inner?0:4),depths[k]+(k===4?4*Math.sin(j*1.8):2*Math.sin(j+k))];}
  for(let k=0;k<depths.length;k++)for(let j=0;j<=N;j++){v.push(...pos(j,k,false));inside.push(...pos(j,k,true));if(k&&j){let a=(k-1)*(N+1)+j-1,b=a+N+1;ix.push(a,b,a+1,a+1,b,b+1);inIx.push(a,a+1,b,a+1,b+1,b);}}
  for(let j=0;j<=N;j++){rim.push(...pos(j,4,false),...pos(j,4,true));if(j){let a=(j-1)*2;rimIx.push(a,a+1,a+2,a+1,a+3,a+2);}}
  let mat=new T.MeshLambertMaterial({color:0x626067,side:T.DoubleSide});
  mesh(v,ix,mat,'Fractured mountain shell',cave);mesh(rim,rimIx,new T.MeshLambertMaterial({color:0x77716b,side:T.DoubleSide}),'Jagged cave entrance rim',cave);mesh(inside,inIx,new T.MeshBasicMaterial({color:0x27252c,side:T.DoubleSide}),'Recessed cave interior',cave);
  let back=[0,0,-42],bi=[];for(let j=0;j<=N;j++){let a=Math.PI*j/N;back.push(Math.cos(a)*37,Math.sin(a)*H*.73,-42);if(j)bi.push(0,j,j+1);}
  mesh(back,bi,new T.MeshBasicMaterial({color:0x0d0e13,side:T.DoubleSide}),'Dark cave back wall',cave);
  mesh([-36,0,-42,36,0,-42,-36,0,42,36,0,42],[0,2,1,1,2,3],new T.MeshLambertMaterial({color:0x3f393a,side:T.DoubleSide}),'Cave floor',cave);
  // Jagged columns and talus around the entrance, blending into the hillside.
  let ca=Math.cos(yaw),sa=Math.sin(yaw);
  for(let side of [-1,1])for(let k=0;k<6;k++){let x=side*(43+rnd()*6),z=-35+k*14,xx=cx+ca*x+sa*z,zz=cz-sa*x+ca*z,g=ground(xx,zz).y-floor,h=Math.max(12,-g*.65+10);let m=new T.Mesh(geo,mat);m.position.set(x,g+h*.35,z);m.scale.set(12,h,12+rnd()*4);m.rotation.set(.2,rnd()*6.28,.25*side);cave.add(m);}
 }
 host.userData.fujiQuake1259={rocks:batches.reduce((n,a)=>n+a.length,0),fissures:ii.length/6,cave:!!site,site,flightUntouched:true};
}


 // The former uphill road is only a hidden routing reference during mountain flight.
 function quarryRange1260(T,pts,base){return null;} // v1308: full asphalt restored; no excavated mountain section.
 function quarryRoad1260(r,i){return !!r&&i>=r.start&&i<r.touch;}


function kaiju1261(T,host,plan,ground){
 if(!plan?.flightClimb)return;
 // Place the titan farther uphill, retaining two flyable passages on edited tracks.
 let d,q,floor,scale,radius,found=false;
 for(let u of [.64,.62,.60,.58,.55,.50,.435]){
  d=plan.lakeLand+(plan.land-plan.lakeLand)*u;q=sampleWater1234(plan,d);floor=ground(q.x,q.z).y;
  scale=(q.y-floor+36)/10.25;radius=scale*2.7;
  if(Number.isFinite(scale)&&scale>=8&&q.w-radius>=40){found=true;break;}
 }
 if(plan.originalTitan1302){let old=plan.originalTitan1302;d=plan.lakeLand+(plan.land-plan.lakeLand)*old.u;q=sampleWater1234(plan,d);floor=old.floor;scale=old.s;radius=scale*2.7;found=true;}
 if(!found)return;
 // The cave follows the actual racing spline rather than a straight rock tunnel.
 // A lower opening transitions into a roomy chamber; all stone stays outside the drive envelope.
 const hideTitan1307=true;
 delete host.userData.fujiKaiju1261;
 let cavern=new T.Group();cavern.name='Low entrance / open mountain cave';host.add(cavern);
 let depth=Math.max(145,scale*9)*1.4,lo=Math.max(plan.rampEnd+40,d-depth),hi=Math.min(plan.land-48,d+depth),rows=Math.max(18,Math.ceil((hi-lo)/11)),steps=22;
 let inner=[],outer=[],colors=[],ix=[],rimI=[];
 for(let i=0;i<=rows;i++){let u=i/rows,dd=lo+(hi-lo)*u,p=sampleWater1234(plan,dd),roof=41+51*Math.pow(Math.sin(Math.PI*u),1.2),w=p.w+23;
  for(let j=0;j<=steps;j++){let a=j*Math.PI/steps,ca=Math.cos(a),sa=Math.sin(a),lat=Math.sign(ca)*Math.pow(Math.abs(ca),.56)*w,y=p.y-19+Math.pow(Math.max(0,sa),.72)*(roof+19),rough=1+3*Math.sin(i*1.73+j*2.7)*Math.sin(Math.PI*u);inner.push(p.x-p.tz*lat,y,p.z+p.tx*lat);
   let outerLat=lat+ca*(21+5*Math.sin(i*2.1+j)),outerY=y+sa*(15+rough*2);outer.push(p.x-p.tz*outerLat,outerY,p.z+p.tx*outerLat);
   let col=new T.Color(0x514b49).lerp(new T.Color(0x776b64),.33+.18*Math.sin(i*1.31+j*2.1));colors.push(col.r,col.g,col.b);
   if(i&&j){let k=(i-1)*(steps+1)+j-1,n=k+steps+1;ix.push(k,n,k+1,k+1,n,n+1);}
  }}
 function caveMesh(v,ind,mat,name,col){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ind);g.computeVertexNormals();let m=new T.Mesh(g,mat);m.name=name;cavern.add(m);return m;}
 caveMesh(inner,ix,new T.MeshLambertMaterial({color:0x514b49,side:T.DoubleSide,flatShading:true}),'Clear drive-through cavern');
 caveMesh(outer,ix,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}),'Natural faceted cave exterior',colors);
 let rims=[];for(let i of [0,rows])for(let j=0;j<=steps;j++){let k=(i*(steps+1)+j)*3,b=rims.length/3;rims.push(...inner.slice(k,k+3),...outer.slice(k,k+3));if(j)rimI.push(b-2,b-1,b,b-1,b+1,b);}
 caveMesh(rims,rimI,new T.MeshLambertMaterial({color:0x625951,side:T.DoubleSide,flatShading:true}),'Lower natural rock entrances');
 // Irregular large exterior stones; never place stones inside the entrance or travel envelope.
 let stones=[],rockGeo=new T.IcosahedronGeometry(1,0),rockMat=new T.MeshLambertMaterial({color:0x625952,flatShading:true});
 for(let i=2;i<rows-1;i+=2){let u=i/rows,p=sampleWater1234(plan,lo+(hi-lo)*u),roof=41+51*Math.pow(Math.sin(Math.PI*u),1.2);for(let j=0;j<7;j++){let a=j*Math.PI/6,lat=Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.56)*(p.w+48),y=p.y-19+Math.pow(Math.max(0,Math.sin(a)),.72)*(roof+44),r=9+6*Math.sin(i*2.7+j*3.1)**2;let x=p.x-p.tz*lat,z=p.z+p.tx*lat,edge=roadEdge1237(plan.roadPoints,x,z);if(edge.signed<15+r&&Math.abs(edge.y-y)<r+18)continue;stones.push({x,y,z,r,i,j});}}
 if(stones.length){let mesh=new T.InstancedMesh(rockGeo,rockMat,stones.length),o=new T.Object3D();stones.forEach((p,i)=>{o.position.set(p.x,p.y,p.z);o.scale.set(p.r,p.r*.80,p.r*1.12);o.rotation.set(p.i*.46,p.j*1.7,p.i*.18);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);});mesh.instanceMatrix.needsUpdate=true;mesh.name='Exterior mountain rock clusters';cavern.add(mesh);}
 host.userData.fujiCave1307={start:lo,end:hi,entranceClearance:41,innerClearance:92};
 if(hideTitan1307)return null;
 let root=new T.Group();root.name='Godzilla evolved quarry titan';root.position.set(q.x,floor-9,q.z);root.rotation.y=Math.atan2(-q.tx,-q.tz);root.scale.setScalar(scale);host.add(root);
 let body=new T.Group();body.rotation.set(-.065,.24,-.085);root.add(body);
 let skin=new T.MeshPhongMaterial({color:0x30332f,shininess:8,specular:0x3c413a}),scales=new T.MeshLambertMaterial({color:0x3b4039,flatShading:true}),belly=new T.MeshLambertMaterial({color:0x49453b,flatShading:true}),dark=new T.MeshLambertMaterial({color:0x16141a}),tooth=new T.MeshLambertMaterial({color:0xd9cbb5}),pink=new T.MeshLambertMaterial({color:0x292b29}),tip=new T.MeshBasicMaterial({color:0xffc2e0}),eye=new T.MeshBasicMaterial({color:0x16f5e5}),mouthMat=new T.MeshLambertMaterial({color:0x16f5e5,emissive:0x16f5e5,emissiveIntensity:.75});
 let sphere=new T.IcosahedronGeometry(1,2),faceted=new T.IcosahedronGeometry(1,0),cone=new T.ConeGeometry(1,1,7);
 function part(parent,geo,mat,x,y,z,sx,sy,sz){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;}
 function oval(p,mat,x,y,z,a,b,c){return part(p,mat===skin?roughSphere:sphere,mat,x,y,z,a,b,c);}
 // Organic, continuous tapered forms with deterministic reptile surface relief.
 let roughSphere=sphere.clone(),rp=roughSphere.attributes.position;
 for(let i=0;i<rp.count;i++){let x=rp.getX(i),y=rp.getY(i),z=rp.getZ(i),k=1+.045*Math.sin(x*31+y*21+z*13)*Math.cos(y*24-z*18);rp.setXYZ(i,x*k,y*k,z*k);}roughSphere.computeVertexNormals();
 let sculptSeed=1306,random=()=>{sculptSeed=(Math.imul(sculptSeed,1664525)+1013904223)>>>0;return sculptSeed/4294967296;};
 function sculpt(parent,sections,segments=24,spacing=2){
  let positions=[],indices=[],frames=[],rows=(sections.length-1)*3;
  const C=i=>new T.Vector3(...sections[i].slice(0,3));
  for(let i=0;i<=rows;i++){let k=Math.min(sections.length-2,Math.floor(i/3)),u=i===rows?1:(i-k*3)/3,a=sections[k],b=sections[k+1],c=C(k).lerp(C(k+1),u);
   let t=C(Math.min(k+1,sections.length-1)).sub(C(Math.max(0,k-1))).normalize().lerp(C(Math.min(k+2,sections.length-1)).sub(C(k)).normalize(),u).normalize();
   let x=new T.Vector3(1,0,0).addScaledVector(t,-t.x);if(x.lengthSq()<.05)x.set(0,0,1).addScaledVector(t,-t.z);x.normalize();let z=x.clone().cross(t).normalize(),rx=a[3]+(b[3]-a[3])*u,rz=a[4]+(b[4]-a[4])*u;frames.push({c,x,z,rx,rz});
   for(let n=0;n<segments;n++){let th=n*Math.PI*2/segments,rough=1+.032*Math.sin(i*1.65+n*2.39)+.036*Math.sin(i*5.2+n*1.7),p=c.clone().addScaledVector(x,Math.cos(th)*rx*rough).addScaledVector(z,Math.sin(th)*rz*rough);positions.push(p.x,p.y,p.z);}}
  for(let i=0;i<rows;i++)for(let n=0;n<segments;n++){let a=i*segments+n,b=i*segments+(n+1)%segments,c=a+segments,d=b+segments;indices.push(a,c,b,b,c,d);}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();parent.add(new T.Mesh(g,skin));
  let stamps=[],o=new T.Object3D();for(let i=1;i<rows;i+=spacing){let f=frames[i];if(Math.min(f.rx,f.rz)<.14)continue;let nmax=Math.max(7,Math.round(segments*.88));for(let n=0;n<nmax;n++){let a=(n+(i%2)*.5+(random()-.5)*.24)*Math.PI*2/nmax,normal=f.x.clone().multiplyScalar(Math.cos(a)/f.rx).addScaledVector(f.z,Math.sin(a)/f.rz).normalize(),p=f.c.clone().addScaledVector(f.x,Math.cos(a)*f.rx*.99).addScaledVector(f.z,Math.sin(a)*f.rz*.99),size=Math.min(.29,Math.max(.055,Math.min(f.rx,f.rz)*.20))*(.8+random()*.4);o.position.copy(p);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),normal);o.scale.set(size*1.03,size*.79,size*.32);o.updateMatrix();stamps.push(o.matrix.clone());}}
  if(stamps.length){let mesh=new T.InstancedMesh(faceted,scales,stamps.length);stamps.forEach((v,i)=>mesh.setMatrixAt(i,v));mesh.instanceMatrix.needsUpdate=true;parent.add(mesh);}
 }
 function limb(p,a,b,r1,r2,mat){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),m=part(p,new T.CylinderGeometry(r2,r1,v.length(),10,3),mat,...A.clone().add(B).multiplyScalar(.5).toArray(),1,1,1);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;}
 // Continuous chest, tapering waist and massive upper rib cage.
 sculpt(body,[[0,1.9,-.35,.03,.03],[0,2.7,-.31,1.47,1.18],[0,3.8,-.25,1.86,1.42],[0,4.7,-.20,1.49,1.22],[0,5.55,-.10,1.63,1.36],[0,6.45,.02,2.13,1.43],[0,7.15,.12,2.16,1.27],[0,7.75,.26,1.47,1.07],[0,8.35,.38,.94,.87],[0,8.65,.42,.12,.12]],34,1);
 for(let i=0;i<10;i++){let y=3.30+i*.43,zz=y<4.7?1.09:1.28;for(let side of [-1,1]){let m=part(body,faceted,belly,side*(.42+.035*i),y,zz-.025*Math.abs(i-5),.62+.07*Math.sin(i*2),.29,.21);m.rotation.set(.10*Math.sin(i),side*.37,side*(.21+.08*Math.sin(i*2)));}}
 let legs=[],arms=[];
 for(let side of [-1,1]){
  let leg=new T.Group();leg.position.set(side*1.12,3.8,-.25+side*.34);leg.rotation.y=side*.13;body.add(leg);legs.push(leg);
  sculpt(leg,[[0,.40,0,.03,.03],[side*.12,.02,0,.70,.70],[side*.30,-.75,.08,1.00,.92],[side*.43,-1.47,.36,.78,.70],[side*.35,-2.30,-.02,.58,.61],[side*.40,-2.94,.37,.61,.55],[side*.40,-3.22,.84,.71,.40],[side*.40,-3.26,1.28,.10,.10]],22,2);
  for(let k=-1;k<=1;k++){let claw=part(leg,cone,tooth,side*.40+k*.39,-3.23,1.55,.20,.63,.24);claw.rotation.x=Math.PI/2;}
  let arm=new T.Group();arm.position.set(side*1.72,6.98,.34);arm.rotation.set(side===1?-.27:.18,side*.13,side===1?.35:-.24);body.add(arm);arms.push(arm);
  sculpt(arm,[[0,.38,0,.08,.08],[side*.18,.04,.05,.69,.64],[side*.33,-.60,.14,.72,.68],[side*.38,-1.13,.37,.52,.50],[side*.40,-1.57,.79,.51,.46],[side*.40,-1.92,1.14,.36,.36],[side*.40,-2.11,1.35,.35,.29],[side*.40,-2.19,1.50,.08,.07]],22,1);
  for(let k=-1;k<=1;k++){let f=side*.40+k*.24;sculpt(arm,[[f,-2.03,1.22,.12,.13],[f+k*.07,-2.27,1.46,.13,.12],[f+k*.11,-2.48,1.45,.095,.095],[f+k*.11,-2.54,1.35,.025,.025]],9,4);let c=part(arm,cone,tooth,f+k*.11,-2.60,1.37,.078,.28,.09);c.rotation.x=2.65;}
 }
 // Articulated head with a separate lower jaw, broad reptile snout and teeth.
 let neck=new T.Group();neck.position.set(0,7.92,.34);neck.rotation.y=.53;body.add(neck);sculpt(neck,[[0,-.55,-.10,.99,.86],[0,.02,0,1.04,.91],[0,.62,.25,.87,.80],[0,1.13,.62,.70,.66],[0,1.46,.84,.62,.55],[0,1.62,1.0,.09,.08]],26,1);
 let head=new T.Group();head.position.set(0,1.30,.78);head.rotation.x=-.24;neck.add(head);
 sculpt(head,[[0,.20,-.78,.06,.06],[0,.36,-.46,.70,.50],[0,.36,.08,.91,.66],[0,.24,.63,.79,.49],[0,.09,1.13,.62,.30],[0,.08,1.65,.57,.25],[0,.04,1.91,.37,.17],[0,.04,2.02,.03,.03]],28,1);oval(head,dark,0,-.23,.99,.59,.19,.88);
 let jaw=new T.Group();jaw.position.set(0,-.29,-.25);jaw.rotation.x=.40;head.add(jaw);sculpt(jaw,[[0,-.05,-.13,.10,.08],[0,-.08,.22,.71,.32],[0,-.12,.78,.66,.23],[0,-.10,1.40,.55,.18],[0,-.08,1.93,.36,.14],[0,-.06,2.05,.03,.03]],23,2);oval(jaw,mouthMat,0,.10,1.02,.66,.08,1.06);oval(head,mouthMat,0,-.29,1.04,.52,.24,.63);let eyeBeams=[],eyeGlow=new T.MeshBasicMaterial({color:0x16f5e5,transparent:true,opacity:.32,depthWrite:false,blending:T.AdditiveBlending}),eyeCore=new T.MeshBasicMaterial({color:0x16f5e5,transparent:true,opacity:.94,depthWrite:false});
 for(let side of [-1,1]){
  oval(head,dark,side*.79,.39,.55,.18,.15,.25);oval(head,eye,side*.87,.39,.60,.085,.064,.13);oval(head,eyeGlow,side*.87,.39,.60,.13,.095,.18);let laser=new T.Group();laser.position.set(side*.87,.39,.72);laser.rotation.x=Math.PI/2;head.add(laser);for(let [r,mat] of [[.13,eyeGlow],[.048,eyeCore]]){let m=new T.Mesh(new T.CylinderGeometry(r*.55,r,1,7),mat);m.position.y=.5;laser.add(m);}laser.visible=false;eyeBeams.push(laser);let brow=part(head,faceted,scales,side*.73,.54,.49,.39,.17,.48);brow.rotation.set(.13,side*.10,side*-.39);
  for(let k=0;k<11;k++){let z=.31+k*.14,x=side*(.65-.18*k/10),len=.17+.12*Math.sin(k*1.8)**2;let u=part(head,cone,tooth,x,-.30,z,.073,len,.08);u.rotation.z=Math.PI+side*.13;let l=part(jaw,cone,tooth,x*.94,.11,z+.19,.064,len*.84,.071);l.rotation.z=side*.12;}
  let nostril=oval(head,dark,side*.40,.20,1.70,.065,.045,.13);nostril.rotation.y=side*.38;
 }
 let muzzle=new T.Object3D();muzzle.position.set(0,-.32,2.10);head.add(muzzle);
 // Long tapered tail, animated at its joints.
 let tail=new T.Group();tail.position.set(0,3.35,-1.2);body.add(tail);let joints=[],prev=tail;
 for(let k=0;k<11;k++){let g=new T.Group();if(k)g.position.set(0,0,-1.05);prev.add(g);let r=1.14*Math.pow(1-k/12,1.12)+.08;sculpt(g,[[0,0,.16,r*.92,r*.76],[0,0,-.35,r,r*.79],[0,0,-1.14,r*.88,r*.69]],16,3);g.rotation.set(k<3?-.20:k>7?.18:0,.085*Math.sin(k*.62+1),0);joints.push(g);prev=g;}
 // Blade-shaped jagged evolved dorsal plates, rather than simple cones.
 let pv=[-.20,0,-.46,.20,0,-.46,.18,0,.45,-.18,0,.45,0,.46,.91,0,.93,.42,0,.73,.02,0,1.55,-.64,0,1.12,-.84,0,.51,-1.04],pi=[0,1,5,0,5,8,0,8,9,1,2,4,1,4,5,2,3,4,3,0,9,3,9,4,4,6,5,4,9,8,4,8,7,4,7,6,5,6,7,5,7,8];let blade=new T.BufferGeometry();blade.setAttribute('position',new T.Float32BufferAttribute(pv,3));blade.setIndex(pi);blade.computeVertexNormals();pink.side=T.DoubleSide;
 for(let k=0;k<10;k++){let y=3.0+k*.62,z=-1.52+.08*k,m=part(body,blade,pink,0,y,z,.85,1.03,1.0);m.rotation.x=-1.18;m.scale.multiplyScalar(.76+.79*Math.sin(Math.PI*k/11));for(let side of [-1,1]){let m=part(body,blade,pink,side*.73,y-.18,z+.19,.47,.59,.63);m.rotation.x=-1.12;m.rotation.z=side*-.40;}}
 for(let k=0;k<joints.length;k++){let r=1-k/12;let m=part(joints[k],blade,pink,0,r*.86,-.35,.5*r,.77*r,.6*r);m.rotation.x=-.26;}
 for(let k=0;k<3;k++){let m=part(neck,blade,pink,0,.32+k*.40,-.64+k*.19,.45-k*.08,.69-k*.12,.48-k*.08);m.rotation.x=-.98;}
 let beam=new T.Group();beam.name='Godzilla atomic breath';host.add(beam);beam.visible=false;
 let glow=new T.MeshBasicMaterial({color:0x16f5e5,transparent:true,opacity:.34,depthWrite:false,blending:T.AdditiveBlending}),core=new T.MeshBasicMaterial({color:0x16f5e5,transparent:true,opacity:.90,depthWrite:false});
 for(let [r,mat] of [[11,glow],[4.3,core]]){let m=new T.Mesh(new T.CylinderGeometry(r*.55,r,1,10,1),mat);m.position.y=.5;beam.add(m);}
 let flames=[];for(let i=0;i<9;i++){let m=new T.Mesh(new T.ConeGeometry(1,1,7),glow);beam.add(m);flames.push(m);}let charge=part(head,sphere,tip,0,-.22,1.94,.25,.25,.25);charge.visible=true;
 let state={root,body,neck,head,jaw,muzzle,beam,charge,pink,arms,legs,joints,eye,eyeGlow,eyeCore,eyeBeams,mouthMat,glow,core,tip,flames,scale,white:new T.Color(0xffffff),d,radius:radius+5,pass:radius+25,time:0,attackId:0,phase:0,beamA:new T.Vector3(),beamB:new T.Vector3(),aim:new T.Vector3(),tmp:new T.Vector3(),dir:new T.Vector3()};
 host.userData.fujiKaiju1261=state;
 // Shift the two nearby boost portals away from the central obstacle.
 // Keep existing portal models and their gate checks in sync; the creature is the only new obstacle.
 return state;
}
function kaijuTick1261(T,host,cars,dt){
 tickBuoys1351(host,cars,dt);
 let k=host.userData.fujiKaiju1261;if(!k)return;
 k.time+=Math.min(.1,Math.max(0,dt||0));let t=k.time;let leader=null;for(let c of cars||[])if(!leader||(c.prog??-Infinity)>(leader.prog??-Infinity))leader=c;let color=leader?.teamColor??0x16f5e5;for(let mat of [k.eye,k.eyeGlow,k.eyeCore,k.glow,k.core,k.tip,k.mouthMat])mat.color.setHex(color);k.mouthMat.emissive.setHex(color);k.mouthMat.emissiveIntensity=k.phase===2?1.8:.75;k.core.color.lerp(k.white,.35);k.eyeCore.color.lerp(k.white,.22);
 k.body.rotation.z=-.085+.035*Math.sin(t*1.15);k.body.rotation.x=-.065+.025*Math.sin(t*1.3);k.body.rotation.y=.24+.075*Math.sin(t*.62);k.body.position.y=.055*Math.sin(t*1.7);
 k.arms.forEach((a,i)=>{let attack=k.phase===2?.10:k.phase===1?.05:0;a.rotation.x=(i?-.27:.18)+.10*Math.sin(t*1.25+i*1.8)-attack;a.rotation.z=(i?.35:-.24)+(i?1:-1)*(.045*Math.sin(t*.9)+attack);});
 k.joints.forEach((j,i)=>{j.rotation.y=.085*Math.sin(i*.62+1)+.10*Math.sin(t*1.35-i*.48);});
 let target=null,best=Infinity;for(let c of cars||[]){let run=c.waterRun1234||((c.fujiDeck1266?.gravel)?c.fujiDeck1266:null);if(!run)continue;let delta=Math.abs(run.d-k.d);if(delta<245&&delta<best){best=delta;target=c;}}
 if(target&&k.phase===0&&(k.next===undefined||t>=k.next)){k.phase=1;k.start=t;k.attackId++;k.aim.set(target.x,target.y+1,target.z);}
 let elapsed=t-(k.start||0);if(k.phase===1&&target)k.aim.lerp(k.tmp.set(target.x,target.y+1,target.z),.075);
 if(k.phase===1&&elapsed>1.3){k.phase=2;k.start=t;elapsed=0;}
 if(k.phase===2&&elapsed>1.05){k.phase=0;k.next=t+2.6;}
 k.root.updateMatrixWorld(true);
 let local=k.body.worldToLocal(k.tmp.copy(k.phase?k.aim:target?k.dir.set(target.x,target.y,target.z):k.body.localToWorld(k.dir.set(2.5,13,12))));
 let yaw=Math.max(-1.6,Math.min(1.6,Math.atan2(local.x,local.z-.32))),pitch=Math.max(-.62,Math.min(.48,-Math.atan2(local.y-9.35,Math.hypot(local.x,local.z-.32))));
 k.neck.rotation.y+=((target||k.phase?yaw:.53)-k.neck.rotation.y)*(1-Math.exp(-4*dt));k.head.rotation.x+=((target||k.phase?pitch:-.24)-k.head.rotation.x)*(1-Math.exp(-4*dt));k.jaw.rotation.x=(k.phase===2?.65:k.phase===1?.40:.29)+.055*Math.sin(t*3);
 k.charge.visible=true;k.charge.scale.setScalar(k.phase===1?.24+.27*Math.min(1.3,Math.max(0,elapsed)):k.phase===2?.52:.16);k.beam.visible=k.phase===2;k.eyeBeams.forEach((g,i)=>{g.visible=k.phase===2;g.scale.set(1+.15*Math.sin(t*37+i),170/k.scale,1+.12*Math.cos(t*33+i));});k.flames.forEach((m,i)=>{let a=t*24+i*2.39,r=3.5+3*Math.sin(t*17+i);m.position.set(Math.sin(a)*r,.07+i*.085,Math.cos(a)*r);m.scale.set(3.5+i*.48,.14+.03*Math.sin(t*26+i),3.5+i*.48);});
 if(k.beam.visible){k.root.updateMatrixWorld(true);k.muzzle.getWorldPosition(k.beamA);k.muzzle.getWorldQuaternion(k.beam.quaternion);k.dir.set(0,0,1).applyQuaternion(k.beam.quaternion);k.beamB.copy(k.beamA).addScaledVector(k.dir,235);k.beam.position.copy(k.beamA);k.beam.quaternion.setFromUnitVectors(k.tmp.set(0,1,0),k.dir);k.beam.scale.set(1+.15*Math.sin(t*47),235,1+.12*Math.sin(t*36));}
}
function kaijuAvoid1261(k,run,old,dt,side){
 if(!k)return;
 let delta=run.d-k.d,r=k.radius,edge= Math.abs(delta)<r?Math.sqrt(Math.max(0,r*r-delta*delta)):0;
 if(edge>0&&Math.abs(run.lane)<edge+4){run.lane=side*(edge+4);run.speed=Math.max(18,run.speed*Math.exp(-2.2*dt));}
}
function kaijuHit1261(k,c,run){
 if(!k||k.phase!==2||c.kaijuHit1261===k.attackId)return false;
 let a=k.beamA,b=k.beamB,dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,L=dx*dx+dy*dy+dz*dz||1,u=Math.max(0,Math.min(1,((c.x-a.x)*dx+(c.y+1-a.y)*dy+(c.z-a.z)*dz)/L));
 if(Math.hypot(c.x-a.x-u*dx,c.y+1-a.y-u*dy,c.z-a.z-u*dz)>13)return false;
 c.kaijuHit1261=k.attackId;run.speed=Math.max(18,run.speed*.57);c.boost=0;c.gateMsg1062='ATOMIC BREATH!';c.gateMsgUntil1062=performance.now()+900;return true;
}


function cascadePlan1263(plan,ground,shore){
 if(!plan?.flightClimb)return null;
 let span=plan.land-plan.lakeLand,at=u=>sampleWater1234(plan,plan.lakeLand+span*u),titan=null;
 for(let u of [.64,.62,.60,.58,.55,.50,.435]){let q=at(u),floor=ground(q.x,q.z).y,s=(q.y-floor+36)/10.25;if(Number.isFinite(s)&&s>=8&&q.w-s*2.7>=40){titan={u,q,floor,s};break;}}
 if(!titan)return null;
 let end=at(1),sea=plan.waterY,pool=titan.floor-3+titan.s*4.38+9,base=at(.90),baseY=Math.max(pool+18,Math.min(base.y-45,ground(base.x,base.z).y+7)),source=null;
 // Red-line route: the stream runs diagonally away from the hairpin on the mountain side.
 let road=plan.roadPoints,tip=road[Math.min(road.length-2,plan.end+2)],originX=base.x+205,originZ=base.z-310;
 source={x:originX,z:originZ,y:Math.max(baseY+145,ground(originX,originZ).y+3)};
 // Measure clearance to every surviving road segment, including the first landing bend.
 let live=[];for(let i=0;i<road.length-1;i++){if(i>=plan.oldLakePlan.end+1&&i<plan.end-3)continue;
  let a=road[i],b=road[i+1];if(Math.max(a.x,b.x)<Math.min(originX,base.x)-460||Math.min(a.x,b.x)>Math.max(originX,base.x)+380||Math.max(a.z,b.z)<originZ-250||Math.min(a.z,b.z)>Math.max(base.z,titan.q.z)+380)continue;
  live.push([a,b]);
 }
 function clearance(x,z){let best=Infinity;for(let [a,b] of live){let dx=b.x-a.x,dz=b.z-a.z,f=fcl1214(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1));best=Math.min(best,Math.hypot(x-a.x-dx*f,z-a.z-dz*f)-(a.w||15)*(1-f)-(b.w||15)*f);}return best;}

 // Keep the fall and upper rapids on the mountain side of every retained road.
 function away(x,z,w){let best={x,z},score=clearance(x,z);for(let j=1;j<=28&&score<w+17;j++){let xx=x+j*8,c=clearance(xx,z);if(c>score){best={x:xx,z};score=c;}}return {...best,room:score};}
 let safeSource=away(source.x,source.z,41);source.x=safeSource.x;source.z=safeSource.z;source.y=Math.max(baseY+145,ground(source.x,source.z).y+3);
 let anchors=[[0,sea+.35],[.08,sea+5],[.16,sea+11],[.24,sea+30],[titan.u-.075,pool-7],[titan.u,pool],[titan.u+.075,pool+5],[.90,baseY]];
 function height(u){for(let i=1;i<anchors.length;i++)if(u<=anchors[i][0]){let a=anchors[i-1],b=anchors[i],f=fcl1214((u-a[0])/(b[0]-a[0]));return a[1]+(b[1]-a[1])*f;}return baseY;}
 let rows=[];
 for(let i=0;i<120;i++){let u=.90*(1-i/120),q=at(u),offset=84*(1-fs1214(u/.32)),x=q.x-q.tz*offset,z=q.z+q.tx*offset,w=31+152*Math.exp(-Math.pow((u-titan.u)/.20,2))+22*Math.pow(Math.sin(Math.PI*u/.9),2);
  if(i===0)w=48;else w=48+(w-48)*fs1214(i/15);
  let bend=1-fs1214(i/19);x+=18*bend;if(i<15){let q0=away(x,z,Math.min(w,48));x+=(q0.x-x)*(1-fs1214(i/15));}w=Math.min(w,Math.max(9,clearance(x,z)-12));
  if(i&&z<=rows.at(-1).z)continue;
  rows.push({x,z,y:height(u),w,u});
 }
 let last=rows.at(-1),mouthZ=Math.max(last.z+16,(shore(last.x)??last.z)+38);rows.push({x:last.x+4,z:mouthZ,y:sea+.22,w:36,u:-.02},{x:last.x+7,z:mouthZ+35,y:sea+.12,w:42,u:-.04});
 function channel(x,z){if(z<rows[0].z-2||z>rows.at(-1).z+2)return null;let lo=0,hi=rows.length-1;while(hi-lo>1){let mid=(lo+hi)>>1;if(rows[mid].z<z)lo=mid;else hi=mid;}let a=rows[lo],b=rows[hi],f=fcl1214((z-a.z)/Math.max(.001,b.z-a.z)),cx=a.x+(b.x-a.x)*f,w=a.w+(b.w-a.w)*f,y=a.y+(b.y-a.y)*f,edge=Math.abs(x-cx)-w;if(edge>275)return null;return {y,w,edge,cx,u:a.u+(b.u-a.u)*f,weight:1-fs1214((edge-4)/14)};}
 
 // Follow the annotated diagonal: stay on one side of the road, not the two hairpin interiors.
 let upper=[],anchorsUp=[[0,0],[12,-18],[29,-42],[49,-73],[64,-105]].map(([x,z])=>({x:source.x+x,z:source.z+z}));
 for(let i=0;i<anchorsUp.length-1;i++){let a=anchorsUp[i],b=anchorsUp[i+1],n=Math.max(2,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/4));for(let j=0;j<n;j++){let f=j/n;upper.push({x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f});}}
 upper.push({...anchorsUp.at(-1)});
 for(let pass=0;pass<4;pass++){let copy=upper.map(q=>({...q}));for(let i=2;i<upper.length-1;i++){upper[i].x=(copy[i-1].x+copy[i].x*2+copy[i+1].x)/4;upper[i].z=(copy[i-1].z+copy[i].z*2+copy[i+1].z)/4;}}
 let ud=0;
 for(let i=0;i<upper.length;i++){let q=upper[i],a=upper[Math.max(0,i-1)],b=upper[Math.min(upper.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;
  if(i)ud+=Math.hypot(q.x-a.x,q.z-a.z);q.d=ud;
  let nx=-dz/L,nz=dx/L;if(i===0){let dx=source.x-rows[0].x,dz=source.z-rows[0].z,L=Math.hypot(dx,dz)||1;nx=-dz/L;nz=dx/L;}
  q.nx=nx;q.nz=nz;q.w=41-12*fs1214(ud/70);if(i){let a=away(q.x,q.z,q.w);q.x=a.x;q.z=a.z;}q.w=Math.max(9,Math.min(q.w,clearance(q.x,q.z)-14));q.y=source.y+ud*.21+3*fs1214(ud/25);
 }
 function upstream(x,z){
  if(x>Math.max(...upper.map(q=>q.x))+95||z>source.z+45||x<Math.min(...upper.map(q=>q.x))-95||z<Math.min(...upper.map(q=>q.z))-95)return null;
  let best=Infinity,out=null;for(let i=1;i<upper.length;i++){let a=upper[i-1],b=upper[i],dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz||1,raw=((x-a.x)*dx+(z-a.z)*dz)/L,f=fcl1214(raw),xx=a.x+dx*f,zz=a.z+dz*f,d=Math.hypot(x-xx,z-zz);if(d>=best)continue;best=d;let w=a.w+(b.w-a.w)*f;out={y:a.y+(b.y-a.y)*f,w,edge:d-w,raw,i};}
  if(!out||out.edge>46||out.i===1&&out.raw<-.05)return null;return out;
 }

 // v1275: short approach to the lip, then an almost vertical waterfall down into the original basin.
 let fall=[],bottomFall=rows[0],horizontal=Math.hypot(bottomFall.x-source.x,bottomFall.z-source.z);
 for(let i=0;i<=28;i++){
  let f=i/28,curve=.995*(1-Math.pow(1-f,9))+.005*f,drop=Math.pow(f,2.1);
  let x=source.x+(bottomFall.x-source.x)*curve,z=source.z+(bottomFall.z-source.z)*curve,w=upper[0].w+(bottomFall.w-upper[0].w)*fs1214(f);
  if(i&&i<28){let a=away(x,z,w);x+=(a.x-x)*(1-fs1214((curve-.88)/.12));}
  fall.push({x,z,w:Math.max(8,Math.min(w,clearance(x,z)-12)),y:source.y+(bottomFall.y-source.y)*drop,drop});
 }
 for(let i=0;i<fall.length;i++){let a=fall[Math.max(0,i-1)],b=fall[Math.min(fall.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1,blend=fs1214((i-23)/5);let nx=-dz/L,nz=dx/L;if(nx<0){nx=-nx;nz=-nz;}nx=nx+(1-nx)*blend;nz*=1-blend;let len=Math.hypot(nx,nz)||1;fall[i].nx=nx/len;fall[i].nz=nz/len;}

 function fallBed(x,z){let best=Infinity,out=null;for(let i=1;i<fall.length;i++){let a=fall[i-1],b=fall[i],dx=b.x-a.x,dz=b.z-a.z,f=fcl1214(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1)),d=Math.hypot(x-a.x-dx*f,z-a.z-dz*f);if(d<best){best=d;let w=a.w+(b.w-a.w)*f;out={edge:d-w,y:a.y+(b.y-a.y)*f,cx:a.x+dx*f,cz:a.z+dz*f};}}return out&&out.edge<255?out:null;}
 return {rows,source,titan,baseY,pool,sea,channel,upper,upstream,fall,fallBed,clearance};
}
function cascadeBuild1263(T,host,cascade,ground){
 if(!cascade)return;
 let {rows,source,titan,sea}=cascade,group=new T.Group();group.name='Fuji Godzilla waterfall and river';host.add(group);
 const time=()=>performance.now()*.001;
 function material(fall){
  const n=128,data=new Uint8Array(n*n*4);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   let x=i/n,y=j/n,a=x*6.283,b=y*6.283,flow=.5+.24*Math.sin(a*13+1.6*Math.sin(b*3))+.16*Math.sin(a*27+b*2)+.10*Math.cos(a*7-b*4);
   let foam=fall?Math.max(.28,Math.min(1,.50+.32*Math.sin(a*11+Math.sin(b*2)*.40)+.16*Math.sin(a*23+b*.45))):Math.max(0,Math.min(1,(flow-.36)*2.8+.23*Math.pow(.5+.5*Math.sin(b*11+Math.sin(a*8)*2),5)));
   let c=fall?[86,162,183]:[23,125,167],white=[240,252,255],k=(j*n+i)*4;
   for(let h=0;h<3;h++)data[k+h]=Math.round(c[h]+(white[h]-c[h])*foam);data[k+3]=255;
  }
  let tex=new T.DataTexture(data,n,n,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
  if(T.SRGBColorSpace)tex.colorSpace=T.SRGBColorSpace;else if(T.sRGBEncoding)tex.encoding=T.sRGBEncoding;
  let mat=new T.MeshBasicMaterial({map:tex,color:0xffffff,side:T.DoubleSide,fog:false,depthWrite:true});
  mat.userData.flowSpeed=fall?1.18:.22;return mat;
 }
 function sheet(name,v,uv,ix,mat){
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));let safe=[];let ok=[];for(let i=0;i<v.length;i+=3)ok.push(cascade.clearance(v[i],v[i+2])>6);for(let i=0;i<ix.length;i+=3)if(ok[ix[i]]&&ok[ix[i+1]]&&ok[ix[i+2]])safe.push(ix[i],ix[i+1],ix[i+2]);g.setIndex(safe);g.computeVertexNormals();
  let m=new T.Mesh(g,mat);m.name=name;m.frustumCulled=false;m.onBeforeRender=()=>{mat.map.offset.y=-(time()*mat.userData.flowSpeed)%1;};group.add(m);return m;
 }
 let v=[],uv=[],ix=[],N=18,run=0;
 for(let i=0;i<rows.length;i++){let q=rows[i];if(i)run+=Math.hypot(q.x-rows[i-1].x,q.z-rows[i-1].z);for(let j=0;j<=N;j++){let f=j/N,l=f*2-1;let x=q.x+l*q.w,actual=terrainSample1218(host.userData.fujiOpenTerrain1218,x,q.z);let y=q.y+.65+.12*Math.sin(i*.8+j*1.7)*(1-Math.abs(l));v.push(x,y,q.z);uv.push(f,run/115);if(i&&j){let a=(i-1)*(N+1)+j-1,b=a+N+1;ix.push(a,b,a+1,a+1,b,b+1);}}}
 let riverMesh=sheet('Continuous foaming river to sea',v,uv,ix,material(false)),riverPos=riverMesh.geometry.attributes.position,riverBase=Float32Array.from(riverPos.array),riverTick=riverMesh.onBeforeRender;let riverFrame1327=-1,animatedRows1327=rows.map((q,i)=>({i,amp:2.8*Math.exp(-Math.pow((q.u-titan.u)/.12,2))})).filter(q=>q.amp>.018),across1327=Array.from({length:N+1},(_,j)=>Math.sin(Math.PI*j/N));riverMesh.onBeforeRender=function(){riverTick();let t=time(),f=Math.floor(t*24);if(f===riverFrame1327)return;riverFrame1327=f;for(let {i,amp} of animatedRows1327){for(let j=0;j<=N;j++){let k=i*(N+1)+j;riverPos.setY(k,riverBase[k*3+1]+amp*Math.sin(i*.48+j*.31-t*3.1)*across1327[j]);}}riverPos.needsUpdate=true;};
 let gravelPlan=host.userData.fujiWater1234;
 if(gravelPlan?.gravelLow1302){let road=gravelPlan.samples.filter(p=>p.d>=gravelPlan.gravelStart1301&&p.d<=gravelPlan.land);function clearTri(v,a,b,c){let x=(v[a*3]+v[b*3]+v[c*3])/3,z=(v[a*3+2]+v[b*3+2]+v[c*3+2])/3;return !road.some(p=>Math.abs((x-p.x)*p.tx+(z-p.z)*p.tz)<9&&Math.abs((x-p.x)*p.tz-(z-p.z)*p.tx)<p.w+3);}let keep=[];for(let i=0;i<ix.length;i+=3)if(clearTri(v,ix[i],ix[i+1],ix[i+2]))keep.push(ix[i],ix[i+1],ix[i+2]);riverMesh.geometry.setIndex(keep);}
 for(let side of [-1,1]){
  let bv=[],bi=[],bc=[],R=5,grid=host.userData.fujiOpenTerrain1218;
  for(let i=0;i<rows.length;i++){let q=rows[i],fade=fs1214((q.u-.035)/.15);
   for(let j=0;j<R;j++){let off=[0,5,21,48,88][j],x=q.x+side*(q.w+off),z=q.z,actual=terrainSample1218(grid,x,z)??ground(x,z).y;
    let h=q.y+[1,5,14,9,0][j]*fade,blend=(1-j/(R-1))*fade;
    let y=j===0?q.y+.85:Math.max(actual-.6,actual+(h-actual)*blend);
    if(j===R-1||fade<.001)y=actual-.5;
    bv.push(x,y,z);let c=new T.Color(0x514b49).lerp(new T.Color(0x8a8278),.35+.22*Math.sin(i*.62+j*1.7));bc.push(c.r,c.g,c.b);
    if(i&&j){let a=(i-1)*R+j-1,b=a+R;bi.push(a,b,a+1,a+1,b,b+1);}
   }
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(bv,3));g.setAttribute('color',new T.Float32BufferAttribute(bc,3));g.setIndex(bi);g.computeVertexNormals();if(gravelPlan?.gravelLow1302){let road=gravelPlan.samples.filter(p=>p.d>=gravelPlan.gravelStart1301&&p.d<=gravelPlan.land),keep=[];for(let i=0;i<bi.length;i+=3){let a=bi[i],b=bi[i+1],c=bi[i+2],x=(bv[a*3]+bv[b*3]+bv[c*3])/3,z=(bv[a*3+2]+bv[b*3+2]+bv[c*3+2])/3;if(!road.some(p=>Math.abs((x-p.x)*p.tx+(z-p.z)*p.tz)<12&&Math.abs((x-p.x)*p.tz-(z-p.z)*p.tx)<p.w+4))keep.push(a,b,c);}g.setIndex(keep);}let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.name='Solid rocky riverbank '+side;group.add(m);
 }
 let bottom=rows[0],fv=[],fu=[],fi=[],M=28,K=24,fallRun=0;
 for(let i=0;i<=M;i++){let f=i/M,q=cascade.fall[i];if(i){let p=cascade.fall[i-1];fallRun+=Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z);}for(let j=0;j<=K;j++){let l=j/K*2-1,flutter=Math.sin(j*.83+i*.52)*.65*Math.sin(Math.PI*f),x=q.x+l*q.w*q.nx-flutter*q.nz,z=q.z+l*q.w*q.nz+flutter*q.nx;let y=q.y+.65;fv.push(x,y,z);fu.push(j/K,fallRun/100);if(i&&j){let a=(i-1)*(K+1)+j-1,b=a+K+1;fi.push(a,b,a+1,a+1,b,b+1);}}}
 sheet('Near-vertical free-falling waterfall curtain',fv,fu,fi,material(true));
 // Upper rapids and rock banks sit next to the road, not across or beneath it.
 let up=cascade.upper,grid=host.userData.fujiOpenTerrain1218,uv2=[],v2=[],ix2=[],S=24;
 for(let i=0;i<up.length;i++){let q=up[i];for(let j=0;j<=S;j++){let f=j/S,l=f*2-1,x=q.x+q.nx*l*q.w,z=q.z+q.nz*l*q.w,actual=terrainSample1218(grid,x,z),y=q.y+.65;v2.push(x,y,z);uv2.push(f,-q.d/90);if(i&&j){let a=(i-1)*(S+1)+j-1,b=a+S+1;ix2.push(a,b,a+1,a+1,b,b+1);}}}
 sheet('Upstream mountain rapids beside road',v2,uv2,ix2,material(false));
 for(let side of [-1,1]){let vv=[],ii=[],cc=[],R=4;for(let i=0;i<up.length;i++){let q=up[i];for(let j=0;j<R;j++){let off=[0,5,14,30][j],x=q.x+side*q.nx*(q.w+off),z=q.z+side*q.nz*(q.w+off),actual=terrainSample1218(grid,x,z)??ground(x,z).y;
 let y=j===3?actual-.3:Math.max(actual+.15,q.y+[1.1,7,9,0][j]);vv.push(x,y,z);let c=new T.Color(0x514b49).lerp(new T.Color(0x8a8278),.4+.22*Math.sin(i*.72+j*1.6));cc.push(c.r,c.g,c.b);if(i&&j){let a=(i-1)*R+j-1,b=a+R;ii.push(a,b,a+1,a+1,b,b+1);}}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vv,3));g.setAttribute('color',new T.Float32BufferAttribute(cc,3));g.setIndex(ii);g.computeVertexNormals();let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.name='Upper rapids rock bank '+side;group.add(m);}
 // A few rocks inside the rapids break the current, without touching the road.
 let rockGeo=new T.IcosahedronGeometry(1,0),rockMat=new T.MeshLambertMaterial({color:0x716963}),rocks=new T.InstancedMesh(rockGeo,rockMat,Math.floor(up.length/5)),o=new T.Object3D();
 for(let i=0;i<rocks.count;i++){let q=up[Math.min(up.length-2,i*5+3)],l=Math.sin(i*2.7)*q.w*.58;o.position.set(q.x+q.nx*l,q.y-1,q.z+q.nz*l);o.scale.set(6+3*Math.sin(i*1.8)**2,5+2*Math.cos(i*2.1)**2,7+2*Math.cos(i)**2);o.rotation.set(.2*Math.sin(i),i*1.9,.15*Math.cos(i));o.updateMatrix();rocks.setMatrixAt(i,o.matrix);}rocks.instanceMatrix.needsUpdate=true;rocks.name='Upstream rapid boulders';group.add(rocks);
 let positions=[],params=[],sizes=[],seed=1265,rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 function splash(x,y,z,rx,rz,count,power){for(let i=0;i<count;i++){let a=rnd()*6.283,r=Math.sqrt(rnd());positions.push(x+Math.cos(a)*rx*r,y,z+Math.sin(a)*rz*r);params.push(rnd(),rnd()*6.283,power*(.50+rnd()*.72),.8+rnd()*1.7);sizes.push(1+rnd()*3);}}
 splash(bottom.x,bottom.y,bottom.z,55,26,420,17);
 let k=titan.q,s=titan.s,flightGap=k.y-cascade.pool;
 // Titan is hidden for drive testing: keep the natural waterfall, not the foot splash.
 // Tall spray on both sides: the outside edges reach the flight corridor.
 // No artificial titan-side spray during the driving-only test.
 let mouth=rows.at(-2);splash(mouth.x,sea+.4,mouth.z,37,22,150,18);
 for(let i=2;i<up.length;i+=5){let q=up[i];splash(q.x,q.y,q.z,Math.min(12,q.w*.55),8,12,11);}
 for(let i=6;i<rows.length-6;i+=6){let p=rows[i];splash(p.x,p.y,p.z,p.w*.88,8,22,20);}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('spray',new T.Float32BufferAttribute(params,4));geo.setAttribute('droplet',new T.Float32BufferAttribute(sizes,1));
 let n=32,pixels=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let k=(y*n+x)*4,r=Math.hypot((x+.5)/n*2-1,(y+.5)/n*2-1);pixels[k]=238;pixels[k+1]=250;pixels[k+2]=255;pixels[k+3]=Math.round(235*Math.pow(Math.max(0,1-r),1.25));}
 let tex=new T.DataTexture(pixels,n,n,T.RGBAFormat);tex.needsUpdate=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;
 let mat=new T.PointsMaterial({color:0xffffff,map:tex,size:4.2,opacity:.30,transparent:true,depthWrite:false,sizeAttenuation:true,fog:false});
 let spray=new T.Points(geo,mat);spray.name='Waterfall impact and Godzilla foot spray';spray.frustumCulled=false;
 let lastFrame=-1;function animate(){let t=time(),frame=Math.floor(t*24);if(frame===lastFrame)return;lastFrame=frame;let a=geo.attributes.position;for(let i=0;i<sizes.length;i++){let p=i*4,k=i*3,f=(t/params[p+3]+params[p])%1,angle=params[p+1],power=params[p+2];a.setXYZ(i,positions[k]+Math.cos(angle)*power*f*.9,positions[k+1]+Math.sin(f*Math.PI)*power*.70+.5,positions[k+2]+Math.sin(angle)*power*f*.9);}a.needsUpdate=true;}
 animate();spray.onBeforeRender=animate;group.add(spray);
 let mistGeo=new T.BufferGeometry(),mistN=Math.ceil(sizes.length/2),mistPos=new Float32Array(mistN*3);mistGeo.setAttribute('position',new T.BufferAttribute(mistPos,3));
 let mist=new T.Points(mistGeo,new T.PointsMaterial({color:0xe9f9ff,map:tex,size:19,opacity:.15,transparent:true,depthWrite:false,sizeAttenuation:true,fog:false}));mist.name='Tall soft waterfall spray mist';mist.frustumCulled=false;
 function mistFrame(){animate();let a=geo.attributes.position,b=mistGeo.attributes.position;for(let i=0;i<mistN;i++){let j=Math.min(i*4,a.count-1);b.setXYZ(i,a.getX(j),a.getY(j)+.8,a.getZ(j));}b.needsUpdate=true;}mistFrame();mist.onBeforeRender=mistFrame;group.add(mist);
 host.userData.fujiCascade1263={waterfallHeight:source.y-bottom.y,upstreamRows:up.length,upstreamLength:up.at(-1).d,riverRows:rows.length,sprayCount:sizes.length,mistCount:mistN,pool:cascade.pool,waistHeight:titan.floor-3+titan.s*4.38,mouth:{x:mouth.x,y:mouth.y,z:mouth.z}};
}

function flowerMatrix1342(state,p,flat){let o=state.dummy;o.position.set(p[0],p[1],p[2]);o.rotation.set(0,p[4],0);o.scale.set(p[3],p[3]*(flat?.035:(p[5]??.5)),p[3]);o.updateMatrix();return o.matrix;}
function flowerReset1342(host){let s=host.userData.fujiFlowers1342;if(!s)return;for(let p of s.flattened){p.flat=false;p.mesh.setMatrixAt(p.index,flowerMatrix1342(s,p.row,false));p.mesh.instanceMatrix.needsUpdate=true;}s.flattened.length=0;s.ctx.clearRect(0,0,s.canvas.width,s.canvas.height);s.tex.needsUpdate=true;s.dirty=false;s.particles.length=0;s.particleCursor=0;s.geo.setDrawRange(0,0);}
function flowerDrive1342(host,c,px,pz,dt){let s=host.userData.fujiFlowers1342;if(!s||c.fujiWaterHover1234||c.waterRun1234||c.lap<0||c.v<3||(c.hop||0)>2.8)return;
 let x=c.x,z=c.z;if(x<s.minX||x>s.maxX||z<s.minZ||z>s.maxZ)return;let dx=x-px,dz=z-pz,L2=dx*dx+dz*dz;if(L2<.0004||L2>144)return;
 let q=fieldInfo1219(s.field,x,z),inMeadow=!!(q?.green&&q.signed<=1&&q.road.d>q.width+1);if(!inMeadow&&!c.fujiTrail1217)return;let ground=q?.height??terrainSample1218(s.grid,x,z);if(!Number.isFinite(ground)||(!inMeadow&&Math.abs(c.y-ground)>12))return;
 let touched=false,newHits=0,rad=5.1,loX=Math.floor((Math.min(x,px)-rad)/6),hiX=Math.floor((Math.max(x,px)+rad)/6),loZ=Math.floor((Math.min(z,pz)-rad)/6),hiZ=Math.floor((Math.max(z,pz)+rad)/6);
 for(let gz=loZ;gz<=hiZ;gz++)for(let gx=loX;gx<=hiX;gx++)for(let p of s.hash.get(gx+':'+gz)||[]){let a=p.row,f=Math.max(0,Math.min(1,((a[0]-px)*dx+(a[2]-pz)*dz)/L2)),ox=a[0]-px-f*dx,oz=a[2]-pz-f*dz;if(ox*ox+oz*oz>rad*rad)continue;touched=true;if(p.flat)continue;p.flat=true;s.flattened.push(p);p.mesh.setMatrixAt(p.index,flowerMatrix1342(s,a,true));p.mesh.instanceMatrix.needsUpdate=true;newHits++;

 }
 if(touched||inMeadow){
 let len=Math.sqrt(L2),fx=dx/len,fz=dz/len,nx=-fz,nz=fx,speed=Math.min(125,Math.max(c.v,len/Math.max(dt,.008)));
 let carry=(c.flowerCarry1347||0)+len*(c.isBot?1.8:newHits?26:14),amount=Math.min(c.isBot?10:80,Math.floor(carry));c.flowerCarry1347=carry-Math.floor(carry);
 for(let j=0;j<amount;j++){if(c.isBot&&s.particles.length>=480)break;if(s.particles.length>=1800){if(c.isBot)break;let i=s.particleCursor++%s.particles.length;s.particles[i]=s.particles[s.particles.length-1];s.particles.pop();}
 // Two ground-origin streams: low outward tire spray and a front-wheel plume that arcs over the cockpit.
 let over=Math.random()<(c.isBot?.23:.58),side=Math.random()<.5?-1:1,spread=side*(1.0+Math.random()*1.15),along=Math.random(),offset=over?3.2+Math.random()*2.0:-(.3+Math.random()*2.7),xx=x-dx*along+fx*offset+nx*spread,zz=z-dz*along+fz*offset+nz*spread,base=terrainSample1218(s.grid,xx,zz);
 if(!Number.isFinite(base))base=c.y;
 base=Math.max(c.y-.3,Math.min(c.y+.65,base));
 // Slower than the car, so the lifted petals sweep over its nose and cockpit, then trail behind it.
 let forward=over?Math.max(0,speed-(8+Math.random()*7)):speed*(.23+Math.random()*.38),out=over?-side*(3.0+Math.random()*3.5):side*(1.5+Math.random()*6.5),white=Math.random()<.5;
 s.particles.push({x:xx,y:base+.32+Math.random()*.4,z:zz,vx:fx*forward+nx*out,vy:over?14+Math.random()*6:4+Math.random()*8.5,vz:fz*forward+nz*out,age:0,life:over?.80+Math.random()*.40:.42+Math.random()*.55,seed:Math.random(),white,drag:over?.32:1.05,angle:Math.random()*6.28,spin:(Math.random()-.5)*8,size:.40+Math.random()*.85});}
 }
 if(touched||inMeadow){let len=Math.sqrt(L2),nx=-dz/len,nz=dx/len,ctx=s.ctx;ctx.strokeStyle='rgba(255,255,255,0.95)';ctx.lineCap='round';ctx.lineWidth=2.6*s.sx;for(let side of [-1,1]){let off=side*1.35;ctx.beginPath();ctx.moveTo((px+nx*off-s.minX)*s.sx,(pz+nz*off-s.minZ)*s.sz);ctx.lineTo((x+nx*off-s.minX)*s.sx,(z+nz*off-s.minZ)*s.sz);ctx.stroke();}s.dirty=true;}
}
function flowerFrame1342(host,dt){let s=host.userData.fujiFlowers1342;if(!s)return;dt=Math.min(.05,Math.max(0,dt||0));s.upload+=dt;if(s.dirty&&s.upload>=.10){s.tex.needsUpdate=true;s.upload=0;s.dirty=false;}let p=s.geo.attributes.position,col=s.geo.attributes.color,style=s.geo.attributes.petalStyle,j=0;for(let i=s.particles.length-1;i>=0;i--){let q=s.particles[i];q.age+=dt;if(q.age>=q.life){s.particles[i]=s.particles[s.particles.length-1];s.particles.pop();continue;}q.x+=q.vx*dt;q.z+=q.vz*dt;q.y+=q.vy*dt;q.vy-=18*dt;q.vx*=Math.exp(-q.drag*dt);q.vz*=Math.exp(-q.drag*dt);p.setXYZ(j,q.x,q.y,q.z);let f=.76+.24*q.seed;if(q.white)col.setXYZ(j,f,f*.97,f*.92);else col.setXYZ(j,(.57+.20*q.seed)*f,(.42+.18*q.seed)*f,(.70+.20*q.seed)*f);style.setXYZ(j,q.size*(.65+.35*Math.abs(Math.cos(q.age*q.spin))),q.angle+q.age*q.spin,Math.min(1,q.age*24,(q.life-q.age)*6));j++;}s.geo.setDrawRange(0,j);if(j){p.needsUpdate=col.needsUpdate=style.needsUpdate=true;}}
function cullInstances1329(T,host,cam,budget=1){let q=host.userData.fujiInstanceCull1329;if(!q)return;cam.updateMatrixWorld(true);q.matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);q.frustum.setFromProjectionMatrix(q.matrix);for(let b of q.batches){let d=cam.position.distanceTo(b.sphere.center)-b.sphere.radius,range=b.range*(budget<.78?.76:1);b.object.visible=q.frustum.intersectsSphere(b.sphere)&&d<range+(b.object.visible?45:0);let flower=b.object.userData.fujiFlowerLOD1340;if(flower&&b.object.visible){let limit=budget<.78?38:65;b.object.geometry=d>limit+(b.object.geometry===flower.low?-15:15)?flower.low:flower.high;}let lod=b.object.userData.fujiSakuraLOD1330;if(lod&&b.object.visible){let limit=budget<.78?175:270,low=d>limit+(lod.crown.geometry===lod.low?-25:25);lod.crown.geometry=low?lod.low:lod.high;}}}
function environment(T,host,input){host.userData.fujiInstanceCull1329={matrix:new T.Matrix4(),frustum:new T.Frustum(),batches:[]};let pts=withoutTunnel1227({points:input}).points,last=pts.at(-1),first=pts[0];if(Math.hypot(last.x-first.x,last.z-first.z)<.01)pts.pop();let n=pts.length,seed=1200,rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},cl=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=[0],normal=[];for(let i=0;i<n;i++){let a=pts[(i+n-1)%n],b=pts[(i+1)%n],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;normal.push([-dz/L,dx/L]);if(i)dist[i]=dist[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z);}
// Summit-only cleanup: use distance from the grid, not a global altitude rule.
let summitStart=Math.round((pts[0].finish782??25)*n/600),summitD=dist[summitStart]||0;host.userData.fujiStartLight1343={x:pts[summitStart].x,z:pts[summitStart].z,y:pts[summitStart].y};function summitZone1323(i){i=(i+n)%n;let d=dist[i]-summitD;if(i>=570)d-=dist[n-1]+Math.hypot(pts[n-1].x-pts[0].x,pts[n-1].z-pts[0].z);if(d< -260)return 0;let a=cl((d+260)/100,0,1),b=cl((850-d)/270,0,1);return a*a*(3-2*a)*b*b*(3-2*b);}
let waterDetour1234=waterPlan1234(T,pts),quarry1260=quarryRange1260(T,pts,waterDetour1234),inQuarry1260=i=>quarryRoad1260(quarry1260,i);delete host.userData.fujiWater1234;let pierSamples1234=waterDetour1234?waterDetour1234.samples.filter(p=>p.phase!==1).map(p=>({...p,y:deckHeight1242(waterDetour1234,p,p.d)})):[];function pierClear1234(x,z,pad=0){return pierSamples1234.every(p=>Math.hypot(x-p.x,z-p.z)>p.w+pad);}let trails1217=openZones1218(pts),field1219=uphillField1219(pts,Math.round(pts[0].fujiEnd1200??339));function point(i,l,h){i=(i+n)%n;let p=pts[i],q=normal[i];l*=((p.w||14)/14);return [p.x+q[0]*l,p.y+(p.b||0)*l+h,p.z+q[1]*l];}
function mesh(v,ix,mat){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();let m=new T.Mesh(g,mat);host.add(m);return m;}
function pierMouth1255(i,l){if(!waterDetour1234||normal[i%n][1]*l<=0)return false;let q=point(i,l,0);return pierSamples1234.some(p=>p.phase===0&&p.d>5&&Math.hypot(q[0]-p.x,q[2]-p.z)<p.w+2);}
function trailOpening1217(i,l){if(waterDetour1234&&normal[i%n][1]*l>0){let q=point(i,l,0);if(!pierClear1234(q[0],q[2],3))return true;}if(i>=field1219.bottom)return true;if(i<350||i>540)return false;let p=point(i,l,0);return trails1217.some(zone=>{if(i<zone.a-1||i>zone.b+1)return false;let q=meadowInfo1218(zone,p[0],p[2]);return !!q&&q.allowed;});}
let airEnd1214=cl(Math.round(pts[0].fujiEnd1200??route(T).points[0].fujiEnd1200),2,n-3),airStart1214=cl(Math.round((pts[0].finish782??25)*n/600),0,n-1);let airRoad1214=i=>inQuarry1260(i)||flightGap1214(i,n,airEnd1214,airStart1214);function strip(l0,l1,h,col,cond=()=>true,opacity=1){let v=[],ix=[],paint=false;for(let i=0;i<n;i++){if(pts[(i+1)%n].editGap735||airRoad1214(i)||!cond(i)||pts[i].fujiJump1207||pts[(i+1)%n].fujiJump1207)continue;let lat=(l,j)=>typeof l==='function'?l(j):l,a=lat(l0,i),b=lat(l1,i),c=lat(l0,i+1),d=lat(l1,i+1);
 if(Math.max(Math.abs(a),Math.abs(b),Math.abs(c),Math.abs(d))<=14){paint=true;roadDecal1316([[i,a],[i+1,c],[i+1,d],[i,b]],point,n,opacity<1?.095:.18,v,ix);}
 else{let k=v.length/3;for(let j of [i,i+1])for(let l of [l0,l1])v.push(...point(j,lat(l,j),h));ix.push(k,k+1,k+2,k+1,k+3,k+2);}
 }let mat=new T.MeshLambertMaterial({color:col,side:T.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity===1,polygonOffset:paint,polygonOffsetFactor:paint?-3:0,polygonOffsetUnits:paint?-4:0});let m=mesh(v,ix,mat);if(paint)m.name=opacity<1?'Fuji surface-conforming tyre marks':'Fuji surface-conforming road paint';return m;}
function guardrail1322(side){let v=[],ix=[];for(let i=0;i<n;i++){let k=(i+1)%n;if(pts[k].editGap735||airRoad1214(i)||pts[i].fujiJump1207||pts[k].fujiJump1207||trailOpening1217(i,side*15.65)||trailOpening1217(k,side*15.65))continue;let base=v.length/3;for(let j of [i,k])for(let [off,y] of [[15.48,1.05],[15.48,1.85],[15.82,1.85],[15.82,1.05]])v.push(...point(j,side*off,y));for(let l=0;l<4;l++){let m=(l+1)%4;ix.push(base+l,base+4+l,base+m,base+m,base+4+l,base+4+m);}}
 let m=mesh(v,ix,new T.MeshLambertMaterial({color:0xb4bdc1,side:T.DoubleSide}));m.name='Visible continuous downhill guardrail';}
for(let s of [-1,1]){strip(s*14,s*15.25,.14,0x9b3632,i=>i%2===0&&!pierMouth1255(i,s*14.5)&&!pierMouth1255(i+1,s*14.5));strip(s*14,s*15.25,.14,0xe8e5de,i=>i%2===1&&!pierMouth1255(i,s*14.5)&&!pierMouth1255(i+1,s*14.5));strip(s*16.1,s*18.6,-.12,0x777566,i=>i<field1219.bottom);guardrail1322(s);for(let k=0;k<4;k++){let off=s*(2.5+k*1.5),line=i=>off+2.6*Math.sin(i*.081+k*.21)+.52*Math.sin(i*.23);strip(i=>line(i)-.27,i=>line(i)+.27,.052,0x0b0d10,i=>Math.sin(i*.045+k)>.10,.60);}}
let minX=Math.min(...pts.map(p=>p.x))-370,maxX=Math.max(...pts.map(p=>p.x))+370,minZ=Math.min(...pts.map(p=>p.z))-380,maxZ=Math.max(...pts.map(p=>p.z))+420;
function nearest(x,z){let d=Infinity,y=0,lat=0,bank=0,idx=0,width=14;for(let i=0;i<n;i++){let p=pts[i],q=pts[(i+1)%n],dx=q.x-p.x,dz=q.z-p.z,L=dx*dx+dz*dz||1,f=cl(((x-p.x)*dx+(z-p.z)*dz)/L,0,1),ax=x-p.x-dx*f,az=z-p.z-dz*f,dd=ax*ax+az*az;if(dd<d){d=dd;idx=i;width=(p.w||14)*(1-f)+(q.w||14)*f;y=p.y+(q.y-p.y)*f;lat=(ax*-dz+az*dx)/Math.sqrt(L);bank=(p.b||0)*(1-f)+(q.b||0)*f;}}return {d:Math.sqrt(d),y,lat,bank,idx,width};}
// Hand-shaped mountain spines corresponding to the marked outer edges and central divide.
 // Heights taper toward the lake. All ribs are outside protected road/gravel footprints.
 const ridges1221=[
 [[-525,-155,740],[-585,100,690],[-510,340,585],[-450,600,480],[-420,850,360],[-430,1120,220],[-390,1430,105]],
 [[-470,-300,730],[-190,-365,760],[125,-355,770],[405,-280,730],[650,-180,655],[890,0,610],[965,300,540],[985,600,455],[990,900,360],[910,1170,270],[805,1470,135]],
 [[-260,-90,715],[30,95,680],[265,295,615],[320,520,510],[330,735,405],[325,960,300],[285,1190,205],[210,1400,105]]
 ].map(row=>row.map(([x,z,y])=>({x:x*.91,z:z*.91,y:56+(y-56)*1.12})));
 function ridgeHeight1221(x,z){let y=-1e9,w=0;for(let j=0;j<ridges1221.length;j++){let row=ridges1221[j],sigma=j===2?95:125;for(let i=1;i<row.length;i++){let p=row[i-1],q=row[i],dx=q.x-p.x,dz=q.z-p.z,t=cl(((x-p.x)*dx+(z-p.z)*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(x-p.x-dx*t,z-p.z-dz*t),f=Math.exp(-.5*(d/sigma)**2);if(f>w){w=f;y=p.y+(q.y-p.y)*t;}}}return {y,w};}
 // Lakeside village follows the actual edited road, never the default sample indices.
const low1229=Math.min(...pts.map(p=>p.y)),front1229=Math.max(...pts.map(p=>p.z)),lowRoad1229=pts.filter(p=>p.y<low1229+95&&p.z>front1229-330);
const village1229=[],shore1229=[],waterY1229=low1229-4;
let left1229=Math.min(...lowRoad1229.map(p=>p.x)),right1229=Math.max(...lowRoad1229.map(p=>p.x));
if(!Number.isFinite(left1229)||right1229-left1229<90){left1229=Math.min(...pts.map(p=>p.x));right1229=Math.max(...pts.map(p=>p.x));}
let shoreLeft1229=left1229-150,shoreRight1229=right1229+150,shoreCount1229=Math.max(24,Math.ceil((shoreRight1229-shoreLeft1229)/7));
for(let j=0;j<=shoreCount1229;j++){
 let x=shoreLeft1229+(shoreRight1229-shoreLeft1229)*j/shoreCount1229,edge=-Infinity;
 // Envelope of the road, including its full width and the open uphill gravel shoulders.
 for(let i=0;i<n;i++){let p=pts[i],q=pts[(i+1)%n],dx=q.x-p.x,dz=q.z-p.z,steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/7));for(let k=0;k<=steps;k++){let t=k/steps,xx=p.x+dx*t,zz=p.z+dz*t,w=(p.w||14)*(1-t)+(q.w||14)*t,pad=i>=field1219.bottom&&i<field1219.end?45:24,reach=w+pad,dd=x-xx;if(Math.abs(dd)<reach)edge=Math.max(edge,zz+Math.sqrt(reach*reach-dd*dd));}}
 let fade=fs1214((x-left1229+150)/150)*fs1214((right1229+150-x)/150);
 if(!Number.isFinite(edge))edge=front1229+100;
 edge=Math.max(edge,front1229-260);let z=edge+(1-fade)*130;
 // Ensure the water and its retaining bank stay outside all drivable gravel.
 for(let k=0;k<16;k++){let q=fieldInfo1219(field1219,x,z);if(!q||q.signed>12)break;z+=12;}
 shore1229.push({x,z});
}
function shoreZ1229(x){if(x<shoreLeft1229||x>shoreRight1229)return null;let f=(x-shoreLeft1229)/(shoreRight1229-shoreLeft1229)*shoreCount1229,i=Math.min(shoreCount1229-1,Math.floor(f));return shore1229[i].z+(shore1229[i+1].z-shore1229[i].z)*(f-i);}
function wet1229(x,z,margin=0){let s=shoreZ1229(x);return s!==null&&z>s-margin;}
function houseClear1229(x,z,rx,rz){if(!pierClear1234(x,z,Math.max(rx,rz)+3))return false;for(let dx of [-rx,0,rx])for(let dz of [-rz,0,rz]){let xx=x+dx,zz=z+dz,p=nearest(xx,zz),q=fieldInfo1219(field1219,xx,zz);if(p.d<p.width+5||q&&q.signed<5||wet1229(xx,zz,14))return false;}return true;}
let seed1229=1229,vr=()=>{seed1229=(Math.imul(seed1229,1664525)+1013904223)>>>0;return seed1229/4294967296;};
let lastHouse1229=-1e9;
for(let i=0;i<n;i++){
 let p=pts[i],s=shoreZ1229(p.x);if(s===null||p.y>low1229+88||p.z<front1229-310||s-p.z>105||dist[i]-lastHouse1229<23)continue;
 let a=normal[i],side=a[1]>0?-1:1,angle=Math.atan2(-a[0]*side,-a[1]*side),width=17+vr()*9,depth=12+vr()*7;
 for(let row=0;row<2;row++){for(let off of [p.w+17+row*25,p.w+25+row*25,p.w+42+row*25]){let x=p.x+a[0]*side*off,z=p.z+a[1]*side*off,radius=Math.hypot(width,depth)*.5+3;if(!houseClear1229(x,z,radius,radius)||village1229.some(h=>Math.hypot(x-h.x,z-h.z)<(h.radius+radius)*.79))continue;
 village1229.push({x,z,y:p.y-.55,w:width,d:depth,h:7+vr()*3,angle,radius,story:vr()>.38?2:1,variant:Math.floor(vr()*5),row});lastHouse1229=dist[i];break;}}
}

 // Landmark on the driver's left, just beyond the first right-hand bend.
 // Its local plateau is blended into scenery only, never into the asphalt or kerbs.
 let temple1244=null;
 if(n>70){
  let i=52,p=pts[i],a=pts[i-2],b=pts[i+2],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;
  let oldX=p.x+dz/L*103+dx/L*15,oldZ=p.z-dx/L*103+dz/L*15;
  // Move forward along the original temple facade toward the marked summit shoulder.
  let x=oldX+dx/L*110-dz/L*12,z=oldZ+dz/L*110+dx/L*12,q=nearest(x,z);
  // Preserve clearance even on a locally edited version of the route.
  if(q.d<q.width+63){for(let k=0;k<8&&q.d<q.width+63;k++){x+=dz/L*8;z-=dx/L*8;q=nearest(x,z);}}
  if(q.d>q.width+53)temple1244={x,z,y:Math.min(p.y-16,q.y-18),angle:Math.atan2(-dz,dx),i,oldX,oldZ};
 }
 // The original stays in place. Two copies occupy the marked summit shoulder locations.
 let temples1246=temple1244?[temple1244]:[];
 if(temple1244){let t=temple1244,ca=Math.cos(t.angle),sa=Math.sin(t.angle);for(let [u,v] of [[-98,12]]){let x=t.x+ca*u+sa*v,z=t.z-sa*u+ca*v,q=nearest(x,z);for(let k=0;k<8&&q.d-q.width<60;k++){x-=sa*5;z-=ca*5;q=nearest(x,z);}if(q.d-q.width>=53&&temples1246.every(o=>Math.hypot(x-o.x,z-o.z)>80))temples1246.push({x,z,y:q.y-18,angle:t.angle,i:q.idx});}}
 // Move only the start-side pagoda into the air over the first hairpin.
 if(temple1244&&n>70){let i=Math.max(4,Math.min(n-4,Math.round(pts[0].finish782??25)+13)),p=pts[i],a=pts[i-2],b=pts[i+2],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;
 // Match the blue circle on the valley side of the two stationary pagodas.
 let x=temple1244.x-168,z=temple1244.z+52;
 let y=temples1246.reduce((sum,t)=>sum+t.y,0)/temples1246.length;
 temples1246.push({x,z,y,angle:Math.atan2(-dx,-dz),i,floating:true});}
 if(temple1244){let src=temples1246.find(t=>t.floating);if(src){let x=temple1244.x-125,z=temple1244.z+345,q=nearest(x,z);for(let k=0;k<12&&q.d-q.width<60;k++){x+=5;q=nearest(x,z);}temples1246.push({x,z,y:Math.max(q.y+65,src.y-135),angle:src.angle,i:q.idx,floating:true,copy:true});}}
 // Third airborne pagoda, on the outside of the downhill hairpin marked in the reference.
 if(temple1244&&n>130){let src=temples1246.find(t=>t.floating);if(src){let lo=Math.round(n*85/600),hi=Math.round(n*125/600),i=lo;for(let j=lo+1;j<=hi;j++)if(pts[j].x<pts[i].x)i=j;let p=pts[i],x=p.x-92,z=p.z+118,q=nearest(x,z);for(let k=0;k<18&&q.d-q.width<63;k++){x-=6;q=nearest(x,z);}if(q.d-q.width>=53&&temples1246.every(t=>Math.hypot(x-t.x,z-t.z)>105))temples1246.push({x,z,y:Math.max(q.y+16,p.y-22),angle:src.angle,i:q.idx,floating:true,copy:true});}}
 // Move the marked summit-side airborne temple across the outer bend; leave the other temples where they were.
 {let t=temples1246.find(t=>t.floating&&!t.copy);if(t){let x=-275,z=478,q=nearest(x,z);for(let k=0;k<18&&q.d-q.width<70;k++){z+=6;q=nearest(x,z);}if(q.d-q.width>=60&&temples1246.every(o=>o===t||Math.hypot(x-o.x,z-o.z)>120)){t.x=x;t.z=z;t.y=q.y+40;t.i=q.idx;}}}
 {let t=temples1246.filter(t=>t.floating).sort((a,b)=>a.x-b.x)[0];if(t){let x=-105,z=460,q=nearest(x,z);for(let k=0;k<8&&q.d-q.width<55;k++){x-=3;z+=2;q=nearest(x,z);}if(q.d-q.width>=55&&temples1246.every(o=>o===t||Math.hypot(x-o.x,z-o.z)>120)){t.x=x;t.z=z;t.y=q.y+24;t.i=q.idx;}}}
 function templeClear1244(x,z,r=0){return temples1246.every(t=>Math.hypot(x-t.x,z-t.z)>r+(t.floating?57:100))&&(!temple1244||Math.hypot(x-temple1244.oldX,z-temple1244.oldZ)>r+54);}

function originalLand1260(x,z){let p=nearest(x,z),d=p.d,u=cl((d-32-(p.width-14)*1.8)/92,0,1),a=u*u*(3-2*u),ridge=25+205*Math.pow(.5+.5*Math.sin(x*.009+z*.004),2)+155*Math.pow(.5+.5*Math.cos(z*.008-x*.006),3),mount=105*Math.sin(x*.0035-z*.002)*Math.sin(z*.0045),crag=16*Math.sin(x*.052+z*.031)+10*Math.sin(x*.113-z*.067)+5*Math.cos(z*.19+x*.08);let j=pts[0].jump1207||[-100,-99],u2=cl((p.idx-j[0]+2)/3,0,1)*cl((j[1]+2-p.idx)/3,0,1),ravine=55*u2*(1-cl((d-24)/65,0,1));let tunnel=(pts[0].tunnels1207||[]).some(([lo,hi])=>p.idx>=lo-2&&p.idx<=hi+2),base=p.y+p.bank*cl(p.lat,-p.width-2,p.width+2)-6,valley=fs1214((d-35)/240),outer=fs1214((d-95)/260),low=20+22*Math.sin(x*.006+z*.004)*Math.sin(z*.005),y=base+a*(ridge*.10+mount*.12+crag*.25)-ravine;if(!tunnel)y=y*(1-valley*.88)+low*valley*.88;y=y*(1-outer*.62)+low*outer*.62;let q=fieldInfo1219(field1219,x,z),forest=0,gravel=0,spine=ridgeHeight1221(x,z),safe=fs1214((d-p.width-21)/78),fieldSafe=q?fs1214((q.signed-8)/55):1,view=1-.78*fs1214((z-1160)/360),ridgeMask=spine.w*safe*fieldSafe*view;if(ridgeMask>.01){let target=spine.y+14*Math.sin(x*.043+z*.027)+9*Math.cos(z*.051-x*.04);y+=Math.max(0,target-y)*ridgeMask;}if(q&&q.signed<30&&p.idx>=field1219.bottom-3){let f=fs1214(1-Math.max(0,q.signed)/30),target=q.height-.72;if(q.road.d<q.width+3)target=q.roadY-.72;y=y*(1-f)+target*f;forest=f;gravel=fs1214((1-q.signed)/6);}let shore=shoreZ1229(x);if(shore!==null&&z>shore-16&&p.d>p.width+6&&(!q||q.signed>5)){let w=fs1214((z-shore+16)/20);y=y*(1-w)+(waterY1229-3)*w;}for(let h of village1229){let dd=Math.hypot(x-h.x,z-h.z);if(dd<h.radius+10&&p.d>p.width+5&&(!q||q.signed>4)){let f=fs1214((h.radius+10-dd)/10);y=y*(1-f)+(h.y-.7)*f;}}if(p.d>p.width+2)for(let q of pierSamples1234){let dd=Math.hypot(q.x-x,q.z-z);if(dd<q.w+9)y=Math.min(y,y*(1-fs1214((q.w+9-dd)/9))+(q.y-1.1)*fs1214((q.w+9-dd)/9));}if(temple1244){let t=temple1244,dd=Math.hypot(x-t.x,z-t.z),oldD=Math.hypot(x-t.oldX,z-t.oldZ),protect=fs1214((d-p.width-12)/25),flat=(1-fs1214((dd-46)/45))*protect,lower=(1-fs1214((dd-85)/75))*protect;let cap=t.y+Math.max(0,dd-55)*.055;y-=Math.max(0,y-cap)*lower;y=y*(1-flat)+t.y*flat;let oldLower=(1-fs1214((oldD-42)/60))*protect;y-=Math.max(0,y-(t.y+8+oldD*.08))*oldLower;}
 // Use the nearest temple's plateau so overlapping terrain fades never distort another podium.
 if(temples1246.length>1){let t=temples1246.reduce((best,o)=>Math.hypot(x-o.x,z-o.z)<Math.hypot(x-best.x,z-best.z)?o:best);if(t!==temple1244&&!t.floating){let dd=Math.hypot(x-t.x,z-t.z),protect=fs1214((d-p.width-9)/15),f=(1-fs1214((dd-41)/33))*protect;y=y*(1-f)+t.y*f;}}
 // Keep the floating platform at the same elevation as its neighbors, with an open ravine underneath.
 for(let t of temples1246){if(!t.floating)continue;let dd=Math.hypot(x-t.x,z-t.z),protect=fs1214((d-p.width-8)/12),cut=(1-fs1214((dd-49)/36))*protect;y-=Math.max(0,y-(t.y-82))*cut;}
 return {y,d,idx:p.idx,width:p.width,forest,gravel,ridgeMask};}
// Preserve the previously approved flight trajectory using the unmodified ground function.
let flight1260=waterDetour1234; // Keep only the original harbor water loop, no mountain river.
function quarryLand1263(x,z){
 let p=originalLand1260(x,z);if(!quarry1260)return p;
 let r=nearest(x,z),a=quarry1260.start,b=quarry1260.touch,weight=0;
 if(r.idx>=a&&r.idx<b){let entrance=fs1214((r.idx-a+1)/4),edge=1-fs1214((r.d-90)/100);weight=entrance*edge;}
 // Sharp drop on the approach side of the landing line, not under its retained road.
 let end=pts[b],prev=pts[b-1],next=pts[b+1],dx=next.x-prev.x,dz=next.z-prev.z,L=Math.hypot(dx,dz)||1,along=((x-end.x)*dx+(z-end.z)*dz)/L,lat=Math.abs((x-end.x)*(-dz)+(z-end.z)*dx)/L;
 if(r.idx>=b-5&&r.idx<=b+1&&lat<65&&along<0){weight=Math.max(weight,(1-fs1214((lat-35)/30))*fs1214(-along/7));}
 if(r.idx>=b&&r.d<r.width+9&&along>=0)weight=0;
 let bottom=waterDetour1234.waterY+19+Math.max(0,r.y-pts[a].y)*.38+10*Math.sin(x*.073+z*.051)+6*Math.cos(x*.17-z*.11);
 let y=p.y*(1-weight)+Math.min(p.y,bottom)*weight;return {...p,y,forest:p.forest*(1-weight),gravel:p.gravel*(1-weight),quarry:weight};
}
let cascade1263=cascadePlan1263(flight1260,quarryLand1263,shoreZ1229);
 if(cascade1263&&Number.isFinite(flight1260?.gravelStart1301)){
  let plan=flight1260,lo=plan.gravelStart1301,span=plan.land-lo,rows=cascade1263.rows.filter(r=>r.u>=0).slice().sort((a,b)=>a.u-b.u);
  plan.originalTitan1302=cascade1263.titan;
  function riverHeight(u){for(let i=1;i<rows.length;i++)if(u<=rows[i].u){let a=rows[i-1],b=rows[i],f=fcl1214((u-a.u)/Math.max(.0001,b.u-a.u));return a.y+(b.y-a.y)*f;}return rows.at(-1).y;}
  for(let p of plan.samples){if(p.d<lo||p.d>plan.land)continue;let u=(p.d-lo)/span,entry=fs1214(u/.13),exit=fs1214((1-u)/.24),old=p.y,target=riverHeight(u)+2.4; p.y=old+(Math.min(old,target)-old)*entry*exit;}
  plan.gravelLow1302=true;plan.mountainWater1303=true;
  plan.gravelRocks1302=[];
  for(let [u,side,radius] of [[.20,-1,10],[.32,1,13],[.44,-1,11],[.76,1,13],[.85,-1,10]]){
   let d=lo+span*u,q=sampleWater1234(plan,d);if(Math.abs(u-cascade1263.titan.u)<.115||q.w<radius*2+12)continue;
   let lane=side*Math.min(q.w-radius-5,Math.max(radius+2,q.w*.36)),p=sampleWater1234(plan,d,lane);plan.gravelRocks1302.push({d,lane,x:p.x,y:p.y,z:p.z,r:radius});
  }
 }
 smoothMountain1307(flight1260);
 // v1271: steep mountain gorge, with the largest wall on the marked positive-X bank.
 // Massive continuous rock shoulders on both sides of the kaiju basin.
 let caveSpine1284=cascade1263?Array.from({length:25},(_,i)=>{let u=cascade1263.titan.u-.23+i*.39/24;return sampleWater1234(flight1260,flight1260.lakeLand+(flight1260.land-flight1260.lakeLand)*u);}):[];
 function caveWalls1284(p,x,z){if(!cascade1263)return p;let q=null,best=Infinity;for(let a of caveSpine1284){let d=Math.hypot(x-a.x,z-a.z);if(d<best){best=d;q=a;}}if(!q)return p;let lat=Math.abs((x-q.x)*q.tz-(z-q.z)*q.tx),along=Math.abs((x-q.x)*q.tx+(z-q.z)*q.tz),inner=q.w+12,outer=inner+105,mask=fs1214((lat-inner)/38)*(1-fs1214((lat-outer)/85))*(1-fs1214((along-20)/85));let nr=nearest(x,z),road=fs1214((nr.d-nr.width-22)/45)*fs1214((cascade1263.clearance(x,z)-22)/45),fall=cascade1263.fallBed(x,z),river=cascade1263.channel(x,z);mask*=road*(fall?fs1214((fall.edge-12)/42):1)*(river?fs1214((river.edge-8)/35):1);let rough=19*Math.sin(x*.027+z*.019)+12*Math.cos(x*.053-z*.039),target=q.y+155+rough;let lift=Math.max(0,target-p.y)*mask;return {...p,y:p.y+lift,forest:p.forest*(1-mask),gravel:p.gravel*(1-mask),quarry:Math.max(p.quarry||0,mask)};}
 function gorge1271(p,x,z,r,fall){
  if(!cascade1263||!r&&!fall)return p;
  let n=nearest(x,z),roadSafe=inQuarry1260(n.idx)?1:fs1214((n.d-n.width-12)/32),clear=fs1214((cascade1263.clearance(x,z)-10)/30);
  if(roadSafe*clear<.001)return p;
  let q=r||fall,e=q.edge;if(e<1)return p;
  let right=x>=q.cx,coast=r?fs1214((r.u-.075)/.19):1,upper=r?fs1214((r.u-.35)/.24):1,oldWall=1-fs1214((e-67)/85),broadWall=1-fs1214((e-164)/100),wall=fs1214((e-2)/24)*(oldWall+(broadWall-oldWall)*upper)*coast*roadSafe*clear;
  if(wall<.001)return p;
  let flight=flight1260,lo=flight.lakeLand,hi=flight.land,near=Infinity,flightY=Infinity;
  if(r){let q0=sampleWater1234(flight,lo+(hi-lo)*fcl1214(r.u));near=Math.hypot(x-q0.x,z-q0.z);flightY=q0.y;}
  else{for(let u=.75;u<=1.001;u+=.05){let q0=sampleWater1234(flight,lo+(hi-lo)*Math.min(1,u)),d=Math.hypot(x-q0.x,z-q0.z);if(d<near){near=d;flightY=q0.y;}}}
  let safe=fs1214((near-38)/35),height=right?126:72,rough=(7*Math.sin(x*.044+z*.035)+5*Math.cos(z*.077-x*.031));
  // Fill the rear quarry depression with a broad continuous mountain shoulder, rather than a detached narrow ridge.
  let shoulder=upper*fs1214((e-23)/38),natural=originalLand1260(x,z).y;
  let target=Math.max(q.y+height+rough,natural-5*shoulder);
  target=Math.max(target,q.y+height+shoulder*36+rough*.5);
  if(near<95)target=Math.min(target,flightY-19+(near-38)*1.25);
  let lift=Math.max(0,target-p.y)*wall*safe;
  if(lift<.01)return p;
  return {...p,y:p.y+lift,forest:p.forest*(1-wall),gravel:p.gravel*(1-wall),quarry:Math.max(p.quarry||0,wall)};
 }
 function landBefore1273(x,z){
 let p=quarryLand1263(x,z),up=cascade1263?.upstream(x,z),r=cascade1263?.channel(x,z),fall=cascade1263?.fallBed(x,z);if(fall&&fall.edge<30&&cascade1263.clearance(x,z)>9&&!up&&!r){let f=1-fs1214((fall.edge-2)/23);p={...p,y:p.y+(Math.min(p.y,fall.y-13)-p.y)*f,forest:p.forest*(1-f),gravel:p.gravel*(1-f),quarry:Math.max(p.quarry||0,f)};}
 if(up||r){let n=nearest(x,z);if(!inQuarry1260(n.idx)&&n.d<n.width+8)return p;}
 if(up){let n=nearest(x,z),safe=fs1214((n.d-n.width-7)/14);
  let edge=up.edge,weight=(1-fs1214((edge-4)/37))*safe,target=edge<0?up.y-9:up.y+4+8*fs1214(edge/20);
  let y=p.y+(target-p.y)*weight;let result={...p,y,forest:p.forest*(1-weight),gravel:p.gravel*(1-weight),quarry:Math.max(p.quarry||0,weight*.85),river:edge<0?weight:0};return edge>16?gorge1271(result,x,z,r,fall):result;
 }
 if(!r)return gorge1271(p,x,z,null,fall);
 let y=p.y+(Math.min(p.y,r.y-16)-p.y)*r.weight;
 // Raise both banks to the river, with a solid bed below it; retain active roads.
 let n=nearest(x,z),protectedRoad=!inQuarry1260(n.idx)&&n.d<n.width+16,coast=fs1214((r.u-.045)/.14);
 if(!protectedRoad&&coast>0){
  let bank=(1-fs1214((Math.abs(r.edge)-9)/78))*coast,rough=4*Math.sin(x*.071+z*.047)+3*Math.cos(z*.12-x*.035);
  let target=r.y+(r.edge<0?-13+fs1214((r.edge+14)/14)*12:4+12*fs1214(r.edge/20))+rough*fs1214(Math.max(0,r.edge)/18);
  if(r.edge< -14)target=r.y-14;
  let fill=r.edge<0?coast:bank;
  y=Math.max(y,p.y+(target-p.y)*fill);
  if(r.edge<0)y=Math.min(y,r.y-1);
 }
 let rock=(1-fs1214((r.edge-8)/75))*coast;
 return gorge1271({...p,y,forest:p.forest*(1-Math.max(r.weight,rock)),gravel:p.gravel*(1-Math.max(r.weight,rock)),river:r.weight,quarry:Math.max(p.quarry||0,rock)},x,z,r,fall);
}
 // Finish the terrain after all gorge shaping, so neither the waterfall nor the fixed hovering pagoda gets buried.
 function land(x,z){let p=landBefore1273(x,z),n=nearest(x,z),safe=inQuarry1260(n.idx)?1:fs1214((n.d-n.width-5)/14);if(cascade1263&&safe>0){let fall=cascade1263.fallBed(x,z);if(fall&&fall.edge<22&&cascade1263.clearance(x,z)>9){let f=(1-fs1214((fall.edge-2)/20))*safe;p={...p,y:p.y-Math.max(0,p.y-(fall.y-15))*f,forest:p.forest*(1-f),gravel:p.gravel*(1-f),quarry:Math.max(p.quarry||0,f)};}}for(let t of temples1246){if(!t.floating)continue;let dx=x-t.x,dz=z-t.z,ca=Math.cos(t.angle),sa=Math.sin(t.angle),lx=dx*ca-dz*sa,lz=dx*sa+dz*ca,edge=Math.max(Math.abs(lx)-49,Math.abs(lz)-45),f=(1-fs1214((edge-4)/32))*safe;if(f>0){p={...p,y:p.y-Math.max(0,p.y-(t.y-85))*f,forest:p.forest*(1-f),gravel:p.gravel*(1-f)};}}if(flight1260?.flightClimb&&safe>0){let best=Infinity,cap=Infinity;for(let u=flight1260.waterOnly1300?0:.78;u<1;u+=.0125){let q=sampleWater1234(flight1260,flight1260.lakeLand+(flight1260.land-flight1260.lakeLand)*u),dd=Math.hypot(x-q.x,z-q.z);if(dd<best){best=dd;cap=q.y-9;}}let f=(1-fs1214((best-(flight1260.waterOnly1300?145:24))/35))*safe;p={...p,y:p.y-Math.max(0,p.y-cap)*f};} let f=fieldInfo1219(field1219,x,z);if(f?.valleyWeight>0&&n.idx>=field1219.bottom-3){let w=f.valleyWeight,near=fs1214((f.road.d-f.width)/5),road=f.roadY-.18,target=road+(f.height-.18-road)*near;p={...p,y:p.y+(target-p.y)*w,forest:Math.max(p.forest,w),gravel:p.gravel*(1-w),ridgeMask:p.ridgeMask*(1-w),valleyGrass:w};}
 // Entire interior shares one height function; protect any adjacent descent road, not the surrounding grass.
 if(f?.green&&(n.idx>=field1219.bottom-3||n.d>n.width+9)){let w=f.valleyWeight,near=fs1214((f.road.d-f.width)/5),target=f.roadY*(1-near)+f.height*near-.18;p={...p,y:p.y+(target-p.y)*w,forest:1,gravel:0,ridgeMask:0,valleyGrass:1};}
 // Mountain shoulders rise only outside the two valley edges, leaving the full interior at road level.
 if(field1219.valley?.rev>=1310){let ridge=valleyRidge1311(field1219.valley,x,z);if(ridge){
  // Protect existing asphalt and the shoreline/temple structures on the other side.
  let roadSafe=fs1214((n.d-n.width-5)/20),templeSafe=temples1246.reduce((f,t)=>Math.min(f,fs1214((Math.hypot(x-t.x,z-t.z)-(t.floating?42:60))/30)),1);
  let w=ridge.weight*roadSafe*templeSafe;
  // Raise from the valley floor, never excavate the current ground or leave a trench.
  p={...p,y:p.y+Math.max(0,ridge.target-p.y)*w,forest:p.forest*(1-w*.85),gravel:p.gravel*(1-w),valleyGrass:(p.valleyGrass||0)*(1-w),valleyRock:ridge.profile*w};
 }}
 if(field1219.valley?.grass1313){let o=valleyMountains1315(field1219.valley,x,z,n);if(o.lift>0){let weight=fs1214(o.block/22),base=valleyPlane1308(field1219.valley,z);p={...p,y:Math.max(p.y,base+o.lift),forest:p.forest*(1-weight*.9),gravel:p.gravel*(1-weight),valleyGrass:(p.valleyGrass||0)*(1-weight),valleyRock:Math.max(p.valleyRock||0,weight)};}}
 return caveWalls1284(p,x,z);}
 let terrain=new T.PlaneGeometry(maxX-minX,maxZ-minZ,180,210);terrain.rotateX(-Math.PI/2);terrain.translate((maxX+minX)/2,0,(minZ+maxZ)/2);let pa=terrain.attributes.position,colors=[],heightSamples1218=new Float32Array(pa.count);for(let i=0;i<pa.count;i++){let x=pa.getX(i),z=pa.getZ(i),p=land(x,z),nr=nearest(x,z);let clearance=1.5+Math.abs(nr.bank)*2;let seam=1-fs1214((nr.d-nr.width-2)/18);if(seam>0){let road=nr.y+nr.bank*cl(nr.lat,-nr.width,nr.width);p.y=Math.min(p.y,p.y+(road-clearance-p.y)*seam);}pa.setY(i,p.y);heightSamples1218[i]=p.y;let f=.45+.21*Math.sin(x*.047+z*.032)+.20*Math.cos(z*.063-x*.041)+.13*Math.sin(x*.27+z*.18),col=new T.Color(0x172b20).lerp(new T.Color(0x46523a),cl(f,0,1));if(p.d>65||p.ridgeMask>.15){let rock=cl(.52+.28*Math.sin(x*.013+z*.009)+.22*Math.sin(x*.12-z*.058),0,1);col.lerp(new T.Color(0x303a40).lerp(new T.Color(0x596068),cl(f,0,1)),rock*(.32+.54*p.ridgeMask));}if(p.forest>0)col.lerp(new T.Color(0x526c39).lerp(new T.Color(0x80914e),cl(f,0,1)),p.forest);if(p.gravel>0)col.lerp(new T.Color(0x9b8669).lerp(new T.Color(0xb7a58a),cl(f,0,1)),p.gravel);if(p.valleyGrass>0){let green=new T.Color(0x3f7732).lerp(new T.Color(0x82a84d),cl(.30+.55*f,0,1));col.lerp(green,p.valleyGrass);let fieldBloom=fs1214((nr.d-nr.width-5)/10)*(.48+.52*fs1214((Math.sin(x*.038+z*.016)+.55*Math.cos(z*.051-x*.022)+.25)/1.35));col.lerp(new T.Color(0x9845af).lerp(new T.Color(0xc073d5),f),p.valleyGrass*fieldBloom*.43);}if(p.valleyRock>0)col.lerp(new T.Color(0x45473c).lerp(new T.Color(0x77756a),cl(f,0,1)),Math.min(1,p.valleyRock*1.35));let alpine=summitZone1323(p.idx)*cl(1-(p.d-p.width-30)/145,0,1);let stone=cl(.30+.27*Math.sin(x*.022+z*.017)+.16*Math.sin(x*.084-z*.055)+.30*p.ridgeMask,0,1);let meadow1323=new T.Color(0x465b34).lerp(new T.Color(0x79824b),cl(f,0,1)),rock1323=new T.Color(0x45484a).lerp(new T.Color(0x77776b),cl(f,0,1));meadow1323.lerp(rock1323,stone);col.lerp(meadow1323,alpine*(1-p.gravel));let snow1325=fs1214((p.y-565+18*Math.sin(x*.021+z*.017))/75)*fs1214((nr.y-510)/100);let snowColor1325=new T.Color(0xd0dbe2).lerp(new T.Color(0xf8f8f2),cl(.55+.35*f,0,1));col.lerp(snowColor1325,snow1325*(1-.35*stone));if(p.quarry)col.lerp(new T.Color(0x454448).lerp(new T.Color(0x87817c),cl(f,0,1)),p.quarry);if(p.river)col.lerp(new T.Color(0x354a4b),p.river);colors.push(col.r,col.g,col.b);}host.userData.fujiOpenTerrain1218={minX,maxX,minZ,maxZ,nx:180,nz:210,heights:heightSamples1218};host.userData.fujiRoadClearance1315=protectRoad1315(pts,host.userData.fujiOpenTerrain1218,pa);terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3));terrain.computeVertexNormals();let gc=document.createElement('canvas');gc.width=gc.height=128;let gx=gc.getContext('2d'),gi=gx.createImageData(128,128);for(let i=0;i<gi.data.length;i+=4){let v=126+rnd()*85+24*Math.sin(i*.04);gi.data[i]=v;gi.data[i+1]=v;gi.data[i+2]=v;gi.data[i+3]=255;}gx.putImageData(gi,0,0);let gt=new T.CanvasTexture(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(78,100);let terrainMat1319=new T.MeshLambertMaterial({map:gt,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:4});terrainMat1319.userData.fujiTerrainShadow1319=true;host.add(new T.Mesh(terrain,terrainMat1319));
for(let s of [-1,1]){let v=[],ix=[],shoulderColors1323=[];for(let i=0;i<=n;i++){for(let off of [16,20,27,40]){let q=point(i,s*off,-.27),h=land(q[0],q[2]).y;q[1]=off===16?q[1]:off===20?q[1]-.7:Math.min(q[1]+(off-20)*.4,h+.1);v.push(...q);let c=new T.Color(0x4c5540).lerp(new T.Color(off===16?0x797767:off===20?0x68734b:0x546544),summitZone1323(i%n));let snow1325=fs1214((pts[i%n].y-540)/95)*summitZone1323(i%n);c.lerp(new T.Color(off===16?0xc1ccd2:0xecf1f3),snow1325);shoulderColors1323.push(c.r,c.g,c.b);}if(i&&!(field1219.valley&&i>=field1219.valley.entry-1&&i<=field1219.valley.end+2)&&!pts[i%n].editGap735&&!airRoad1214(i-1)&&!pts[i%n].fujiJump1207&&!pts[(i-1)%n].fujiJump1207&&!trailOpening1217(i%n,s*20)&&!trailOpening1217((i-1)%n,s*20))for(let k=0;k<3;k++){let a=(i-1)*4+k;ix.push(a,a+4,a+1,a+1,a+4,a+5);}}let m=mesh(v,ix,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.geometry.setAttribute('color',new T.Float32BufferAttribute(shoulderColors1323,3));}
let trees=[],maples=[],rocks=[],posts=[],lamps=[],railCaps1324=[],dummy=new T.Object3D();for(let i=0;i<n;i+=1)for(let s of [-1,1])for(let j=0;j<2;j++){if(pts[i].fujiJump1207||pts[i].fujiTunnel1207)continue;let q=point(i,s*(21+j*26+rnd()*12),0),p=land(q[0],q[2]);if(p.d<20)continue;let row=[q[0],p.y,q[2],20+rnd()*25,rnd()*6.28];(rnd()<(i>=45&&i<field1219.bottom?.82:pts[i].fujiForest1207?.88:.28)?maples:trees).push(row);}
for(let i=0;i<1350;i++){let x=minX+rnd()*(maxX-minX),z=minZ+rnd()*(maxZ-minZ),p=land(x,z);if(p.d<(pts[nearest(x,z).idx]?.w||14)+9||p.d>230)continue;let row=[x,p.y,z,14+rnd()*26,rnd()*6.28];(rnd()<.22?maples:trees).push(row);if(rnd()<.18)rocks.push([x,p.y-3,z,9+rnd()*24,rnd()*6.28]);}
// Filter after the seeded generation, preserving the existing layout outside the summit.
function clearSummit(p,rock){if(!templeClear1244(p[0],p[2],rock?p[3]*1.3:p[3]*.5))return false;let near=nearest(p[0],p[2]),radius=rock?p[3]*1.05:p[3]*.50;if(summitZone1323(near.idx)>.08&&near.d<near.width+(rock?radius+8:105+radius))return false;for(let i=Math.max(0,summitStart-20);i<n-1&&dist[i]-summitD<850;i++){if(summitZone1323(i)<.08)continue;let a=pts[i],b=pts[i+1],dx=b.x-a.x,dz=b.z-a.z,t=cl(((p[0]-a.x)*dx+(p[2]-a.z)*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(p[0]-a.x-dx*t,p[2]-a.z-dz*t),w=(a.w||14)*(1-t)+(b.w||14)*t;if(d<w+radius+(rock?7:75))return false;}return true;}function returnClear1214(p,rock){let r=nearest(p[0],p[2]);return r.d>r.width+(rock?p[3]*1.05+3:Math.max(4,p[3]*.26));}// Clear the complete meadow including canopy overhang and rocks; preserve forest outside.
function trailClear1217(p,rock){let shore=shoreZ1229(p[0]);if(shore!==null&&p[2]>shore-110&&p[2]<shore+20)return false;if(land(p[0],p[2]).quarry>.08)return false;if(!pierClear1234(p[0],p[2],rock?Math.min(30,p[3]):4))return false;if(wet1229(p[0],p[2],rock?Math.min(35,p[3]):5)||village1229.some(h=>Math.hypot(h.x-p[0],h.z-p[2])<h.radius+(rock?p[3]*.65:3)))return false;let q=fieldInfo1219(field1219,p[0],p[2]);return !q||q.signed>(rock?p[3]*1.05+9:Math.max(7,p[3]*.35));}
let originalTrees=trees,originalMaples=maples,originalRocks=rocks;trees=trees.filter(p=>clearSummit(p,false)&&returnClear1214(p,false)&&trailClear1217(p,false));maples=maples.filter(p=>clearSummit(p,false)&&returnClear1214(p,false)&&trailClear1217(p,false));rocks=rocks.filter(p=>{let q=nearest(p[0],p[2]);return clearSummit(p,true)&&returnClear1214(p,true)&&trailClear1217(p,true)&&(q.idx>=field1219.bottom||q.d>q.width*16.7/14+p[3]*1.3+3);});
// Isolated trees with matching trunk colliders.
let fieldTrees1219=[],grid1219=host.userData.fujiOpenTerrain1218;
for(let zone of trails1217){if(field1219.valley?.rev>=1310&&zone.b>=field1219.valley.start-5&&zone.a<=field1219.valley.end+5)continue;let mid=zone.samples[24],best=null;for(let dx=-40;dx<=40;dx+=10)for(let dz=-35;dz<=35;dz+=10){let x=mid.x+dx,z=mid.z+dz,q=fieldInfo1219(field1219,x,z);if(!q||q.signed>-11||q.road.d<q.width+16||q.road.d>q.width+70)continue;let score=Math.abs(q.road.d-q.width-29)+Math.abs(dx+dz)*.12;if(!best||score<best.score)best={x,z,score};}if(best&&land(best.x,best.z).quarry<.08){let y=terrainSample1218(grid1219,best.x,best.z),h=19+zone.a%5;trees.push([best.x,y,best.z,h,zone.a*.13]);originalTrees.push(trees.at(-1));fieldTrees1219.push({x:best.x,z:best.z,r:1.55,y});}}
 // Open green grass: no flower geometry, no solid trunks or rocks inside the freely driveable valley.
 if(field1219.valley?.rev===1312){
  let v=field1219.valley;
  function inMeadow(x,z){let q=fieldInfo1219(field1219,x,z);return q&&((q.green&&q.signed<=4)||(q.valleyWeight>.25&&q.signed<4&&q.pos>=v.entry-2&&q.pos<=v.end+3));}
  trees=trees.filter(p=>!inMeadow(p[0],p[2]));maples=maples.filter(p=>!inMeadow(p[0],p[2]));rocks=rocks.filter(p=>!inMeadow(p[0],p[2]));
  fieldTrees1219=fieldTrees1219.filter(p=>!inMeadow(p.x,p.z));
  delete host.userData.fujiBloomEmit1312;host.userData.fujiValley1308={flowers:0,trees:0,start:v.entry,end:v.end,grass1313:true};
 }
 host.userData.fujiFieldTrees1219=fieldTrees1219;
function spatialCells1329(list){let cells=new Map();for(let p of list){let key=Math.floor(p[0]/280)+':'+Math.floor(p[2]/280);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(p);}return [...cells.values()];}function registerBatch1329(object,list,range){let box=new T.Box3();for(let p of list){let r=Math.max(14,(p[3]||0)*1.6);box.expandByPoint(new T.Vector3(p[0]-r,p[1]-r,p[2]-r));box.expandByPoint(new T.Vector3(p[0]+r,p[1]+r,p[2]+r));}host.userData.fujiInstanceCull1329.batches.push({object,sphere:box.getBoundingSphere(new T.Sphere()),range});}function batch(list,geo,mat,make,partition=false){if(!list.length)return;if(partition&&list.length>28){for(let cell of spatialCells1329(list)){let m=batch(cell,geo,mat,make);registerBatch1329(m,cell,1150);}return;}let m=new T.InstancedMesh(geo,mat,list.length);list.forEach((p,i)=>{dummy.position.set(0,0,0);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);make(p,dummy);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);});m.instanceMatrix.needsUpdate=true;host.add(m);return m;}
// Low-poly flower clumps: a single shared indexed geometry, color variation baked into petals.
if(field1219.valley?.grass1313){let v=field1219.valley,grid=host.userData.fujiOpenTerrain1218,rows=[],seed=1339,random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 let gp=[],gc=[],gi=[],stem=new T.Color(0x35552b),purple=[0x80669c,0xa18ab7,0xb7a3cc,0x766591,0xa58eb3].map(c=>new T.Color(c));function vert(x,y,z,c){gp.push(x,y,z);gc.push(c.r,c.g,c.b);return gp.length/3-1;}
 for(let k=0;k<7;k++){let a=k*2.399,x=Math.cos(a)*(.18+k*.15),z=Math.sin(a)*(.18+k*.15),h=.55+random()*.54,rr=.095+random()*.075,c=purple[k%purple.length];for(let b of [0,Math.PI/2]){let dx=Math.cos(b)*.035,dz=Math.sin(b)*.035,i=vert(x-dx,0,z-dz,stem);vert(x+dx,0,z+dz,stem);vert(x+dx,h,z+dz,stem);vert(x-dx,h,z-dz,stem);gi.push(i,i+1,i+2,i,i+2,i+3);}
 let top=vert(x,h+rr*.63,z,c),bottom=vert(x,h-rr*.32,z,c.clone().multiplyScalar(.72)),ring=[];for(let i=0;i<5;i++){let b=i*2*Math.PI/5;ring.push(vert(x+Math.cos(b)*rr,h+rr*.06,z+Math.sin(b)*rr,c.clone().multiplyScalar(.84+.16*Math.sin(i*2.1)**2)));}for(let i=0;i<5;i++)gi.push(top,ring[i],ring[(i+1)%5],bottom,ring[(i+1)%5],ring[i]);}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(gp,3));geo.setAttribute('color',new T.Float32BufferAttribute(gc,3));geo.setIndex(gi);geo.computeVertexNormals();let mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 let length=v.z0-v.z1,attempts=15000;function sampleFlowers1340(target,tries){for(let i=0;i<tries&&rows.length<target;i++){let z=v.z1+random()*length,b=valleyBounds1310(v,0,z),x=b.center+(random()*2-1)*(b.half-8),q=fieldInfo1219(field1219,x,z);if(!q?.green||q.mountain>-.8||q.road.d<q.width+5||q.signed>-3)continue;let band=Math.sin(x*.038+z*.016)+.55*Math.cos(z*.051-x*.022),near=q.road.d-q.width;if(band<-.40||random()>(near<65?.90:.43))continue;let y=terrainSample1218(grid,x,z);if(!Number.isFinite(y))continue;rows.push([x,y+.05,z,2*(1.05+random()*.85),random()*6.28]);}}sampleFlowers1340(4200,attempts);let originalCount1340=rows.length;sampleFlowers1340(originalCount1340*2,attempts*4);
 // Fill bare grass pockets, including the outer meadow and the inner bends, without adding flowers over existing dense bands.
 let initial1341=rows.length,spacing1341=6,occupied1341=new Map(),cellKey1341=(x,z)=>Math.floor(x/spacing1341)+':'+Math.floor(z/spacing1341);
 function record1341(p){let k=cellKey1341(p[0],p[2]);if(!occupied1341.has(k))occupied1341.set(k,[]);occupied1341.get(k).push(p);}
 for(let p of rows)record1341(p);
 for(let zz=v.z1+4;zz<v.z0-4;zz+=spacing1341){let bounds=valleyBounds1310(v,0,zz);for(let xx=bounds.center-bounds.half+7;xx<bounds.center+bounds.half-7;xx+=spacing1341){let x=xx+(random()-.5)*4,z=zz+(random()-.5)*4,gx=Math.floor(x/spacing1341),gz=Math.floor(z/spacing1341),close=false;
 for(let dz=-1;dz<=1&&!close;dz++)for(let dx=-1;dx<=1&&!close;dx++)for(let p of occupied1341.get((gx+dx)+':'+(gz+dz))||[]){if((p[0]-x)**2+(p[2]-z)**2<25){close=true;break;}}
 if(close)continue;let q=fieldInfo1219(field1219,x,z);if(!q?.green||q.mountain>-.8||q.road.d<q.width+5||q.signed>-3)continue;
 let y=terrainSample1218(grid,x,z);if(!Number.isFinite(y))continue;let p=[x,y+.05,z,2*(1.05+random()*.85),random()*6.28];rows.push(p);record1341(p);
 }}host.userData.fujiValley1308.extraFlowerClumps1341=rows.length-initial1341;let priorCount1346=rows.length;sampleFlowers1340(priorCount1346*2,120000);host.userData.fujiValley1308.previousFlowerClumps1346=priorCount1346;let order1344=rows.map((p,i)=>i),seed1344=1344;for(let i=order1344.length-1;i>0;i--){seed1344=(Math.imul(seed1344,1664525)+1013904223)>>>0;let j=seed1344%(i+1),tmp=order1344[i];order1344[i]=order1344[j];order1344[j]=tmp;}order1344.forEach((index,i)=>{rows[index][5]=.45+.22*Math.sin(index*2.399)**2;});
 // Seven heads per clump; 6 triangles per head nearby, 2 at distance instead of 14.
 let nearIndex1346=[],farIndex1346=[];for(let k=0;k<7;k++){let o=k*15,top=o+8,ring=o+10;nearIndex1346.push(o,o+1,o+2,o,o+2,o+3);for(let i=0;i<4;i++){let j=[0,1,2,4][i],next=[1,2,4,0][i];nearIndex1346.push(top,ring+j,ring+next);}farIndex1346.push(ring,ring+1,ring+3,ring,ring+3,ring+4);}
 let count1347=gp.length/3,white1347=[new T.Color(0xfffaf0),new T.Color(0xf6f3ff),new T.Color(0xe4e9fa)];for(let k=0;k<7;k++){let off=k*15,angle=k*2.399+.98,dx=Math.cos(angle)*.37,dz=Math.sin(angle)*.37;for(let j=0;j<15;j++){let i=off+j,white=white1347[(k+j)%3],stemColor=new T.Color(0x35552b),col=j<8?stemColor:white;gp.push(gp[i*3]+dx,gp[i*3+1]*(.80+.20*(k%3)/2),gp[i*3+2]+dz);gc.push(col.r,col.g,col.b);}}
 // 4 nearby triangles per head plus a single stem triangle; 2 triangles at distance.
 let near1347=[],far1347=[];for(let variant=0;variant<2;variant++)for(let k=0;k<7;k++){let o=variant*count1347+k*15,top=o+8,ring=o+10;near1347.push(o,o+1,o+2,top,ring,ring+1,top,ring+1,ring+2,top,ring+2,ring+3,top,ring+3,ring+4,top,ring+4,ring);far1347.push(ring,ring+1,ring+3,ring,ring+3,ring+4);}
 geo.setAttribute('position',new T.Float32BufferAttribute(gp,3));geo.setAttribute('color',new T.Float32BufferAttribute(gc,3));geo.setIndex(near1347);geo.deleteAttribute('normal');geo.computeVertexNormals();let lowGeo1340=new T.BufferGeometry();for(let key of ['position','color'])lowGeo1340.setAttribute(key,geo.attributes[key]);lowGeo1340.setIndex(far1347);lowGeo1340.computeVertexNormals();geo.computeBoundingSphere();lowGeo1340.computeBoundingSphere();let minFX=Math.min(v.cx0,v.cx1)-300,maxFX=Math.max(v.cx0,v.cx1)+340,minFZ=v.z1-35,maxFZ=v.z0+35,canvas=document.createElement('canvas');canvas.width=1024;canvas.height=2048;let ctx=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas);tex.flipY=false;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;
 let particleGeo=new T.BufferGeometry();particleGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(1800*3),3).setUsage(T.DynamicDrawUsage));particleGeo.setAttribute('color',new T.BufferAttribute(new Float32Array(1800*3),3).setUsage(T.DynamicDrawUsage));particleGeo.setAttribute('petalStyle',new T.BufferAttribute(new Float32Array(1800*3),3).setUsage(T.DynamicDrawUsage));particleGeo.setDrawRange(0,0);
 let petalCanvas=document.createElement('canvas');petalCanvas.width=petalCanvas.height=64;let petalCtx=petalCanvas.getContext('2d');
 let shade=petalCtx.createLinearGradient(10,8,50,58);shade.addColorStop(0,'#fffdf9');shade.addColorStop(.52,'#eae2df');shade.addColorStop(1,'#a69b9c');petalCtx.fillStyle=shade;
 petalCtx.beginPath();petalCtx.moveTo(32,57);petalCtx.bezierCurveTo(23,43,9,38,10,20);petalCtx.bezierCurveTo(11,7,24,4,30,12);petalCtx.bezierCurveTo(42,1,55,12,53,24);petalCtx.bezierCurveTo(52,39,39,46,32,57);petalCtx.fill();
 petalCtx.strokeStyle='rgba(120,105,110,.20)';petalCtx.lineWidth=1;petalCtx.beginPath();petalCtx.moveTo(32,54);petalCtx.quadraticCurveTo(28,32,31,15);petalCtx.stroke();
 let petalTex=new T.CanvasTexture(petalCanvas);
 let particleMat=new T.PointsMaterial({map:petalTex,vertexColors:true,size:.62,sizeAttenuation:true,transparent:true,opacity:.94,depthWrite:false,depthTest:true,alphaTest:.055,fog:true});
 particleMat.onBeforeCompile=function(shader){
  shader.vertexShader='attribute vec3 petalStyle; varying vec2 vPetalStyle;\n'+shader.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=clamp(gl_PointSize*petalStyle.x,1.0,20.0); vPetalStyle=petalStyle.yz;\n#include <logdepthbuf_vertex>');
  shader.fragmentShader='varying vec2 vPetalStyle;\n'+shader.fragmentShader.replace('#include <map_particle_fragment>','vec2 p=gl_PointCoord-vec2(.5); float co=cos(vPetalStyle.x),si=sin(vPetalStyle.x); vec2 uv=mat2(co,-si,si,co)*p+vec2(.5); vec4 texel=texture2D(map,uv); diffuseColor*=texel; diffuseColor.a*=vPetalStyle.y;');
 };particleMat.customProgramCacheKey=()=> 'fuji-natural-petals-1358';
 let particles=new T.Points(particleGeo,particleMat);particles.frustumCulled=false;particles.renderOrder=40;particles.name='Ground-level wheel flower spray';host.add(particles);
 let state=host.userData.fujiFlowers1342={grid,field:field1219,hash:new Map(),flattened:[],dummy:new T.Object3D(),canvas,ctx,tex,minX:minFX,maxX:maxFX,minZ:minFZ,maxZ:maxFZ,sx:canvas.width/(maxFX-minFX),sz:canvas.height/(maxFZ-minFZ),geo:particleGeo,particles:[],particleCursor:0,dirty:false,upload:0};
 let originalTerrainCompile=terrainMat1319.onBeforeCompile;terrainMat1319.onBeforeCompile=function(shader,renderer){originalTerrainCompile.call(this,shader,renderer);shader.uniforms.flowerTrack1342={value:tex};shader.uniforms.flowerRect1342={value:new T.Vector4(minFX,minFZ,maxFX-minFX,maxFZ-minFZ)};shader.vertexShader='varying vec2 flowerXZ1342;\n'+shader.vertexShader.replace('#include <project_vertex>','flowerXZ1342=(modelMatrix*vec4(transformed,1.)).xz;\n#include <project_vertex>');shader.fragmentShader='varying vec2 flowerXZ1342;uniform sampler2D flowerTrack1342;uniform vec4 flowerRect1342;\n'+shader.fragmentShader.replace('#include <fog_fragment>','vec2 ft=(flowerXZ1342-flowerRect1342.xy)/flowerRect1342.zw;float fm=texture2D(flowerTrack1342,clamp(ft,0.,1.)).a*step(0.,ft.x)*step(ft.x,1.)*step(0.,ft.y)*step(ft.y,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.17,.085,.037),fm*.92);\n#include <fog_fragment>');};
 let cells=new Map();for(let p of rows){let key=Math.floor(p[0]/140)+':'+Math.floor(p[2]/140);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(p);}for(let cell of cells.values()){let m=batch(cell,geo,mat,(p,o)=>{o.position.set(p[0],p[1],p[2]);o.scale.set(p[3],p[3]*(p[5]??.5),p[3]);o.rotation.y=p[4];});m.instanceMatrix.setUsage(T.DynamicDrawUsage);cell.forEach((p,index)=>{let key=Math.floor(p[0]/6)+':'+Math.floor(p[2]/6);if(!state.hash.has(key))state.hash.set(key,[]);state.hash.get(key).push({row:p,index,mesh:m,flat:false});});m.name='Instanced white and violet alpine flower field';m.frustumCulled=false;m.userData.fujiFlowerLOD1340={high:geo,low:lowGeo1340};registerBatch1329(m,cell,520);}host.userData.fujiValley1308.flowers=rows.length*14;host.userData.fujiValley1308.whiteFlowers1347=rows.length*7;host.userData.fujiValley1308.purpleFlowers1347=rows.length*7;}
function treeTexture(pine){
 let cv=document.createElement('canvas');cv.width=256;cv.height=512;let x=cv.getContext('2d');x.fillStyle='#4b3828';x.fillRect(123,92,10,419);
 if(pine){for(let layer=0;layer<20;layer++){let y=80+layer*18,w=9+layer*5.2;for(let side of [-1,1]){let tip=128+side*w*(.78+rnd()*.30),yy=y+13+rnd()*22,grad=x.createLinearGradient(128,y,tip,yy);grad.addColorStop(0,'#11251a');grad.addColorStop(.7,layer%2?'#25422e':'#2e5034');grad.addColorStop(1,'#3b5c3b');x.fillStyle=grad;x.beginPath();x.moveTo(128,y-28);for(let j=0;j<9;j++){let f=j/8;x.lineTo(128+(tip-128)*f,y-22+f*35+(j%2?7:-5)*rnd());}x.lineTo(tip,yy);for(let j=8;j>=0;j--){let f=j/8;x.lineTo(128+(tip-128)*f,y+14+f*12+(j%2?8:-5)*rnd());}x.closePath();x.fill();for(let j=0;j<65;j++){let f=rnd(),px=128+(tip-128)*f,py=y-7+f*19+(rnd()-.5)*18;x.strokeStyle=rnd()<.4?'rgba(101,132,74,.45)':'rgba(9,24,16,.48)';x.lineWidth=.8+rnd();x.beginPath();x.moveTo(px,py);x.lineTo(px+side*(4+rnd()*10),py+rnd()*7-3);x.stroke();}}}}
 else{for(let j=0;j<16;j++){let a=j*2.399,px=128+Math.cos(a)*(22+rnd()*65),py=170+Math.sin(a)*(35+rnd()*65);x.strokeStyle='#5e402a';x.lineWidth=4;x.beginPath();x.moveTo(128,390);x.lineTo(px,py);x.stroke();}for(let j=0;j<3000;j++){let a=rnd()*6.283,r=Math.sqrt(rnd()),px=128+Math.cos(a)*r*(108+7*Math.sin(a*7)),py=180+Math.sin(a)*r*131;let hue=326+rnd()*25,light=49+rnd()*34+(1-r)*7;x.fillStyle='hsl('+hue+',75%,'+light+'%)';let sz=2+rnd()*5;x.beginPath();x.ellipse(px,py,sz,sz*.64,a,0,6.283);x.fill();}}
 let tex=new T.CanvasTexture(cv);tex.anisotropy=4;return tex;
}
// NC2 blossom geometry, generated once and instanced across the mountain.
function fujiSakura1281(){let seed=106701,rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},chunk={vertices:[],colors:[],indices:[]},col=new T.Color();
 function leaf(x,y,z,size){let yaw=rnd()*6.283,pitch=(rnd()-.5)*2.8,ux=Math.cos(yaw),uz=Math.sin(yaw),vx=-uz*Math.cos(pitch),vy=Math.sin(pitch),vz=ux*Math.cos(pitch),nx=-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy;
  let len=size*(.72+rnd()*.55),wid=len*(.48+rnd()*.32),fold=len*.12,points=[[-len*.52,0,0],[-len*.12,-wid,0],[len*.44,-wid*.34,0],[len*.55,wid*.36,0],[-len*.13,wid,0],[0,0,fold]];
  let base=chunk.vertices.length/3,shade=.77+rnd()*.23;col.set(['#bd5481','#df7ca3','#ef9fbd','#f9bed7','#ffdbeb','#ffe5ef'][Math.floor(rnd()*6)]).multiplyScalar(shade);
  for(let i=0;i<points.length;i++){let p=points[i];chunk.vertices.push(x+ux*p[0]+vx*p[1]+nx*p[2],y+vy*p[1]+ny*p[2],z+uz*p[0]+vz*p[1]+nz*p[2]);chunk.colors.push(col.r,col.g,col.b);}
  chunk.indices.push(base,base+1,base+5,base+1,base+2,base+5,base+2,base+3,base+5,base+3,base+4,base+5,base+4,base,base+5);
 }
 function spray(center,rx,ry,rz,count){for(let j=0;j<count;j++){if(j%3!==0){for(let k=0;k<10;k++)rnd();continue;}let phi=rnd()*6.283,u=rnd()*2-1,q=Math.cbrt(rnd()),flat=Math.sqrt(1-u*u),x=center.x+Math.cos(phi)*flat*q*rx,y=center.y+u*q*ry,z=center.z+Math.sin(phi)*flat*q*rz;leaf(x,y,z,(.48+rnd()*.72)*1.62);}}

 let branches=[],V=(x,y,z)=>new T.Vector3(x,y,z),root=V(0,0,0),fork=V(.3,5,-.2);branches.push([root,fork,.52]);for(let k=0;k<6;k++){let a=k*1.047+rnd()*.6,tip=V(Math.cos(a)*3.2,8+rnd()*1.5,Math.sin(a)*3.2);branches.push([fork,tip,.20]);spray(tip,2.7,1.8,2.6,72);}spray(V(0,9,0),3.1,2,3,95);
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(chunk.vertices,3));geo.setAttribute('color',new T.Float32BufferAttribute(chunk.colors,3));geo.setIndex(chunk.indices);geo.computeVertexNormals();return {geo,branches};}
let sakura=fujiSakura1281(),sakuraLow1330=new T.BufferGeometry();for(let key of Object.keys(sakura.geo.attributes))sakuraLow1330.setAttribute(key,sakura.geo.attributes[key]);let li1330=[],si1330=sakura.geo.index.array;for(let i=0;i<si1330.length;i+=45)for(let j=i;j<Math.min(i+15,si1330.length);j++)li1330.push(si1330[j]);sakuraLow1330.setIndex(li1330);let sakuraMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x54152e,emissiveIntensity:.30}),sakuraWood=new T.CylinderGeometry(.5,1,1,5),sakuraBark=new T.MeshPhongMaterial({color:0x37232c,shininess:8}),sakuraUp=new T.Vector3(0,1,0);
function plantSakura(list,parent){if(!list.length)return;if(parent===host&&list.length>28){for(let cell of spatialCells1329(list)){let g=new T.Group();g.name='Spatial cherry blossom instances';host.add(g);plantSakura(cell,g);registerBatch1329(g,cell,1250);}return;}let crown=new T.InstancedMesh(sakura.geo,sakuraMat,list.length),wood=new T.InstancedMesh(sakuraWood,sakuraBark,list.length*sakura.branches.length),d=new T.Object3D(),m=new T.Matrix4(),local=new T.Object3D();for(let i=0;i<list.length;i++){let p=list[i],scale=p[3]*.55/11;d.position.set(p[0],p[1],p[2]);d.rotation.set(0,p[4],0);d.scale.setScalar(scale);d.updateMatrix();crown.setMatrixAt(i,d.matrix);sakura.branches.forEach(([a,b,r],j)=>{let delta=b.clone().sub(a);local.position.copy(a).addScaledVector(delta,.5);local.quaternion.setFromUnitVectors(sakuraUp,delta.clone().normalize());local.scale.set(r,delta.length(),r);local.updateMatrix();wood.setMatrixAt(i*sakura.branches.length+j,m.multiplyMatrices(d.matrix,local.matrix));});}crown.instanceMatrix.needsUpdate=wood.instanceMatrix.needsUpdate=true;parent.add(crown,wood);if(parent!==host&&parent.name==='Spatial cherry blossom instances')parent.userData.fujiSakuraLOD1330={crown,high:sakura.geo,low:sakuraLow1330};}
plantSakura(maples,host);
if(maples.length){let count=Math.min(420,maples.length*3),pos=[],phase=[];for(let i=0;i<count;i++){let p=maples[i%maples.length];pos.push(p[0]+Math.sin(i*2.39)*p[3]*.34,p[1]+p[3]*.38,p[2]+Math.cos(i*2.39)*p[3]*.34);phase.push(i*2.399%6.283);}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('phase',new T.Float32BufferAttribute(phase,1));let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:{value:0}},vertexShader:'attribute float phase;uniform float clock;varying float spin;varying float fade;void main(){float t=fract(clock*.15+phase);vec3 p=position+vec3(t*24.,-t*13.+sin(clock+phase)*2.,sin(t*6.28+phase)*5.);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(170./max(1.,-v.z),1.,10.);spin=clock*2.+phase;fade=sin(t*3.14159)*(1.-smoothstep(100.,180.,-v.z));}',fragmentShader:'varying float spin;varying float fade;void main(){vec2 p=(gl_PointCoord-.5)*2.;float c=cos(spin),s=sin(spin);p=mat2(c,-s,s,c)*p;p.x*=1.5;float a=(1.-smoothstep(.65,.95,length(p)))*fade;gl_FragColor=vec4(1.,.55,.76,a);if(a<.03)discard;}'});let cloud=new T.Points(g,mat);cloud.frustumCulled=false;cloud.onBeforeRender=()=>{mat.uniforms.clock.value=performance.now()*.001;};host.add(cloud);}
let pineMat=new T.MeshLambertMaterial({map:treeTexture(true),alphaTest:.43,side:T.DoubleSide}),mapleMat=new T.MeshLambertMaterial({map:treeTexture(false),alphaTest:.43,side:T.DoubleSide});
let card=new T.PlaneGeometry(1,1);for(let side=0;side<2;side++){batch(trees,card,pineMat,(p,d)=>{let h=p[3];d.position.set(p[0],p[1]+h*.50,p[2]);d.scale.set(h*.61,h,1);d.rotation.y=p[4]+side*Math.PI/2;},true);}
let cv=document.createElement('canvas');cv.width=cv.height=2048;let sh=cv.getContext('2d'),sw=maxX-minX,sz=maxZ-minZ;sh.fillStyle='black';sh.fillRect(0,0,2048,2048);sh.drawImage(terrainShadows1321(grid1219),0,0,2048,2048);sh.setTransform(2048/sw,0,0,2048/sz,-minX*2048/sw,-minZ*2048/sz);sh.lineCap='round';
let keptSummitTrees=new Set([...trees,...maples]);for(let p of [...originalTrees,...originalMaples]){if(!keptSummitTrees.has(p)){for(let j=0;j<21;j++)rnd();continue;}let h=p[3]*(originalMaples.includes(p)?.846:1),dx=-h*.38/.10,dz=-h*.919/.10;sh.strokeStyle='rgba(255,255,255,.62)';sh.lineWidth=1.5;sh.beginPath();sh.moveTo(p[0],p[2]);sh.lineTo(p[0]+dx,p[2]+dz);sh.stroke();sh.save();sh.translate(p[0]+dx*.80,p[2]+dz*.80);sh.rotate(Math.atan2(dz,dx));for(let j=0;j<7;j++){sh.fillStyle='rgba(255,255,255,'+(.24+rnd()*.28)+')';sh.beginPath();sh.ellipse((j-3)*h*.15,(rnd()-.5)*h*.13,h*.20,h*(.12+rnd()*.065),0,0,6.283);sh.fill();}sh.restore();}
// Long, directional pagoda shadows are projected from the same low sun as the sky.
for(let p of temples1246){let ground=land(p.x,p.z).y,h=Math.max(40,p.y-ground+68);let dx=-h*.38/.10,dz=-h*.919/.10;sh.strokeStyle='rgba(255,255,255,.68)';sh.lineWidth=p.floating?30:37;sh.beginPath();sh.moveTo(p.x,p.z);sh.lineTo(p.x+dx,p.z+dz);sh.stroke();}
let st=new T.CanvasTexture(cv);st.flipY=false;st.minFilter=T.LinearFilter;st.magFilter=T.LinearFilter;st.generateMipmaps=false;let shadow={tex:st,rect:new T.Vector4(minX,minZ,sw,sz)};
host.traverse(o=>{let mat=o.material;if(!mat?.userData?.fujiRoad1206&&!mat?.userData?.fujiTerrainShadow1319)return;let paintCompile=mat.onBeforeCompile;mat.onBeforeCompile=function(shader){paintCompile.call(mat,shader);shader.uniforms.fujiShadow1206={value:shadow.tex};shader.uniforms.fujiRect1206={value:shadow.rect};shader.uniforms.fujiStartXZ1343={value:new T.Vector2(pts[summitStart].x,pts[summitStart].z)};shader.vertexShader='varying vec2 fujiXZ1206;\n'+shader.vertexShader.replace('#include <project_vertex>','fujiXZ1206=(modelMatrix*vec4(transformed,1.0)).xz;\n#include <project_vertex>');shader.fragmentShader='varying vec2 fujiXZ1206;uniform sampler2D fujiShadow1206;uniform vec4 fujiRect1206;uniform vec2 fujiStartXZ1343;\n'+shader.fragmentShader.replace('#include <fog_fragment>','float fs1206=texture2D(fujiShadow1206,clamp((fujiXZ1206-fujiRect1206.xy)/fujiRect1206.zw,0.0,1.0)).r;float soften1343=1.-smoothstep(175.,380.,distance(fujiXZ1206,fujiStartXZ1343));gl_FragColor.rgb*=mix(vec3(1.),mix(vec3(.34,.40,.52),vec3(.72,.76,.80),soften1343),smoothstep(.05,.75,fs1206));\n#include <fog_fragment>');};mat.customProgramCacheKey=()=>mat.userData.fujiRoad1206?'fuji-road-shadow-aa-1343':'fuji-terrain-shadow-1343';mat.needsUpdate=true;});

 // Monumental three-storey vermilion pagoda. Curved tiled hip roofs are real
 // indexed geometry; small repeated structural details share instanced meshes.
 host.userData.fujiTemples1246=[];let floatingTemplate=null;
 for(const t of temples1246){
  const angle=t.angle,ca=Math.cos(angle),sa=Math.sin(angle),rootY=t.y+.30;
  if(t.copy&&floatingTemplate){let group=floatingTemplate.clone(true);group.position.set(t.x,rootY,t.z);group.rotation.y=angle;let originals=[],copies=[];floatingTemplate.traverse(o=>originals.push(o));group.traverse(o=>copies.push(o));copies.forEach((o,i)=>{if(originals[i].name==='Jet white-hot core'||originals[i].name==='Jet blue exhaust'){o.onBeforeRender=function(){let now=performance.now()*.001;this.material.uniforms.clock.value=now;this.scale.y=.94+.09*Math.sin(now*12+this.material.uniforms.phase.value);};}});host.add(group);host.userData.fujiTemples1246.push({x:t.x,z:t.z,y:rootY,floating:true,engines:4,tiers:3});continue;}
  let group=new T.Group();group.name=t.floating?'Fuji floating jet pagoda 1249':'Fuji vermilion pagoda 1244';group.position.set(t.x,rootY,t.z);group.rotation.y=angle;host.add(group);
  let rows=new Map(),box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.5,1,10),ball=new T.IcosahedronGeometry(1,1),orb=new T.SphereGeometry(1,10,7),ring=new T.TorusGeometry(1,.17,6,18);
  const red=0xb62820,verm=0xd33c28,shadowRed=0x67271f,cream=0xeed4b5,roof=0x243b42,roofRib=0x4c6769,gold=0xd4a347,stone=0x77747c,dark=0x302a31,amber=0xffc270;
  function add(g,c,x,y,z,w,h,d,yaw=0,rx=0,rz=0,lit=false){let key=g.uuid+':'+c+':'+lit;if(!rows.has(key))rows.set(key,{g,c,lit,parts:[]});rows.get(key).parts.push([x,y,z,w,h,d,yaw,rx,rz]);}
  const B=(c,x,y,z,w,h,d,yaw=0)=>add(box,c,x,y,z,w,h,d,yaw);
  const C=(c,x,y,z,w,h,d,rx=0,rz=0)=>add(cyl,c,x,y,z,w,h,d,0,rx,rz);
  function surface(v,ix,c,name){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:name.startsWith('Snow')?.96:.63,metalness:name.includes('roof')&&!name.startsWith('Snow')?.08:0,side:T.DoubleSide}));m.name=name;group.add(m);}
  // Wide stone podium with a ceremonial stair and vermilion balustrades.
  B(stone,0,.7,0,57,1.4,49);B(0x99949b,0,1.7,0,54,.65,46);B(0xc0b4a7,0,2.1,0,49,.35,41);
  for(let k=0;k<6;k++)B(stone,0,.20+k*.29,24.5-k*1.35,15,.40+k*.58,1.55);
  for(let side of [-1,1]){
   for(let z of [-20,-10,0,10,20])B(red,side*25.6,3.8,z,.65,3,.65);
   for(let h of [3.15,4.7])B(verm,side*25.6,h,0,.32,.38,41);
   for(let x=side*9;x*side<25;x+=side*3){B(red,x,3.65,20.8,.52,2.8,.52);B(red,x,3.65,-20.8,.52,2.8,.52);}
   for(let z of [-20.8,20.8])for(let h of [3.15,4.7])B(verm,side*17.4,h,z,17,.34,.36);
  }
  function roofShape(w,y,h,top,layer){
   let r=w*.5,inner=r*top,v=[],ix=[],rv=[],ri=[],ev=[],ei=[];
   function pos(face,s,u,offset=0){let a=face*Math.PI/2,rad=r+(inner-r)*u,xx=s*rad,zz=rad,yy=y+h*Math.pow(u,1.55)+r*.095*Math.pow(Math.abs(s),5)*Math.pow(1-u,3)+offset;return [xx*Math.cos(a)+zz*Math.sin(a),yy,zz*Math.cos(a)-xx*Math.sin(a)];}
   function strip(v,ix,face,s0,s1,u0,u1,off){let k=v.length/3;for(let u of [u0,u1])for(let s of [s0,s1])v.push(...pos(face,s,u,off));ix.push(k,k+1,k+2,k+1,k+3,k+2);}
   for(let f=0;f<4;f++){
    for(let i=0;i<24;i++)for(let j=0;j<9;j++)strip(v,ix,f,-1+2*i/24,-1+2*(i+1)/24,j/9,(j+1)/9,0);
    for(let i=0;i<=30;i++){let s=-1+2*i/30;for(let j=0;j<9;j++)strip(rv,ri,f,Math.max(-1,s-.010),Math.min(1,s+.010),j/9,(j+1)/9,.09);}
    for(let i=0;i<24;i++){let s=-1+2*i/24,ss=-1+2*(i+1)/24;strip(ev,ei,f,s,ss,0,.035,.16);}
    for(let i=0;i<=12;i++){let s=-.96+i*.16,q=pos(f,s,.045,-.70);B(cream,q[0],q[1],q[2],.42,.42,.42);}
   }
   surface(v,ix,roof,'Curved charcoal tiled roof '+layer);surface(rv,ri,roofRib,'Raised roof tile ribs '+layer);let sv=[],si=[];for(let f=0;f<4;f++)for(let j=0;j<7;j++)for(let i=0;i<16;i++){let s0=-1+2*i/16,s1=-1+2*(i+1)/16,u0=.075+j*.125,u1=u0+.125;let edge=.075+.04*Math.sin(f*2.1+i*.7+layer);if(u0<edge&&Math.sin(i*1.7+f*2.3+layer)>.15)continue;strip(sv,si,f,s0*.955,s1*.955,u0,Math.min(.99,u1),.23+.065*Math.sin(i*.4+j*.7));}surface(sv,si,0xe8eef2,'Snow on curved pagoda roof '+layer);surface(ev,ei,0x151f26,'Upturned eaves trim '+layer);
   // Red soffit follows the roof rather than a flat box.
   let under=v.map((a,i)=>i%3===1?a-.70:a);surface(under,ix,shadowRed,'Vermilion roof soffit '+layer);
   for(let f=0;f<4;f++)for(let s of [-1,1]){let q=pos(f,s,0,.6);add(box,roof,q[0],q[1]+.65,q[2],.62,1.8,.82,f*Math.PI/2,0,s*.24);}
  }
  let tiers=[{b:2.3,w:33,h:16,roof:53,rh:7,top:.46},{b:23.4,w:28,h:10.4,roof:47,rh:7,top:.43},{b:39,w:24,h:10,roof:41,rh:10,top:.08}];
  for(let [i,k] of tiers.entries()){
   let {b,w,h}=k,half=w/2;
   B(shadowRed,0,b+.45,0,w+3,.9,w+3);
   B(red,0,b+h*.50,0,w-2,h-.8,w-2);
   for(let face=0;face<4;face++){
    let a=face*Math.PI/2,c=Math.cos(a),s=Math.sin(a);
    function F(col,x,y,z,ww,hh,dd){B(col,x*c+z*s,y,z*c-x*s,ww,hh,dd,a);}
    for(let j=0;j<4;j++){let x=(-.5+j/3)*w;F(verm,x,b+h/2,half+.3,1.65,h,1.7);F(gold,x,b+.55,half+.36,1.8,.27,1.8);}
    for(let j=0;j<3;j++){let x=(-1+j)*w/3,ww=w/3-2.1;
     F(cream,x,b+h*.61,half+.12,ww,h*.55,.36);
     F(dark,x,b+h*.61,half+.36,ww*.72,h*.42,.23);
     if(i!==0||j!==1||face!==0){F(0xf0af6c,x,b+h*.61,half+.51,ww*.63,h*.35,.12);for(let n=-2;n<=2;n++)F(shadowRed,x+n*ww*.11,b+h*.61,half+.61,.19,h*.35,.18);F(red,x,b+h*.61,half+.64,ww*.65,.22,.21);}
     else{F(dark,x,b+h*.44,half+.55,ww*.75,h*.73,.28);add(orb,dark,0,b+h*.63,half+.93,2.2,2.8,1.45);add(ring,gold,0,b+h*.63,half+2.42,1.1,1.1,.4);}
    }
    for(let yy of [b+.9,b+h*.30,b+h-.9,b+h+.05])F(verm,0,yy,half+.42,w+1.8,.67,.91);
    for(let j=0;j<=8;j++){let x=(j/8-.5)*w;F(shadowRed,x,b+h-.10,half+1.4,1.0,1.7,3.9);F(verm,x,b+h+.42,half+2.4,1.1,.65,4.2);F(gold,x,b+h-.52,half+3.45,.38,.38,.35);}
    if(i>0){for(let j=0;j<=10;j++)F(red,(j/10-.5)*(w+2),b+1.25,half+1.25,.25,1.9,.26);for(let yy of [b+.5,b+2.13])F(verm,0,yy,half+1.25,w+2.7,.32,.35);}
   }
   roofShape(k.roof,b+h+.9,k.rh,k.top,i);
  }
  // The distinctive tall finial: lotus collar, stacked bronze rings and gilded tip.
  let fy=tiers[2].b+tiers[2].h+.9+tiers[2].rh;B(roof,0,fy+.35,0,5,.9,5);C(gold,0,fy+1.2,0,3.3,1.1,3.3);C(shadowRed,0,fy+8.5,0,.75,14,.75);
  for(let i=0;i<9;i++){let w=4.0-i*.22;C(i%2?dark:gold,0,fy+2.4+i*1.25,0,w,.37,w);}
  add(orb,gold,0,fy+14.3,0,.80,1.3,.80);C(gold,0,fy+16.25,0,.22,2.65,.22);
  // Flanking roofed pavilions, stone lanterns and small cherry grove.
  for(let side of [-1,1]){
   let x=side*27;B(red,x,5.2,-4,9,5.8,13);B(cream,x,5.4,2.57,6,3.3,.2);
   for(let j=-1;j<=1;j++)B(verm,x+j*3,5.35,2.75,.65,5.8,.65);
   for(let s of [-1,1])add(box,roof,x+s*2.35,8.85,-4,5.6,.5,15,0,0,s*-.34);
   for(let zz of [16,25]){let xx=side*10;C(stone,xx,1.25,zz,1.1,2.5,1.1);B(stone,xx,2.7,zz,1.85,.45,1.85);add(box,amber,xx,3.16,zz,1.18,.72,1.18,0,0,0,true);B(roof,xx,3.75,zz,1.95,.36,1.95);}
  }
  let grove=[];[[-36,10,21],[36,12,23],[-36,-12,18],[37,-15,19],[-21,-31,17],[12,-34,19],[-38,27,17],[35,28,18],[-13,36,13],[15,34,14]].forEach(([xx,zz,sz],k)=>{let wx=t.x+ca*xx+sa*zz,wz=t.z-sa*xx+ca*zz,near=nearest(wx,wz);if(t.floating||near.d>=near.width+17)grove.push([xx,t.floating?1.1:land(wx,wz).y-rootY,zz,sz,k*2.39]);});plantSakura(grove,group);
  if(t.floating){
   // A compact hovering platform supports the original temple, pavilion and cherry grove.
   B(0x505c66,0,-1.7,0,92,3.8,84);B(0x89949a,0,.25,0,90,1.3,82);
   B(0x27323d,0,-4.8,0,78,3.1,70);
   for(let side of [-1,1]){B(0x283842,side*46,-1.3,0,1.1,3.5,83);B(0x283842,0,-1.3,side*42,91,3.5,1.1);add(box,0xb5f5ff,side*46.1,-.4,0,.18,.38,69,0,0,0,true);add(box,0xb5f5ff,0,-.4,side*42.1,78,.38,.18,0,0,0,true);}
   let jetGeo=new T.CylinderGeometry(4.5,.45,44,16,1,true),coreGeo=new T.CylinderGeometry(2.4,.15,31,12,1,true),bellGeo=new T.CylinderGeometry(4.0,5.8,6,16,1,true);
   const nozzleMat=new T.MeshLambertMaterial({color:0x283642,side:T.DoubleSide}),metalMat=new T.MeshLambertMaterial({color:0x8c9aa4}),glowMat=new T.MeshBasicMaterial({color:0xb8f7ff});
   function flameMaterial(inner){return new T.ShaderMaterial({uniforms:{clock:{value:0},phase:{value:0},inner:{value:inner?1:0}},vertexShader:'varying vec2 vUV; void main(){vUV=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'varying vec2 vUV; uniform float clock; uniform float phase; uniform float inner; void main(){float u=vUV.y; float pulse=.80+.20*sin(u*49.0-clock*23.0+phase+sin(vUV.x*25.13)*.5); float a=pow(u,.48)*pulse; vec3 c=mix(vec3(.045,.42,1.),vec3(.85,1.,1.),pow(u,2.)*.65+inner*.30); gl_FragColor=vec4(c,a*(.48+inner*.47));}',transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending});}
   for(let ix of [-1,1])for(let iz of [-1,1]){
    let pod=new T.Group();pod.name='Active vertical jet engine';pod.position.set(ix*29,-4.0,iz*26);group.add(pod);
    function detail(geo,mat,y){let m=new T.Mesh(geo,mat);m.position.y=y;pod.add(m);return m;}
    detail(new T.CylinderGeometry(6.7,5.8,9,16),metalMat,-3);detail(bellGeo,nozzleMat,-8.5);
    detail(new T.CylinderGeometry(4.65,4.65,.45,16),glowMat,-11.4);
    for(let inner of [false,true]){let mat=flameMaterial(inner),m=detail(inner?coreGeo:jetGeo,mat,-11.5-(inner?15.5:22));m.name=inner?'Jet white-hot core':'Jet blue exhaust';mat.uniforms.phase.value=(ix+1)*1.3+(iz+1)*2.1;m.onBeforeRender=function(){let now=performance.now()*.001;mat.uniforms.clock.value=now;m.scale.y=.94+.09*Math.sin(now*12+mat.uniforms.phase.value);m.scale.x=m.scale.z=1+.07*Math.sin(now*16+mat.uniforms.phase.value);};}
   }
  }
  let localDummy=new T.Object3D();for(let {g,c,lit,parts} of rows.values()){let mat=lit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c});let m=new T.InstancedMesh(g,mat,parts.length);for(let [i,p] of parts.entries()){localDummy.position.set(p[0],p[1],p[2]);localDummy.scale.set(p[3],p[4],p[5]);localDummy.rotation.order='YXZ';localDummy.rotation.set(p[7],p[6],p[8]);localDummy.updateMatrix();m.setMatrixAt(i,localDummy.matrix);}m.instanceMatrix.needsUpdate=true;group.add(m);}
  if(t.floating)floatingTemplate=group;
  let info={x:t.x,z:t.z,y:rootY,tiers:3,height:fy+18,floating:!!t.floating,engines:t.floating?4:0};host.userData.fujiTemples1246.push(info);if(t===temple1244)host.userData.fujiTemple1244=info;
 }

batch(rocks,new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial({color:0x596062,flatShading:true}),(p,d)=>{d.position.set(p[0],p[1],p[2]);d.scale.set(p[3],p[3]*1.3,p[3]*.8);d.rotation.y=p[4];},true);
for(let i=0;i<n;i+=2)for(let s of [-1,1]){if(pts[i].editGap735||pts[i].fujiJump1207||airRoad1214(i)||trailOpening1217(i,s*15.65))continue;posts.push(point(i,s*15.65,1.015));railCaps1324.push(point(i,s*15.65,2.52));}
for(let i=0;i<n;i+=15){if(pts[i].editGap735||pts[i].fujiJump1207||airRoad1214(i)||trailOpening1217(i,15.65))continue;lamps.push(point(i,19,5.5));}
batch(posts,new T.BoxGeometry(.30,2.03,.30),new T.MeshStandardMaterial({color:0x626b73,roughness:.43,metalness:.72,envMap:pbrSky1329(T),envMapIntensity:.6}),(p,d)=>d.position.set(...p));
let capMat1324=new T.MeshBasicMaterial({color:0x16f5e5});batch(railCaps1324,new T.CylinderGeometry(.17,.17,.98,12),capMat1324,(p,d)=>d.position.set(...p));if(railCaps1324.length)host.children.at(-1).name='Fuji NC2 team-color cylindrical rail caps';host.userData.fujiRailCap1324=capMat1324;
batch(lamps,new T.CylinderGeometry(.13,.21,11,7),new T.MeshLambertMaterial({color:0x626e76}),(p,d)=>d.position.set(...p));batch(lamps,new T.BoxGeometry(2.5,.25,.6),new T.MeshLambertMaterial({color:0x899498}),(p,d)=>d.position.set(p[0],p[1]+5.5,p[2]));
// Lake Kawaguchi-inspired valley backdrop; fixed geographical landmark, never camera attached.
let vista1220=new T.Group();vista1220.name='Fuji lake and distant mountain';vista1220.userData.fujiVista1220=true;host.add(vista1220);
// One continuous lake extends underneath the surrounding terrain to the distant horizon.
 // The terrain and the road remain above its physical surface, avoiding seams between old water polygons.
let lg=new T.PlaneGeometry(26000,26000,1,1);lg.rotateX(-Math.PI/2);lg.translate(0,waterY1229,1500);
let lm=lakeMaterial1319(T,waterY1229),lake=new T.Mesh(lg,lm);lake.name='Continuous reflective Lake Kawaguchi';lake.frustumCulled=false;vista1220.add(lake);
host.userData.fujiLake1319={material:lm,y:waterY1229,mesh:lake,harborMeshes:[]};
// Traditional timber lakeside houses, tiled roofs, warm paper windows and lanterns.
// Merge by material through instancing; no per-house lights or high-poly assets.
let villageParts1229=new Map(),roofParts1229=[],dockRows1229=[],lanternRows1229=[],signRows1229=[];
function part1229(key,color,p,lit=false){if(!villageParts1229.has(key))villageParts1229.set(key,{color,lit,rows:[]});villageParts1229.get(key).rows.push(p);}
function local1229(h,x,y,z){let a=h.angle,c=Math.cos(a),s=Math.sin(a);return [h.x+c*x+s*z,h.y+y,h.z-s*x+c*z];}
function box1229(h,key,color,x,y,z,w,hh,d,lit=false,tilt=0){let p=local1229(h,x,y,z);part1229(key,color,[...p,w,hh,d,h.angle,tilt],lit);}
let wood1229=[0x644331,0x80503b,0x593a30,0x976444,0x4b3330],wall1229=[0xd5b28a,0xe2c6a5,0xb99878,0xc3a88d,0xc6b4a1];
for(let h of village1229){let w=h.w,d=h.d,H=h.h*h.story,wood=wood1229[h.variant],wall=wall1229[h.variant],front=d/2;
 box1229(h,'foundation',0x716966,0,.0,0,w+1,.9,d+1);box1229(h,'wall'+h.variant,wall,0,H/2,0,w,H,d);
 for(let x of [-w/2,-w/6,w/6,w/2])box1229(h,'wood'+h.variant,wood,x,H/2,front+.10,.52,H,.65);
 for(let z of [-d/2,d/2])for(let y of [.5,H/2,H-.3])box1229(h,'wood'+h.variant,wood,0,y,z,w+.5,.40,.48);
 for(let x of [-w/2,w/2])for(let y of [.5,H/2,H-.3])box1229(h,'wood'+h.variant,wood,x,y,0,.42,.4,d+.45);
 for(let floor=0;floor<h.story;floor++){let y=2.7+floor*h.h;for(let j=-1;j<=1;j++){let x=j*w*.30,ww=w*.23,hh=floor?2.45:3.3;
 box1229(h,'frame',0x302722,x,y,front+.26,ww+.48,hh+.44,.32);box1229(h,'paper',0xffc583,x,y,front+.45,ww,hh,.12,true);
 for(let k=-1;k<=1;k++)box1229(h,'lattice',0x69422d,x+k*ww*.25,y,front+.54,.11,hh,.13);box1229(h,'lattice',0x69422d,x,y,front+.54,ww,.12,.13);
 }}
 let slope=.38,roofDepth=(d/2+1.6)/Math.cos(slope),ridgeY=H+Math.sin(slope)*roofDepth;
 for(let side of [-1,1]){box1229(h,'roof',0x343b49,0,H+Math.sin(slope)*roofDepth/2,side*(d/2+1.6)/2,w+2.7,.50,roofDepth,false,side*slope);
 // Raised tile ribs run down both roof slopes, repeated along the eaves.
 for(let x=-w/2-1;x<=w/2+1;x+=1.35)box1229(h,'tiles',0x4b505c,x,H+Math.sin(slope)*roofDepth/2+.31,side*(d/2+1.6)/2,.18,.16,roofDepth,false,side*slope);
 box1229(h,'eaves',0x503329,0,H+.05,side*(d/2+1.7),w+3.1,.55,.55);}
 box1229(h,'ridge',0x282e39,0,ridgeY+.27,0,w+3,.6,.75);
 // Shopfront awnings, noren curtains and lanterns.
 box1229(h,'awning',0x47343b,0,4.55,front+1.2,w+.8,.40,2.9,false,.13);
 for(let j=-1;j<=1;j++)box1229(h,'noren'+h.variant,[0x9d443e,0x3e536c,0x75566d,0x955f34,0x365450][h.variant],j*w*.23,3.8,front+2.05,w*.21,1.0,.11);
 box1229(h,'porch',0x908176,0,.05,front+1.2,w+.7,.35,2.5);
 for(let x of [-w*.38,w*.38]){let p=local1229(h,x,4.0,front+1.5);lanternRows1229.push([...p,h.angle,1.05]);box1229(h,'lattice',0x69422d,x,4.85,front+1.5,.15,1.2,.15);}
 let p=local1229(h,0,5.25,front+.52);signRows1229.push([...p,h.angle,h.variant]);
}
for(let [key,g] of villageParts1229){let mat=g.lit?new T.MeshBasicMaterial({color:g.color}):new T.MeshLambertMaterial({color:g.color});batch(g.rows,new T.BoxGeometry(1,1,1),mat,(p,o)=>{o.position.set(p[0],p[1],p[2]);o.scale.set(p[3],p[4],p[5]);o.rotation.order='YXZ';o.rotation.set(p[7]||0,p[6],0);});}
// Lightweight waterfront stone retaining edge, wooden piers with posts and lanterns.
let sv1229=[],si1229=[],sc1229=[];
for(let j=0;j<shore1229.length;j++){let p=shore1229[j],g=land(p.x,p.z-8).y,top=Math.max(waterY1229+.45,Math.min(g,nearest(p.x,p.z).y-.5));for(let [off,y] of [[2,waterY1229-1.6],[-.8,waterY1229+.5],[-5,top]]){sv1229.push(p.x,y,p.z+off);let c=new T.Color(0x5d5b62).lerp(new T.Color(0x9a8a82),.45+.22*Math.sin(j*2.7));sc1229.push(c.r,c.g,c.b);}if(j&&!(cascade1263?.channel(p.x,p.z)?.edge<2)&&!(cascade1263?.channel(shore1229[j-1].x,shore1229[j-1].z)?.edge<2)&&pierClear1234(p.x,p.z,2)&&pierClear1234(shore1229[j-1].x,shore1229[j-1].z,2)){let k=j*3;for(let a=0;a<2;a++)si1229.push(k-3+a,k+a,k-2+a,k-2+a,k+a,k+1+a);}}
let shoreWall=mesh(sv1229,si1229,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}));shoreWall.name='Lakeside stone embankment';shoreWall.geometry.setAttribute('color',new T.Float32BufferAttribute(sc1229,3));
let dockParts1229=[],dockPosts1229=[],dockRails1229=[],boats1229=[],lastDock1229=-1e9;

 // Low-poly working harbor: one instanced batch per material and geometry, no dynamic lights.
 let marina1243=harborLayout1243(waterPlan1234(T,pts,true),shoreZ1229);
 if(marina1243.docks.length||marina1243.boats.length){
  let y=waterY1229,parts=new Map(),box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.5,1,8),ring=new T.TorusGeometry(.5,.12,5,12);
  let hv=[],hi=[],outline=[[-.36,-.5],[.36,-.5],[.5,-.22],[.48,.13],[.32,.37],[0,.5],[-.32,.37],[-.48,.13],[-.5,-.22]];
  for(let [scale,yy] of [[.67,-.5],[1,.5]])for(let [x,z] of outline)hv.push(x*scale,yy,z*scale);
  let hn=outline.length;for(let i=0;i<hn;i++){let j=(i+1)%hn;hi.push(i,i+hn,j,j,i+hn,j+hn);}for(let i=1;i<hn-1;i++)hi.push(hn,hn+i,hn+i+1,0,i+1,i);
  let hull=new T.BufferGeometry();hull.setAttribute('position',new T.Float32BufferAttribute(hv,3));hull.setIndex(hi);hull.computeVertexNormals();
  let sail=new T.BufferGeometry();sail.setAttribute('position',new T.Float32BufferAttribute([0,0,-.52,0,1,.02,.15,.22,-.22,0,0,.62,0,.88,.04,.12,.17,.34],3));sail.setIndex([0,2,1,1,2,0,3,4,5,5,4,3]);sail.computeVertexNormals();
  function add(geo,color,x,yy,z,w,h,d,yaw=0,rx=0,rz=0,lit=false){let key=geo.uuid+':'+color+':'+lit;if(!parts.has(key))parts.set(key,{geo,color,lit,rows:[]});parts.get(key).rows.push([x,yy,z,w,h,d,yaw,rx,rz]);}
  const timber=0x9c6a43,edge=0x5b4032,cream=0xffe6c6,steel=0x45535e,glass=0x29495d;
  for(let j=0;j<marina1243.quay.length;j+=5){let q=marina1243.quay[j],x=q.x,z=q.z;if(marina1243.docks.some(p=>Math.abs(p.x-x)<10))continue;add(box,0xb99875,x,y+4.8,z,12,5,8);add(box,0x394550,x,y+7.6,z,13,.7,9);for(let dx of [-3,3])add(box,0xffd39b,x+dx,y+5.1,z+4.1,2,2,.15,0,0,0,true);}
  for(let q of marina1243.quay){let dx=q.nx-q.x,dz=q.nz-q.z,L=Math.hypot(dx,dz),a=Math.atan2(dx,dz),x=(q.x+q.nx)/2,z=(q.z+q.nz)/2;add(box,0x776b66,x,y+.55,z,12,3,L+.2,a);add(box,0xc5a17b,x,y+2.15,z,12.5,.4,L+.25,a);add(box,edge,x,y+2.4,z+5.5,1,.22,L+.3,a+Math.PI/2);}
  for(let [i,p] of marina1243.docks.entries()){
   dockRows1229.push({x:p.x,z:p.start,length:p.end-p.start});
   for(let z=p.start;z<p.end;z+=2.1)add(box,Math.floor(z/2.1)%3===0?0xb48353:timber,p.x,y+1.95,z,p.w,.44,2.06);
   for(let side of [-1,1]){
    add(box,edge,p.x+side*p.w*.46,y+1.5,(p.start+p.end)/2,.55,.9,p.end-p.start);
    for(let z=p.start+2;z<p.end;z+=11){let x=p.x+side*(p.w/2-.65);add(cyl,edge,x,y+.7,z,.8,4.7,.8);add(cyl,steel,x,y+2.7,z,.62,.35,.62);if(Math.floor((z-p.start)/11)%2===0){add(cyl,steel,x,y+4.15,z,.26,2.7,.26);add(box,0xffd18a,x,y+5.55,z,.7,.65,.7,0,0,0,true);}else add(ring,0xe96542,x,y+3.45,z,1.3,1.3,1.3,Math.PI/2);}
   }
   for(let k=0;k<3;k++)add(box,[0x9d6943,0x476976,0xb77b38][k],p.x-1.6+k*1.35,y+2.9,p.start+4,1.15,1.4,1.4);
   // Small harbor office and fish market on the shore promenade, outside the pier entrances.
   if(true){let xx=p.x+11,zz=shoreZ1229(xx)+6;if(marina1243.quay.some(q=>Math.abs(q.x-xx)<5)){add(box,0xbd9370,xx,y+4.85,zz,10,5,8);add(box,0x3c4656,xx,y+7.7,zz-2.1,10.8,.5,4.8,0,.32);add(box,0x3c4656,xx,y+7.7,zz+2.1,10.8,.5,4.8,0,-.32);for(let dx of [-3,0,3])add(box,0xffc583,xx+dx,y+5.3,zz+4.04,1.8,1.8,.13,0,0,0,true);add(box,0x674634,xx,y+3.9,zz+4.08,1.6,3.2,.18);}}
  }
  for(let [i,b] of marina1243.boats.entries()){
   let {x,z,w,l,type}=b,heading=b.heading??(b.side>0?Math.PI:0),col=[0x235f8b,0x9e473a,0x3e766a,0xe3aa54,0x457a9f][i%5];
   function B(g,c,xx,yy,zz,ww,hh,dd,rx=0,rz=0,lit=false){let s=Math.sin(heading),co=Math.cos(heading);add(g,c,x+co*xx+s*zz,y+yy,z-s*xx+co*zz,ww,hh,dd,heading,rx,rz,lit);}
   B(hull,col,0,.55,0,w,2.15,l);B(hull,cream,0,1.7,0,w*.95,.35,l*.97);B(hull,0xb58a5c,0,1.96,0,w*.76,.16,l*.79);
   if(type==='sail'){
    let mh=l*.74;B(cyl,cream,0,2+mh/2,0,.19,mh,.19);B(sail,0xfff0d7,0,2.25,0,w,mh,l*.8);B(box,col,0,2+mh-.7,-.85,.13,.8,1.6);B(box,cream,0,2.52,-l*.22,w*.47,1.05,l*.21);B(box,glass,0,3.08,-l*.22,w*.35,.14,l*.13);
   }else if(type==='motor'){
    B(box,cream,0,2.47,-l*.14,w*.76,.95,l*.35);B(box,glass,0,3.07,l*.02,w*.71,1.08,.24,-.26);B(box,col,0,2.53,-l*.30,w*.57,.58,l*.13);B(box,steel,0,1.5,-l*.49,w*.35,1.3,.75);
   }else{
    let ferry=type==='ferry',cw=w*.76,cl=l*(ferry?.58:.35),cz=l*.06,H=ferry?4.7:3.4;
    B(box,cream,0,2+H/2,cz,cw,H,cl);B(box,col,0,2+H+.23,cz,cw*1.12,.46,cl*1.1);
    for(let side of [-1,1])for(let k=0;k<(ferry?5:3);k++)B(box,glass,side*(cw/2+.03),2+H*.67,cz+((k+.5)/(ferry?5:3)-.5)*cl,.13,1.22,cl/(ferry?7:4.5));
    for(let k=-1;k<=1;k++)B(box,glass,k*cw*.27,2+H*.68,cz+cl/2+.04,cw*.22,1.25,.13);
    if(ferry){B(box,cream,0,2+H+1.12,cz+.5,cw*.72,1.65,cl*.45);B(box,col,0,2+H+2,cz+.5,cw*.85,.35,cl*.50);B(cyl,steel,0,2+H+3,cz,.27,2,.27);}
    else{B(cyl,steel,0,6.7,-l*.22,.25,8,.25);B(box,steel,0,8.9,-l*.20,.22,.22,l*.38);for(let k=0;k<4;k++)B(box,[0xd77932,0x395d5f][k%2],(k%2-.5)*w*.45,2.55,-l*.30+Math.floor(k/2)*2.1,1.5,1.2,1.5);}
    for(let side of [-1,1])for(let zz of [-l*.34,l*.31])B(cyl,0xe98845,side*w*.47,1.9,zz,.72,.72,.72);
   }
   for(let zz of [-l*.30,l*.28])B(cyl,steel,0,2.2,zz,.28,.7,.28);
   let team=[0x16f5e5,0xff4444,0xffd52a][i%3];B(cyl,steel,0,6,-l*.38,.18,8,.18);B(box,team,1.3,9,-l*.38,2.6,1.5,.12);for(let side of [-1,1])B(box,team,side*w*.48,2.3,0,.18,.35,l*.65,0,0,true);
  }
  for(let g of parts.values()){let mat=g.lit?new T.MeshBasicMaterial({color:g.color,side:T.DoubleSide}):new T.MeshLambertMaterial({color:g.color,side:T.DoubleSide});batch(g.rows,g.geo,mat,(p,o)=>{o.position.set(p[0],p[1],p[2]);o.scale.set(p[3],p[4],p[5]);o.rotation.order='YXZ';o.rotation.set(p[7],p[6],p[8]);});host.children.at(-1).name='Fuji marina 1243';}
  host.userData.fujiMarina1243={docks:marina1243.docks.length,boats:marina1243.boats.map(b=>b.type)};
 }

if(!marina1243.docks.length)for(let j=3;j<shore1229.length-3;j++){let p=shore1229[j];if(!pierClear1234(p.x,p.z+20,20))continue;if(p.x<left1229||p.x>right1229||p.x-lastDock1229<90)continue;let r=nearest(p.x,p.z-12);if(r.y>low1229+48||r.d>90)continue;lastDock1229=p.x;let length=34+vr()*22,w=8+vr()*3,y=waterY1229+1.6;
 dockRows1229.push({x:p.x,z:p.z,length});for(let zz=-3;zz<length;zz+=1.15)dockParts1229.push([p.x,y,p.z+zz,w,.43,1.08]);
 for(let zz=0;zz<=length-2;zz+=10){for(let side of [-1,1]){let x=p.x+side*(w/2-.4);dockPosts1229.push([x,y-1.2,p.z+zz,.65,4.5,.65]);if(zz===0||zz>=length-13){lanternRows1229.push([x,y+1.8,p.z+zz,0,.72]);}if(zz+10<=length-2)dockRails1229.push([x,y+1.0,p.z+zz+5,.19,.25,10]);}}
 boats1229.push([p.x+w/2+5,waterY1229+.24,p.z+length*.73]);
}
function dockBatch1229(rows,color){batch(rows,new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({color}),(p,o)=>{o.position.set(...p.slice(0,3));o.scale.set(...p.slice(3,6));o.rotation.order='XYZ';});}
dockBatch1229(dockParts1229,0x987052);dockBatch1229(dockPosts1229,0x654331);dockBatch1229(dockRails1229,0x795742);
batch(boats1229,new T.SphereGeometry(1,12,6),new T.MeshLambertMaterial({color:0x855b3d}),(p,o)=>{o.position.set(...p);o.scale.set(2.2,.65,5.8);});
batch(lanternRows1229,new T.SphereGeometry(1,10,8),new T.MeshBasicMaterial({color:0xffbd70}),(p,o)=>{o.position.set(p[0],p[1],p[2]);o.scale.set(.55*p[4],.9*p[4],.55*p[4]);});
for(let j=0;j<5;j++){let cv=document.createElement('canvas');cv.width=256;cv.height=96;let g=cv.getContext('2d');g.fillStyle='#ffcf91';g.fillRect(0,0,256,96);g.strokeStyle='#6b3825';g.lineWidth=7;g.strokeRect(4,4,248,88);g.fillStyle='#38251f';g.font='bold 54px sans-serif';g.textAlign='center';g.fillText(['茶屋','食事処','旅館','おみやげ','甘味'][j],128,65);let tex=new T.CanvasTexture(cv);batch(signRows1229.filter(p=>p[4]===j),new T.PlaneGeometry(6.7,2.45),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),(p,o)=>{o.position.set(p[0],p[1],p[2]);o.rotation.set(0,p[3],0);});}
host.userData.fujiVillage1229={houses:village1229.length,docks:dockRows1229.length,shore:shore1229.length,waterY:waterY1229};
buildWater1234(T,host,pts,flight1260);
quake1259(T,host,host.userData.fujiWater1234,land,nearest);
if(quarry1260&&flight1260?.flightClimb){
 // Dense broken angular rubble throughout the excavated basin, rather than a road-shaped line.
 let seed=1260,rr=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},rows=[[],[],[]],span=flight1260.land-flight1260.lakeLand,air=flight1260.samples.filter(p=>p.d>=flight1260.lakeLand&&p.d<=flight1260.land),cave=host.userData.fujiQuake1259?.site;
 function rock(x,z,r){let g=land(x,z);if((g.quarry||0)<.72||cave&&Math.hypot(x-cave.cx,z-cave.cz)<83||g.river>.85&&rr()<.82)return;let h=r*(.4+rr()*.8),top=g.y+h*1.6+20;for(let p of air){let dx=x-p.x,dz=z-p.z;if(Math.abs(dx*p.tx+dz*p.tz)<r+12&&Math.abs(-dx*p.tz+dz*p.tx)<p.w+r+8&&top>p.y)return;}rows[Math.floor(rr()*3)].push([x,g.y+h*.15,z,r,h,r*(.65+rr()*.5),rr()*6.28,(rr()-.5)*.8]);}
 for(let k=0;k<1700;k++){let q=sampleWater1234(flight1260,flight1260.lakeLand+span*(.07+rr()*.88)),l=(rr()-.5)*(q.w*2+125),r=2.7+Math.pow(rr(),1.7)*19;rock(q.x-q.tz*l,q.z+q.tx*l,r);}
 for(let i=quarry1260.start+2;i<quarry1260.touch-2;i++){let p=pts[i],a=pts[i-1],b=pts[i+1],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;for(let k=0;k<5;k++){let l=(rr()-.5)*150;rock(p.x-dz/L*l+(rr()-.5)*12,p.z+dx/L*l+(rr()-.5)*12,3+rr()*13);}}
 let geo=new T.IcosahedronGeometry(1,0);for(let i=0;i<3;i++){batch(rows[i],geo,new T.MeshLambertMaterial({color:[0x4c494b,0x73706c,0x8c827d][i]}),(p,o)=>{o.position.set(p[0],p[1],p[2]);o.scale.set(p[3],p[4],p[5]);o.rotation.set(p[7],p[6],p[7]*.7);});if(rows[i].length)host.children.at(-1).name='Quarry crushed rock';}
 // Rugged cliff face under the retained landing lip, spanning its full width.
 let k=quarry1260.touch,p=pts[k],a=pts[k-1],b=pts[k+1],dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1,v=[],ix=[],w=(p.w||15)+13;
 for(let j=0;j<=16;j++){let l=-w+2*w*j/16,x=p.x-dz/L*l,z=p.z+dx/L*l,top=p.y+(p.b||0)*l-.15,back=6+3*Math.sin(j*2.7),floor=land(x-dx/L*12,z-dz/L*12).y;v.push(x,top,z,x-dx/L*back,top*.65+floor*.35,z-dz/L*back,x-dx/L*(back+5),floor-3,z-dz/L*(back+5));if(j){let q=(j-1)*3;for(let f=0;f<2;f++)ix.push(q+f,q+3+f,q+f+1,q+f+1,q+3+f,q+4+f);}}
 if(!flight1260.smoothWater1307){let cliff=mesh(v,ix,new T.MeshLambertMaterial({color:0x5d5558,side:T.DoubleSide}));cliff.name='Sheer quarry landing cliff';}host.userData.fujiQuarry1260={rocks:rows.reduce((n,r)=>n+r.length,0),range:quarry1260,cliff:!flight1260.smoothWater1307};
}
kaiju1261(T,host,host.userData.fujiWater1234,quarryLand1263);
 gravelRocksBuild1302(T,host,flight1260);
 gravelBoostBuild1301(T,host,flight1260,host.userData.fujiKaiju1261);
cascadeBuild1263(T,host,cascade1263,quarryLand1263);
// Reference-inspired Fuji: broad volcanic cone, irregular summit ridge, carved snow gullies.
// Light and aerial perspective baked into vertex colors so distance fog cannot wash it out twice.
let mv=[],mi=[],mc=[],nr=80,ns=144,fx=-430,fz=5500,R=3220,H=1550;
for(let j=0;j<=nr;j++){let t=j/nr,r=R*t;for(let i=0;i<=ns;i++){let a=i/ns*Math.PI*2;
 let rib=.022*Math.sin(a*15+t*5+.9*Math.sin(a*3))+.013*Math.sin(a*31-t*8)+.006*Math.cos(a*47+t*13);
 let shoulder=.032*Math.sin(a*5+.8)+.018*Math.cos(a*9);
 let rad=r*(1+shoulder),u=Math.max(0,(t-.047)/.953),profile=Math.pow(Math.max(0,1-u),1.72);
 // The top has a low uneven ridge rather than a mathematically sharp spike.
 let crown=fs1214(t/.10),summit=(1-crown)*(.014*Math.sin(a*3)+.008*Math.cos(a*5))*fs1214(t/.028)-.012*(1-fs1214(t/.045));
 let h=H*(profile+summit+(rib+shoulder*.45)*Math.pow(Math.sin(Math.PI*t),.78));
 let x=fx+Math.cos(a)*rad+52*(1-t)*(1-t),z=fz+Math.sin(a)*rad-34*(1-t);
 mv.push(x,waterY1229-20+h,z);
 if(i&&j){let k=(j-1)*(ns+1)+i-1;mi.push(k,k+1,k+ns+1,k+1,k+ns+2,k+ns+1);}}}
let mg=new T.BufferGeometry();mg.setAttribute('position',new T.Float32BufferAttribute(mv,3));mg.setIndex(mi);mg.computeVertexNormals();
let normals=mg.attributes.normal,litDir=new T.Vector3(.82,.48,-.31).normalize();
for(let j=0;j<=nr;j++){let t=j/nr;for(let i=0;i<=ns;i++){let a=i/ns*Math.PI*2,k=j*(ns+1)+i;
 let snowLine=.42+.085*Math.sin(a*7+.7)+.060*Math.sin(a*17)+.027*Math.cos(a*33);
 let snow=1-fs1214((t-snowLine)/.055),light=cl(normals.getX(k)*litDir.x+normals.getY(k)*litDir.y+normals.getZ(k)*litDir.z,0,1);
 let relief=.5+.5*Math.sin(a*31-t*8),rock=new T.Color(0x315778).lerp(new T.Color(0x748c9e),light*.80),ice=new T.Color(0x749bbd).lerp(new T.Color(0xfffaf0),light);
 rock.lerp(ice,snow);rock.multiplyScalar(1-.065*relief*fs1214(t/.1)*(1-t));
 let mist=(1-fs1214((mv[k*3+1]-waterY1229-80)/460))*.39;
 rock.lerp(new T.Color(0x7da5be),.045+mist);mc.push(rock.r,rock.g,rock.b);
}}
mg.setAttribute('color',new T.Float32BufferAttribute(mc,3));let mountain=new T.Mesh(mg,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}));mountain.name='Sculpted snow-gully Mount Fuji';vista1220.add(mountain);
// Two depth-separated, irregular cloud banks, placed beyond the entire driveable water loop.
function fujiCloudBank1337(z,y,width,height,phase,opacity){let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{phase:{value:phase},opacity:{value:opacity}},vertexShader:'varying vec2 uv1337;void main(){uv1337=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 uv1337;uniform float phase,opacity;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 p=uv1337;float x=p.x*19.+phase;float crest=.46+.24*n(vec2(x,phase))+.12*n(vec2(x*2.7,phase+8.));float body=1.-smoothstep(crest-.13,crest+.14,p.y);float fade=smoothstep(0.,.22,p.y)*smoothstep(0.,.055,p.x)*smoothstep(0.,.055,1.-p.x);float detail=.58+.29*n(vec2(x*2.,p.y*4.+phase))+.13*n(vec2(x*5.,p.y*11.));float edge=smoothstep(crest-.34,crest+.04,p.y);vec3 c=mix(vec3(.57,.72,.81),vec3(.96,.94,.88),edge*.86+.09);gl_FragColor=vec4(c,body*fade*detail*opacity);}`});let m=new T.Mesh(new T.PlaneGeometry(width,height),mat);m.position.set(fx,y,z);m.name='Soft peach and blue Fuji cloud bank';m.renderOrder=4;vista1220.add(m);}
fujiCloudBank1337(3650,waterY1229+235,7200,420,3.4,.56);
fujiCloudBank1337(2920,waterY1229+100,7400,220,11.8,.42);
// Close, regular roadside reference points make real speed readable without a large speed multiplier.
let speedPosts1215=[],speedReflectors1215=[];for(let i=Math.max(0,summitStart-10);i<Math.min(n-2,summitStart+115);i+=2){if(airRoad1214(i)||pts[i].fujiJump1207)continue;for(let side of [-1,1]){let p=point(i,side*15.25,1.3);speedPosts1215.push(p);speedReflectors1215.push([p[0],p[1]+.76,p[2]]);}}batch(speedPosts1215,new T.BoxGeometry(.25,2.3,.25),new T.MeshLambertMaterial({color:0xe7edf1}),(p,d)=>d.position.set(...p));batch(speedReflectors1215,new T.BoxGeometry(.30,.38,.30),new T.MeshBasicMaterial({color:0xe7462e}),(p,d)=>d.position.set(...p));
let finish=cl(Math.round(pts[0].fujiEnd1200??route(T).points[0].fujiEnd1200),2,n-3);
// Accurate gravel shoulder, level with asphalt seam and blending onto real terrain.
let gravelMat1219=new T.MeshLambertMaterial({map:gt,color:0xb6a184,side:T.DoubleSide}),grassShoulder1308=new T.MeshLambertMaterial({map:gt,color:0x648f41,side:T.DoubleSide});
for(let side of [-1,1]){let v=[],ix=[],uv=[];for(let i=field1219.bottom;i<=field1219.end;i++){let p=pts[i],w=p.w||14;for(let j of [0,2,5,9,13]){let l=side*(w+j),q=point(i,l*14/w,0),ground=terrainSample1218(grid1219,q[0],q[2]),f=fs1214(j/9);q[1]=q[1]*(1-f)+ground*f-.04;v.push(...q);uv.push(q[0]/12,q[2]/12);}if(i>field1219.bottom&&i<field1219.end-2&&!inQuarry1260(i-1)&&!pts[i].editGap735&&!(field1219.valley&&i>=(field1219.valley.entry??field1219.valley.start)-2&&i<=field1219.valley.end+5))for(let k=0;k<4;k++){let a=(i-field1219.bottom-1)*5+k;ix.push(a,a+5,a+1,a+1,a+5,a+6);}}let m=mesh(v,ix,gravelMat1219);m.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(field1219.valley){let gi=[];for(let i=Math.max(field1219.bottom+1,(field1219.valley.entry??field1219.valley.start)-2);i<=Math.min(field1219.end-3,field1219.valley.end+5);i++)if(!pts[i].editGap735)for(let k=0;k<4;k++){let a=(i-field1219.bottom-1)*5+k;gi.push(a,a+5,a+1,a+1,a+5,a+6);}let g=mesh(v,gi,grassShoulder1308);g.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));}}
// Trace the outer perimeter; grass strip one unit wide and irregular natural rock wall.
let wallV=[],wallI=[],wallC=[],grassV=[],grassI=[],step=6,field=field1219;
function signed(x,z){return fieldInfo1219(field,x,z)?.signed??60;}
function contour(a,b){let t=a.s/(a.s-b.s);return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};}
function wallSeg(a,b){let mx=(a.x+b.x)*.5,mz=(a.z+b.z)*.5,r=nearest(mx,mz);if(field.valley?.rev>=1310){let q=valleyBounds1310(field.valley,mx,mz);if(q.u>-.08&&q.u<1.08&&q.cap>q.side&&q.side<0)return;let o=fieldInfo1219(field,mx,mz);if(o&&o.mountain>-8)return;}if(inQuarry1260(r.idx)||land(mx,mz).quarry>.08||r.d<r.width+4||r.idx<field.bottom-1||r.idx>field.end+1)return;let dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz);if(L<.1)return;let nx=-dz/L,nz=dx/L;if(signed(mx+nx*2,mz+nz*2)<signed(mx-nx*2,mz-nz*2)){nx=-nx;nz=-nz;}
 let g=grassV.length/3,k=wallV.length/3;for(let p of [a,b]){let yy=terrainSample1218(grid1219,p.x,p.z);for(let off of [-1,0]){let x=p.x+nx*off,z=p.z+nz*off;grassV.push(x,terrainSample1218(grid1219,x,z)+.09,z);}let h=2.6+.55*Math.sin(p.x*.15+p.z*.1)+.35*Math.cos(p.z*.19);for(let [off,y] of [[-.08,yy-.20],[.18,yy+h*.53],[.50,yy+h],[1.35,yy+h*.92],[1.7,yy-.1]]){wallV.push(p.x+nx*off,y,p.z+nz*off);let c=new T.Color(0x666762).lerp(new T.Color(0x9a9488),.5+.25*Math.sin(p.x*.21+p.z*.17+off*3));wallC.push(c.r,c.g,c.b);}}
 grassI.push(g,g+1,g+2,g+1,g+3,g+2);for(let j=0;j<4;j++)wallI.push(k+j,k+j+5,k+j+1,k+j+1,k+j+5,k+j+6);}
let gx0=Math.floor(field.minX/step)*step,gz0=Math.floor(field.minZ/step)*step,gxn=Math.ceil((field.maxX-gx0)/step),gzn=Math.ceil((field.maxZ-gz0)/step),sv=new Float32Array((gxn+1)*(gzn+1));for(let j=0;j<=gzn;j++)for(let i=0;i<=gxn;i++)sv[j*(gxn+1)+i]=signed(gx0+i*step,gz0+j*step);for(let j=0;j<gzn;j++)for(let i=0;i<gxn;i++){let k=j*(gxn+1)+i,x=gx0+i*step,z=gz0+j*step,cs=[{x,z,s:sv[k]},{x:x+step,z,s:sv[k+1]},{x:x+step,z:z+step,s:sv[k+gxn+2]},{x,z:z+step,s:sv[k+gxn+1]}],hits=[];for(let e=0;e<4;e++){let a=cs[e],b=cs[(e+1)%4];if((a.s<0)!==(b.s<0))hits.push(contour(a,b));}if(hits.length===2)wallSeg(hits[0],hits[1]);else if(hits.length===4){wallSeg(hits[0],hits[1]);wallSeg(hits[2],hits[3]);}}
if(grassI.length)mesh(grassV,grassI,new T.MeshLambertMaterial({color:0x66823f,side:T.DoubleSide}));if(wallI.length){let m=mesh(wallV,wallI,new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}));m.name='Natural uphill stone wall';m.geometry.setAttribute('color',new T.Float32BufferAttribute(wallC,3));}
// Summit start/finish line; no transport, portals or launch ramp on the ground loop.
if(!pts.some(p=>p.editGap735))for(let parity=0;parity<2;parity++){let v=[],ix=[];for(let j=airStart1214-1;j<airStart1214+1;j++)for(let k=0;k<8;k++){if((k+j)%2!==parity)continue;let a=v.length/3,l=-14+k*3.5;v.push(...point(j,l,.13),...point(j,l+3.5,.13),...point(j+1,l,.13),...point(j+1,l+3.5,.13));ix.push(a,a+1,a+2,a+1,a+3,a+2);}mesh(v,ix,new T.MeshBasicMaterial({color:parity?0xffffff:0x151719,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-4}));}
if(!pts.some(p=>p.editGap735))host.userData.fujiTorii1220=torii1220(T,host,pts,airStart1214);
// One shared boost decal mesh for both Track Builder and Test Drive.
if(!pts.some(p=>p.editGap735)){let v=[],ix=[],valid=i=>!inQuarry1260(i)&&!pts[i].fujiJump1207&&!pts[(i+1)%n].fujiJump1207;let rows=boostRows1216(pts,finish,pts[0].fujiCut1216??194,airStart1214);
 for(let [i,l,short] of rows){let count=short?3:6,step=short?.65:1.12;for(let j=0;j<count;j++){let f=i+j*step,wide=Math.min(short?3.6:4.2,(pts[i].w||14)-Math.abs(l)-.5),a=short?.43:.68,b=short?.19:.32;
  let uv=(u,o)=>{let k=Math.floor(u),t=u-k,w=(pts[k%n].w||14)*(1-t)+(pts[(k+1)%n].w||14)*t;return [u,(l+o)*14/w];};
  for(let shape of [[[0,-wide],[a,0],[a+b,0],[b,-wide]],[[a,0],[0,wide],[b,wide],[a+b,0]]])roadDecal1316(shape.map(([u,o])=>uv(f+u,o)),point,n,.28,v,ix,valid);
 }}if(ix.length){let m=mesh(v,ix,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-6}));m.name='Fuji surface-conforming boost arrows';m.userData.nurbBoost950=true;}
}
// Gravity Drift and approach markings
let gravity=pts[0].gravity1207||[-10,-9],jump=pts[0].jump1207||[-10,-9];for(let side of [-1,1]){strip(side*12.7,side*13.1,.18,0x68c9e6,i=>i>=gravity[0]&&i<gravity[1]);strip(side*10.8,side*11.2,.13,0xe9bb49,i=>i>=jump[0]-5&&i<jump[0]);}
let banners=[];for(let i=gravity[0];i<=gravity[1];i+=3){if(i<0)continue;banners.push(point(i,-17,1.8));}batch(banners,new T.BoxGeometry(.8,2.5,.8),new T.MeshBasicMaterial({color:0x80eaff}),(p,d)=>d.position.set(...p));
host.traverse(o=>{if(o.isMesh&&/Fuji marina 1243|Driveable wide wooden pier|Continuous wooden water course rail/.test(o.name))host.userData.fujiLake1319.harborMeshes.push(o);if(o.isMesh&&/Low flowing mountain river racing surface|Mountain river water surface|Continuous foaming river to sea/.test(o.name))waterMirrorOverlay1326(o.material,host.userData.fujiLake1319.material.uniforms);});meadowStone1351(T,host,field1219,pts);meadowBoost1360(T,host,field1219);descentSigns1360(T,host,pts,waterDetour1234);gradeFuji1321(host);return shadow;
}
G.FujiDrift1200={meadowBoostHit:meadowBoostHit1360,meadowStoneHit:meadowStoneHit1351,tickBuoys:tickBuoys1351,flowerDrive:flowerDrive1342,flowerFrame:flowerFrame1342,flowerReset:flowerReset1342,skyEnvironment:pbrSky1329,cullInstances:cullInstances1329,lakeReflection:lakeReflection1319,lakeMaterial:lakeMaterial1319,resetBoats:resetBoats1318,tickBoats:tickBoats1318,valleyWall:valleyWall1318,valleyRoute:valleyRoute1308,ID,NAME,route,roadMaterial,environment,flightGates:flightGates1214,flightPose:flightPose1214,flightGap:flightGap1214,boostRows:boostRows1216,shortcuts:shortcuts1217,trailProject:trailProject1217,openZones:openZones1218,openInfo:openInfo1218,meadowInfo:meadowInfo1218,terrainSample:terrainSample1218,uphillField:uphillField1219,fieldInfo:fieldInfo1219,sunset:sunset1220,withoutTunnel:withoutTunnel1227,buildTorii:torii1220,widenDescent:widenDescent1232,waterPlan:waterPlan1234,sampleWater:sampleWater1234,gateModel:gateModel1234,roadEdge:roadEdge1237,deckSurface:deckSurface1241,harborLayout:harborLayout1243,mountainFlight:mountainFlight1247,quarryRange:quarryRange1260,quarryRoad:quarryRoad1260,kaijuTick:kaijuTick1261,kaijuAvoid:kaijuAvoid1261,kaijuHit:kaijuHit1261,gravelLanes:gravelLanes1301,waterSurface:waterSurface1303};
})(window);
