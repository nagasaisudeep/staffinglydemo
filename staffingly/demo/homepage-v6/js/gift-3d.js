/* Live 3D glass gift box, drawn in the browser (no library, no video).
   Use: <canvas data-gift3d></canvas>. It turns slowly, floats, hops now and then and leans toward the mouse.
   It only runs while visible; people who ask for less motion get one still frame. */
(()=>{
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 uR;uniform float uT,uYaw,uTilt,uY,uSq,uPop,uZoom,uL;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float rbox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float drop(vec2 p,vec2 a,vec2 b,float r1,float r2){
 vec2 d=b-a;float h=length(d);d/=h;p-=a;p=vec2(abs(dot(p,vec2(-d.y,d.x))),dot(p,d));
 float k=(r1-r2)/h,m=sqrt(1.-k*k),t=dot(p,vec2(-k,m));
 if(t<0.)return length(p)-r1;if(t>m*h)return length(p-vec2(0.,h))-r2;return dot(p,vec2(m,k))-r1;}
float body(vec3 p){return rbox(p,vec3(1.),.27);}
float band(vec3 p){return smax(body(p)-.034,min(abs(p.x),abs(p.z))-.27,.05);}
float bow(vec3 p){
 vec3 q=p-vec3(0.,1.05,0.);vec2 a=abs(q.xz);if(a.y>a.x)a=a.yx;
 float l=abs(drop(vec2(a.x,q.y),vec2(.07,.07),vec2(.72,.23+.10*uPop),.045,.215))-.012;
 float w=mix(.10,.25,smoothstep(.0,.6,a.x));
 vec2 e=vec2(l,a.y-w);
 float d=min(max(e.x,e.y),0.)+length(max(e,0.))-.022;
 return min(d,length(q-vec3(0.,.09,0.))-.13);}
vec2 obj(vec3 p){float b=body(p),r=band(p),w=bow(p);vec2 o=vec2(b,0.);if(r<o.x)o=vec2(r,1.);if(w<o.x)o=vec2(w,2.);return o;}
vec3 toObj(vec3 p){p.y-=uY;p.yz*=rot(uTilt);p.xz*=rot(uYaw);p.y=(p.y+1.)/uSq-1.;return p;}
float map(vec3 p){return obj(toObj(p)).x;}
vec3 nrm(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec4 shade(vec3 p,vec3 n,vec3 rd,float layer){
 vec3 o=toObj(p);float id=obj(o).y;
 if(dot(n,rd)>0.)n=-n;
 float f=1.-abs(dot(n,rd)),side=smoothstep(-.75,.75,p.x+n.x*.5);
 vec3 orange=vec3(1.,.56,.22),rose=vec3(.93,.27,.33),pink=vec3(.90,.30,.52);
 vec3 edge=mix(orange,rose,side);
 float wave=.16*sin(p.x*2.6+uT*.55)+.10*sin(p.x*4.7-uT*.4+1.);
 float low=smoothstep(.22,-.72,o.y+wave);
 vec3 r=reflect(rd,n);
 float s1=pow(max(dot(r,normalize(vec3(-.55,.75,.6))),0.),26.),s2=pow(max(dot(r,normalize(vec3(.7,.45,.5))),0.),34.);
 vec3 c;float al;
 float ab=min(abs(o.x),abs(o.z));
 if(id<.5){
  c=mix(vec3(.075,.018,.024),mix(vec3(.76,.17,.27),vec3(.86,.33,.56),.5+.5*sin(p.x*4.+uT*.5)),low);
  c=mix(c,vec3(.50,.30,.34),smoothstep(.35,1.,n.y)*.72);
  c+=edge*pow(f,2.4)*1.0+edge*pow(f,7.)*.5+edge*smoothstep(.80,1.36,abs(p.x))*mix(.72,.42,side);
  float g=ab-.27;c+=mix(orange,rose,.45)*exp(-max(g,0.)*17.)*.55;
  al=.93;
 }else if(id<1.5){
  c=mix(vec3(.40,.20,.21),vec3(.74,.30,.44),low*.75);
  c=mix(c,vec3(.72,.46,.50),smoothstep(.35,1.,n.y)*.75);
  c+=edge*pow(f,3.)*.75;
  c+=mix(vec3(1.,.62,.36),vec3(1.,.42,.44),side)*smoothstep(.034,.0,abs(ab-.262))*.8;
  al=.88;
 }else{
  c=mix(vec3(.56,.27,.31),vec3(.76,.53,.56),smoothstep(-.3,.9,n.y));
  c+=mix(vec3(1.,.55,.34),vec3(1.,.36,.46),side)*pow(f,2.6)*.62;
  al=.80;
 }
 if(uL>.5){
  float top=smoothstep(.35,1.,n.y),lit=.5+.5*dot(n,normalize(vec3(-.45,.6,.65)));
  if(id<.5){c=mix(vec3(.42,.17,.66),vec3(.66,.40,.88),lit);c=mix(c,vec3(.90,.42,.66),low*.55);c=mix(c,vec3(.80,.66,.95),top*.75);c+=vec3(.95,.62,.80)*pow(f,3.)*.45;al=1.;}
  else{c=mix(vec3(.93,.55,.16),vec3(1.,.80,.42),lit);c=mix(c,vec3(1.,.88,.62),top*.6);c+=vec3(1.,.8,.55)*pow(f,3.)*.3;al=1.;}
  c+=vec3(1.)*(s1*.22+s2*.12);
 }
 c+=vec3(1.,.86,.84)*(s1*.13+s2*.08);
 if(layer>.5&&id<1.5)c*=.8;
 return vec4(c,al);}
vec4 ray(vec2 fc){
 vec2 uv=(fc*2.-uR)/uR.y;
 vec3 ro=vec3(0.,4.1,6.0)*uZoom,ta=vec3(0.,.14,0.),w=normalize(ta-ro),u=normalize(cross(w,vec3(0.,1.,0.))),v=cross(u,w);
 vec3 rd=normalize(uv.x*u+uv.y*v+3.3*w);
 vec3 oc=ro-vec3(0.,.15+uY,0.);float b=dot(oc,rd),h=b*b-dot(oc,oc)+5.8;
 if(h<0.)return vec4(0.);
 h=sqrt(h);float t=-b-h,far=-b+h,near=9.;vec3 col=vec3(0.);float A=0.;bool hit=false;
 for(int L=0;L<4;L++){
  bool got=false;
  for(int i=0;i<72;i++){float d=abs(map(ro+rd*t));if(!hit)near=min(near,d);if(d<.0016){got=true;break;}t+=d*.86;if(t>far)break;}
  if(!got)break;
  vec3 p=ro+rd*t;vec4 s=shade(p,nrm(p),rd,float(L));
  col+=(1.-A)*s.a*s.rgb;A+=(1.-A)*s.a;hit=true;
  if(A>.985)break;t+=.03;
 }
 if(hit)A=max(A,.96);
 else{float g=exp(-near*13.)*.34*(1.-smoothstep(1.5,2.3,length(uv/ .95)));float x=smoothstep(-.7,.7,uv.x);col=mix(vec3(1.,.28,.12),vec3(.95,.16,.30),x)*g;A=g*.55;}
 if(uL>.5&&!hit){A*=.45;col=vec3(.80,.52,.92)*A;return vec4(col,A);}
 col=pow(clamp(col,0.,1.),vec3(.92));
 return vec4(col,A);}
void main(){vec2 f=gl_FragCoord.xy;gl_FragColor=(ray(f+vec2(.25,.12))+ray(f+vec2(-.25,-.12)))*.5;}`;
const still=matchMedia('(prefers-reduced-motion:reduce)');
function mount(cv){
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});
 if(!gl)return;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn('gift-3d',gl.getShaderInfoLog(o));return o;};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const at=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
 const U={};for(const n of['uR','uT','uYaw','uTilt','uY','uSq','uPop','uZoom','uL'])U[n]=gl.getUniformLocation(pr,n);
 const zoom=+cv.dataset.zoom||1;let raf=0,seen=false,t=0,last=0,mx=0,my=0,lx=0,ly=0,drag=null,spin=0;
 const draw=()=>{
  const d=Math.min(devicePixelRatio||1,2),cap=Math.min(1,Math.sqrt(9e5/(cv.clientWidth*cv.clientHeight*d*d||1))),W=Math.round(cv.clientWidth*d*cap),H=Math.round(cv.clientHeight*d*cap);
  if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
  gl.viewport(0,0,W,H);
  const k=t%5.2,j=k<1?k:-1,e=Math.min(1,Math.max(0,(k-.12)/.85)),turn=(Math.floor(t/5.2)+e*e*(3-2*e))*Math.PI/2;let y=.045*Math.sin(t*1.5),sq=1,pop=.18*Math.sin(t*1.5);
  if(j>=0){const u=j;if(u<.18)sq=1-.10*Math.sin(u/.18*Math.PI/2);else if(u<.7){const a=(u-.18)/.52;y+=.34*4*a*(1-a);sq=1-.10*(1-a)*(a<.25?1-a*4:0)+.05*Math.sin(a*Math.PI);pop+=1.1*Math.sin(a*Math.PI);}else{const a=(u-.7)/.3;sq=1-.08*Math.sin(a*Math.PI);pop-=.4*Math.sin(a*Math.PI);}}
  gl.uniform2f(U.uR,W,H);gl.uniform1f(U.uT,t);gl.uniform1f(U.uYaw,Math.PI/4+.34*Math.sin(t*.7)+turn+spin+lx*.4);gl.uniform1f(U.uTilt,ly*.16);
  gl.uniform1f(U.uY,y);gl.uniform1f(U.uSq,sq);gl.uniform1f(U.uPop,pop);gl.uniform1f(U.uZoom,zoom);gl.uniform1f(U.uL,cv.dataset.tone==='light'?1:0);
  gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('is-on');
 };
 const loop=n=>{raf=0;if(!seen||document.hidden)return;const dt=Math.min((n-last)/1000||0,.05);last=n;t+=dt;lx+=(mx-lx)*.08;ly+=(my-ly)*.08;draw();if(!still.matches)raf=requestAnimationFrame(loop);};
 const go=()=>{if(!raf&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop);}};
 cv.gift={frame(s){t=s;draw();}};
 new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;go();}).observe(cv);
 new ResizeObserver(()=>{if(seen&&still.matches)draw();}).observe(cv);
 document.addEventListener('visibilitychange',go);
 const zone=cv.closest('[data-gift-zone]')||cv;
 zone.addEventListener('pointermove',e=>{const q=cv.getBoundingClientRect();if(drag!==null){spin-=(e.clientX-drag)*.01;drag=e.clientX;return;}mx=((e.clientX-q.left)/q.width-.5)*-2;my=((e.clientY-q.top)/q.height-.5)*2;mx=Math.max(-1,Math.min(1,mx));my=Math.max(-1,Math.min(1,my));});
 zone.addEventListener('pointerleave',()=>{mx=my=0;});
 cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId);});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{drag=null;});
}
document.querySelectorAll('canvas[data-gift3d]').forEach(mount);
})();
