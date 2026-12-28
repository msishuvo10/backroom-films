import{A as e,B as t,C as n,G as r,K as i,M as a,R as o,q,r as c,s,t as d,u,w,y as ee,z as te}from"./three.module-CxCTykdw.js";import{n as ne,r as re,t as ie}from"./textures-B3OpL78I.js";var p=1.4,m=2.6,h=.95,g=2.08,_=-58,v=15,y=e=>2+e*1.15,b=y(5)+1.5,x=e=>-8*(e+1),S=e=>e%2?1:-1,ae=`
varying vec3 P; varying vec3 N; varying vec2 U;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  P = w.xyz; N = normalize(mat3(modelMatrix) * normal); U = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,oe=`
varying vec3 P; varying vec3 N; varying vec2 U;
uniform vec2 uT[${v}];
uniform vec4 uD[6];
uniform float uEnd, uMap, uSeed;
uniform vec3 tint;
uniform sampler2D map;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec3 base = tint;
  if (uMap > .5) base *= texture2D(map, U).rgb;
  vec3 n = normalize(N);
  vec3 lit = vec3(.006, .005, .003);
  for (int i = 0; i < ${v}; i++) {
    float dz = P.z - uT[i].x;
    if (uT[i].y < .002 || abs(dz) > 11.) continue;
    vec3 L = vec3(0., ${2.5100000000000002.toFixed(2)}, uT[i].x + clamp(dz, -.55, .55)) - P;
    float d2 = dot(L, L);
    float k = max(dot(n, L / sqrt(d2)), 0.) / (.35 + d2 * .55) + .055 * exp(-dz * dz * .1);
    lit += uT[i].y * k * vec3(1.9, 1.72, 1.2);
  }
  for (int i = 0; i < 6; i++) {
    vec4 D = uD[i];
    if (D.z < .002 || abs(P.z - D.y) > 9. || abs(P.x) > ${1.42.toFixed(2)}) continue;
    vec3 S = vec3(D.x * ${2.75.toFixed(2)}, 1.95, D.y - .95);
    vec3 r = P - S;
    float t = (D.x * ${p.toFixed(2)} - S.x) / (r.x + D.x * -.0001);
    vec3 Q = S + r * t;
    float far = length(P - Q), soft = .015 + far * .045, z0 = D.y - ${(h/2).toFixed(3)};
    float m = smoothstep(z0 - soft, z0 + soft, Q.z) * (1. - smoothstep(z0 + D.w - soft, z0 + D.w + soft, Q.z)) * (1. - smoothstep(${g.toFixed(2)} - soft, ${g.toFixed(2)} + soft, Q.y));
    vec3 L = -normalize(r);
    lit += D.z * m * max(dot(n, L), 0.) * 7. / (1. + far * far * .5) * vec3(1.25, 1.06, .62);
    // What the lit patch gives back to the walls around it.
    vec3 g = vec3(D.x * .5, .4, D.y + .7) - P;
    lit += D.z * D.w * .5 / (1. + dot(g, g) * 1.1) * vec3(1., .82, .42);
  }
  { vec3 L = vec3(0., 1.3, ${_.toFixed(1)}) - P; float d2 = dot(L, L);
    lit += uEnd * (.35 + max(dot(n, L / sqrt(d2)), 0.)) * 9. / (1. + d2 * .35) * vec3(1.2, 1.08, .74); }
  float ao = mix(.5, 1., smoothstep(0., .4, P.y)) * mix(.62, 1., smoothstep(0., .35, ${m.toFixed(2)} - P.y));
  if (abs(n.y) > .5) ao = mix(.55, 1., smoothstep(0., .5, ${p.toFixed(2)} - abs(P.x)));
  float dist = length(cameraPosition - P);
  vec3 c = base * lit * ao;
  c = mix(vec3(.0035, .003, .0015), c, exp(-dist * dist * .0042));
  c = 1. - exp(-c * 1.5);
  c = pow(c, vec3(1. / 2.2));
  gl_FragColor = vec4(c + (hash(gl_FragCoord.xy + uSeed) - .5) / 90., 1.);
}`,se=`
varying vec3 P; varying vec3 N; varying vec2 U;
uniform float k, uMap; uniform vec3 tint, lamp; uniform sampler2D map;
void main(){
  vec3 c = tint; if (uMap > .5) c *= texture2D(map, U).rgb;
  // In a room: one bulb under the ceiling.
  if (lamp.y > 0.) { vec3 L = lamp - P; float d2 = dot(L, L); c *= .3 + 1.7 * abs(dot(normalize(N), L / sqrt(d2))) / (.6 + d2 * .55); }
  c = 1. - exp(-c * k);
  gl_FragColor = vec4(pow(c, vec3(1. / 2.2)), 1.);
}`;function ce(ce,C,le=!1){let f=document.createElement(`canvas`),T;try{T=new d({canvas:f,antialias:!0,powerPreference:`high-performance`})}catch{return null}ce.append(f);let E=Array.from({length:6},()=>({part:0}));T.outputColorSpace=n;let D=new te;D.background=new u(.02,.017,.009);let O=new e(50,1,.05,60);O.rotation.order=`YXZ`;let k={uT:{value:Array.from({length:v},(e,t)=>new r(-1-t*4,0))},uD:{value:E.map((e,t)=>new q(S(t),x(t),0,0))},uEnd:{value:0},uSeed:{value:0}},A=(e,n)=>new t({vertexShader:ae,fragmentShader:oe,side:2,uniforms:{...k,tint:{value:new u(e)},map:{value:n??null},uMap:{value:+!!n}}}),j=(e,n,r,a=new i)=>new t({vertexShader:ae,fragmentShader:se,side:2,uniforms:{lamp:{value:a},tint:{value:new u(e)},k:{value:n},map:{value:r??null},uMap:{value:+!!r}}}),ue=(e,t,n,r,i,a=D)=>{let o=new w(e,t);return o.position.set(n,r,i),a.add(o),o},M=(e,t,n,r,i,a,o,q)=>ue(new c(i,a,o),e,t,n,r,q),N=(e,t,n,r,i,o,q,c=D)=>{let s=new a(t,n),d=s.attributes.uv;for(let e=0;e<d.count;e++)d.setXY(e,(i+d.getX(e)*t)/r,(o+d.getY(e)*n)/r);let u=new w(s,e);q(u),c.add(u)},de=A(`#ffffff`,re()),et=A(`#8d7b3c`),tt=A(`#6b4d2f`),P=A(`#463520`),nt=A(`#d9b04e`);N(A(`#ffffff`,ie()),p*2,63,.8,0,0,e=>(e.rotation.set(-Math.PI/2,0,0),e.position.set(0,0,-26.5))),N(A(`#ffffff`,ne()),p*2,63,.7,0,0,e=>(e.rotation.set(Math.PI/2,0,0),e.position.set(0,m,-26.5)));for(let e of[-1,1]){let t=(t,n,r,i)=>N(de,t-n,i-r,.9,e<0?-t:n,r,a=>(a.rotation.set(0,-e*Math.PI/2,0),a.position.set(e*p,(r+i)/2,(t+n)/2))),n=5;for(let r=0;r<E.length;r++){if(S(r)!==e)continue;let[i,a]=[x(r)+h/2,x(r)-h/2];t(n,i,0,m),t(i,a,g,m),M(et,e*p,.05,(n+i)/2,.04,.1,n-i-.06),n=a}t(n,_,0,m),M(et,e*p,.05,(n+_)/2,.04,.1,n-_-.06)}let rt=[],F=[];E.forEach((e,t)=>{let n=S(t),r=x(t);for(let e of[-1,1])M(P,n*p,g/2,r+e*1.01/2,.16,2.14,.07);M(P,n*p,2.1,r,.16,.07,1.08);let o=new ee;o.position.set(n*p,0,r+h/2),M(tt,0,g/2,-.475,.045,2.06,.9299999999999999,o);for(let[e,t]of[[g*.72,.72],[g*.27,.72]])M(P,0,e,-.475,.055,t,h*.64,o);M(nt,-n*.045,1,-.83,.07,.03,.13,o),D.add(o),rt.push(o);let q=new i(n*2.65,2.25,r-.5),c=j(`#d8bb62`,0,void 0,q),s=j(`#c4a64f`,0,void 0,q),d=j(`#8a7436`,0,void 0,q),u=j(`#fff4d6`,0,void 0,q);M(c,n*(2.9+.05),m/2,r-1.62,3,m,.04),M(s,n*4.4,m/2,r-.2,.04,m,2.9),M(d,n*2.9,-.021,r-.2,3,.04,2.9),M(c,n*(2.9+.05),m,r-.2,3,.04,2.9),ue(new a(1.24,1.55),u,n*2.82,1.28,r-1.58),F.push([c,s,d,u])});for(let e of[-1,1])N(de,(p*2-1.5)/2,m,.9,0,0,t=>t.position.set(e*1.075,m/2,_)),M(P,e*1.57/2,g/2,_,.07,2.14,.16);N(de,1.5,.52,.9,0,g,e=>e.position.set(0,2.34,_)),M(P,0,2.11,_,1.6400000000000001,.07,.16);let it=[-1,1].map(e=>{let t=new ee;t.position.set(e*1.5/2,0,_),M(tt,-e*1.5/4,g/2,0,.74,2.06,.045,t);for(let n of[g*.72,g*.27])M(P,-e*1.5/4,n,0,.48,.72,.055,t);return D.add(t),t}),at=j(`#fff0b4`,0);ue(new a(6,5),at,0,1.3,-59.2);let ot=k.uT.value.map(e=>{let t=j(`#fff6d8`,0);return M(P,0,2.58,e.x,.3,.04,1.3),M(t,0,2.545,e.x,.2,.035,1.2),t}),I=1,L=1,R=!1,z=1,B=()=>{let e=Math.min(devicePixelRatio,1.5,Math.sqrt(26e5/Math.max(1,f.clientWidth*f.clientHeight)))*z;I=Math.max(1,f.clientWidth),L=Math.max(1,f.clientHeight),R=I/L<.85,T.setPixelRatio(e),T.setSize(I,L,!1),O.aspect=I/L,O.fov=R?62:50,O.updateProjectionMatrix(),l=!0},st=e=>{let t=S(e),n=-t*(R?.55:.72),r=R?3:2.55,i=Math.atan2(t*p-n,r),a=Math.tan(O.fov*Math.PI/360)*O.aspect;return{x:n,y:1.5,z:x(e)+r,yaw:-(i-Math.atan((R?.12:.46)*t*a)),pitch:R?-.2:-.035}},V=e=>e*e*(3-2*e),ct=e=>{let t=[[0,{x:0,y:1.42,z:3.2,yaw:0,pitch:0}],[1,{x:0,y:1.5,z:.5,yaw:0,pitch:0}],...E.map((e,t)=>[y(t),st(t)]),[b,{x:0,y:1.5,z:-56.7,yaw:0,pitch:0}]],n=Math.max(0,t.findLastIndex(([t])=>t<=e)),[r,i]=t[n],[a,o]=t[Math.min(n+1,t.length-1)],q=a>r?(e-r)/(a-r):0,c=n>=2||n===1?.14:0,s=V(Math.min(1,Math.max(0,(q-(n>=2?c:0))/(1-(n>=2?c:0)-(n<t.length-2&&n>0?c:0))))),d=(e,t)=>e+(t-e)*s;return{x:d(i.x,o.x),y:d(i.y,o.y),z:d(i.z,o.z),yaw:d(i.yaw,o.yaw),pitch:d(i.pitch,o.pitch)}},H=0,U=0,W=-1,G=0,lt=0,K=0,l=!0,J=0,ut=performance.now(),Y=ot.map(()=>-1),X=le,Z=!1,Q=0,$=0,dt=!1,en=e=>void(e.pointerType===`mouse`&&(lt=e.clientX/innerWidth-.5));addEventListener(`pointermove`,en);let tn=new ResizeObserver(B);tn.observe(f),B();let nn=e=>{J=requestAnimationFrame(nn);let t=e-ut,n=Math.min(.05,t/1e3);if(ut=e,document.hidden)return;let r=U;U+=(H-U)*(C?1:1-Math.exp(-n*7)),Math.abs(H-U)<4e-4&&(U=H),C||(K+=(lt-K)*(1-Math.exp(-n*4)));let a=ct(U),o=0;E.forEach((e,t)=>o=Math.max(o,1-Math.min(1,Math.abs(U-y(t))/.5)));let q=1-.8*V(o),c=!1;ot.forEach((t,n)=>{let r=k.uT.value[n].x,i=a.z-r;i<15&&Y[n]<0&&(Y[n]=C||X?-1e6:e+(U<.05?n*170:0));let o=0;if(Y[n]!==-1){let t=e-Y[n];o=t<0?0:t<60?.9:t<130?.1:t<180?.7:t<250?.2:1,t<260&&(c=!0)}if(!C&&!X&&n===9&&o===1&&Math.abs(i)<16){c=!0;let t=e%5200;(t<90||t>170&&t<240||t>330&&t<760)&&(o=.05)}o*=q*(n>9?.55:1),k.uT.value[n].y=o,t.uniforms.k.value=o*2.6}),E.forEach((t,n)=>{let r=V(Math.min(1,Math.max(0,(U-y(n)+.75)/.6))),i=(t.part?.2+.8*t.part:0)*(.35+.65*r),a=t.part?.55+.45*t.part:0;if(W===n&&!Z){let t=C?1:V(Math.min(1,(e-G)/900));i+=(1-i)*t,a+=(1-a)*t,c||=t<1}let o=i*1.75;rt[n].rotation.y=-S(n)*o;let q=Math.min(h,h*(1-Math.cos(Math.min(o,Math.PI/2)))+.05*Math.min(1,i*8));k.uD.value[n].z=a,k.uD.value[n].w=i>0?q:0;let s=a*1.15;F[n].forEach((e,t)=>e.uniforms.k.value=[s*1.5,s*1.3,s*1.2,1.9*a][t])});let s=V(Math.min(1,Math.max(0,(U-(b-.95))/.75)));k.uEnd.value=.04+s*1.6,at.uniforms.k.value=1+s*5,it.forEach((e,t)=>e.rotation.y=(t?1:-1)*-(.06+s*1.6));let d=c||r!==U||W>=0;if(!(l||c||r!==U||Math.abs(lt-K)>.002||W>=0))return;d&&dt&&t<200&&(t>26?Q++:$++),Q+$>45&&(Q>$&&z>.5&&(z*=.75,B()),Q=$=0),l=!1,dt=d;let u=Math.sin(a.z*3.6)*.012;if(O.position.set(a.x+K*.12,a.y+(C?0:u),a.z),O.rotation.set(a.pitch,a.yaw-K*.05,0),Z&&(O.position.z-=V(Math.min(1,(e-G)/1100))*5),W>=0&&!Z){let t=C?1:V(Math.min(1,(e-G)/1300)),n=S(W);O.position.lerp(new i(n*2.3,1.45,x(W)-.35),t),O.rotation.y+=(-n*.75-O.rotation.y)*t,O.rotation.x*=1-t}k.uSeed.value=C?0:e%97,T.render(D,O)};return J=requestAnimationFrame(nn),{go:e=>void(H=Math.max(0,Math.min(b,e))),set(e){E=e,e.forEach((e,t)=>{let n=F[t][3].uniforms;if(n.map.value?.dispose(),n.uMap.value=+!!e.art,n.map.value=null,!e.art)return;let r=new s(e.art);r.colorSpace=o,r.anisotropy=8,n.map.value=r}),l=!0},enter(e){Z=e<0,W=Math.max(0,e),G=performance.now()},wake:()=>void(X=!1),hold(){X=!0,Y.fill(-1e6),l=!0},stop(){cancelAnimationFrame(J),removeEventListener(`pointermove`,en),tn.disconnect(),D.traverse(e=>e instanceof w&&(e.geometry.dispose(),e.material.dispose())),F.forEach(e=>e[3].uniforms.map.value?.dispose()),T.dispose(),T.forceContextLoss(),f.remove()}}}export{ce as startWalk};