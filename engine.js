'use strict';
// The film's own drawing engine (WebGL 2), made to run live in a page.
const CV=document.getElementById('film');
const gl=CV.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw new Error('no webgl2');
gl.getExtension('OES_texture_float_linear');
const ANI=gl.getExtension('EXT_texture_filter_anisotropic');
const log=s=>{throw new Error(s)};
let W=2,H=2;
// ---- maths
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,PI=Math.PI;
const rp=(t,a,d)=>cl((t-a)/d);
const sm=x=>x*x*(3-2*x),eo=x=>1-(1-x)**3,eo5=x=>1-(1-x)**5,ei=x=>x*x*x,eio=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
const back=(x,s=1.7)=>1+(s+1)*(x-1)**3+s*(x-1)**2;
const hash=(i,s=0)=>{const x=Math.sin(i*127.1+s*311.7+1.3)*43758.5453;return x-Math.floor(x)};
const lerp3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
const hex=(h,k=1)=>[(h>>16&255)/255*k,(h>>8&255)/255*k,(h&255)/255*k];
// spring track: keys [[t,target],...], w stiffness (rad/s), z damping; sampled deterministically
const TEND=33;
function spring(keys,w=14,z=.75){const dt=1/480,n=Math.ceil(TEND/dt)+2,a=new Float32Array(n);let x=keys[0][1],v=0,k=0;
 for(let i=0;i<n;i++){const t=i*dt;while(k+1<keys.length&&keys[k+1][0]<=t)k++;const K=keys[k],W0=K[2]||w,Z=K[3]||z;v+=(W0*W0*(K[1]-x)-2*Z*W0*v)*dt;x+=v*dt;a[i]=x}
 return t=>{const f=cl(t/dt,0,n-2),i=f|0;return a[i]+(a[i+1]-a[i])*(f-i)}}
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
const I=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const T=(x,y=0,z=0)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]);
const S=(x,y=x,z=1)=>new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]);
const RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])};
const RY=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])};
const RX=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])};
const M=(...m)=>m.reduce(mul);
const D=1800;
// What fits on the screen, in the film's units (1920 x 1080 around the middle; a phone gets 1100 across).
const X={w:1920,h:1080,tall:false,u:1};
// a view: w units across, looking at x,y
const view=(x=0,y=0,w=X.w)=>{const hh=w*X.h/X.w;return new Float32Array([2*D/w,0,0,0, 0,-2*D/hh,0,0, 2*x/w,-2*y/hh,0,-1, -2*x*D/w,2*y*D/hh,0,D])};
let VP,HUD,FR=null,JIT=[0,0];
function cam(c){return M(FR?view(...FR):HUD,T(0,0,c.z||0),RZ(c.r||0),RX(c.rx||0),RY(c.ry||0),T(-(c.x||0),-(c.y||0),0))}
// ---- gl helpers
const VS=`#version 300 es
layout(location=0) in vec2 a;uniform mat4 uM;uniform vec2 uS,uP,uJ;out vec2 p,q;
void main(){p=a*(uS+2.*uP);q=a+.5;vec4 c=uM*vec4(p,0.,1.);c.xy+=uJ*c.w;gl_Position=c;}`;
const HD=`#version 300 es
precision highp float;in vec2 p,q;out vec4 o;uniform vec2 uS;uniform float uA;
float rr(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
`;
function prog(vs,fs){const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))log('ERR '+gl.getShaderInfoLog(h)+fs.slice(0,200));gl.attachShader(P,h)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))log('ERR '+gl.getProgramInfoLog(P));
 const u={};const n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const f=gl.getActiveUniform(P,i);u[f.name.replace('[0]','')]=[gl.getUniformLocation(P,f.name),f.type,f.size]}
 return{P,u}}
let cur=null;
function use(p,v){if(cur!==p){gl.useProgram(p.P);cur=p}
 for(const k in v){const e=p.u[k];if(!e)continue;const x=v[k],l=e[0];switch(e[1]){case gl.FLOAT:e[2]>1?gl.uniform1fv(l,x):gl.uniform1f(l,x);break;case gl.FLOAT_VEC2:gl.uniform2fv(l,x);break;case gl.FLOAT_VEC3:gl.uniform3fv(l,x);break;case gl.FLOAT_VEC4:gl.uniform4fv(l,x);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(l,false,x);break;default:gl.uniform1i(l,x)}}}
const qb=gl.createBuffer(),qv=gl.createVertexArray();gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const quad=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
function bindT(t,u=0){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)}
function texFrom(src,mips=true,old){const t=old||gl.createTexture();bindT(t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mips){gl.generateMipmap(gl.TEXTURE_2D);if(ANI)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,8)}return t}
function fbo(w,h,mips){const t=gl.createTexture();bindT(t);const L=mips?Math.floor(Math.log2(Math.max(w,h)))+1:1;gl.texStorage2D(gl.TEXTURE_2D,L,gl.RGBA16F,w,h);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}}
let SCN,B1,B2,TARGET;
function size(w,h){if(w===W&&h===H)return;W=w;H=h;CV.width=w;CV.height=h;for(const f of[SCN,B1,B2])if(f){gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)}SCN=fbo(w,h);B1=fbo(w>>2,h>>2);B2=fbo(w>>2,h>>2)}
function to(f){TARGET=f;gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);gl.viewport(0,0,f.w,f.h)}
// ---- shapes
const pShape=prog(VS,HD+`uniform float uR,uSoft,uStroke;uniform vec4 uC0,uC1,uK0,uK1;uniform vec2 uG;uniform float uSw,uSwA;
void main(){float d=rr(p,uS*.5,uR);if(uSoft>0.){float x=clamp(.5-d/(2.*uSoft),0.,1.);x=x*x*(3.-2.*x);o=vec4(uC0.rgb,1.)*uC0.a*x*uA;return;}
float aa=max(fwidth(d),.001);float f=clamp(.5-d/aa,0.,1.);float g=clamp(dot(p/uS,uG)+.5,0.,1.);vec4 c=mix(uC0,uC1,g);c.rgb*=c.a;
if(uStroke>0.){float s=clamp(.5+(d+uStroke)/aa,0.,1.);vec4 k=mix(uK0,uK1,clamp(q.y,0.,1.));k.rgb*=k.a;c=mix(c,k+c*(1.-k.a),s);}
if(uSwA>0.){float b=(p.x+p.y*.45)/uS.x-uSw;c.rgb+=uSwA*exp(-b*b*90.)*c.a;}
o=c*f*uA;}`);
const v4=(c,a=1)=>c.length>3?c:[c[0],c[1],c[2],a];
// rect(M,w,h,r,color,{c1,g,stroke,k0,k1,a,sw,swa})
function rect(m,w,h,r,c,o={}){if((o.a??1)<=.002||w<=0||h<=0)return;const c0=v4(c);use(pShape,{uM:mul(o.vp||VP,m),uS:[w,h],uP:[2,2],uJ:JIT,uA:o.a??1,uR:Math.min(r,w/2,h/2),uSoft:0,uStroke:o.stroke||0,uC0:c0,uC1:o.c1?v4(o.c1):c0,uG:o.g||[0,1],uK0:o.k0?v4(o.k0):[1,1,1,.6],uK1:o.k1?v4(o.k1):(o.k0?v4(o.k0):[1,1,1,.1]),uSw:o.sw||0,uSwA:o.swa||0});
 if(o.add)gl.blendFunc(gl.ONE,gl.ONE);quad();if(o.add)gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
function glow(m,w,h,r,c,soft,a=1,o={}){if(a<=.002)return;use(pShape,{uM:mul(o.vp||VP,m),uS:[w,h],uP:[soft,soft],uJ:JIT,uA:a,uR:Math.min(r,w/2,h/2),uSoft:soft,uC0:v4(c)});
 if(o.add)gl.blendFunc(gl.ONE,gl.ONE);quad();if(o.add)gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
const pRing=prog(VS,HD+`uniform float uR,uWd,uF,uGl,uRot;uniform vec4 uC0,uC1;
void main(){float r=length(p);float an=atan(p.x,-p.y)/6.2831853;an=fract(an-uRot);float d=abs(r-uR)-uWd*.5;
if(uF<.9999){float e=uF*6.2831853,A=an*6.2831853;vec2 P=vec2(sin(A),-cos(A))*r;vec2 E=vec2(sin(e),-cos(e))*uR,Z=vec2(0.,-uR);float cap=min(length(P-E),length(P-Z))-uWd*.5;d=A<e?d:cap;}
float aa=max(fwidth(length(p)),.001);float f=clamp(.5-d/aa,0.,1.);vec4 c=mix(uC0,uC1,an);c.rgb*=c.a;o=c*f;if(uGl>0.){float g=exp(-max(d,0.)/uGl)*.55;o+=vec4(c.rgb*g*(1.-f),0.);}o*=uA;}`);
function ring(m,R,wd,f,c0,c1,o={}){if(f<=0||(o.a??1)<=.002||R<=0)return;const g=o.gl||0;use(pRing,{uM:mul(o.vp||VP,m),uS:[2*R+wd,2*R+wd],uP:[g*4+3,g*4+3],uJ:JIT,uA:o.a??1,uR:R,uWd:wd,uF:f,uGl:g,uRot:o.rot||0,uC0:v4(c0),uC1:v4(c1||c0)});quad()}
const pTex=prog(VS,HD+`uniform sampler2D uT;uniform vec4 uUV,uC0,uC1;uniform float uB,uSw,uSwA,uLit;uniform vec2 uCl;uniform vec4 uTx;uniform vec2 uNx;uniform float uMx;
vec4 s(vec2 u,float l){return textureLod(uT,u,l);}
void main(){vec2 u=uUV.xy+q*uUV.zw;if(p.y<uCl.x||p.y>uCl.y)discard;vec4 c;
if(uB>.4){vec2 px=uB*uTx.zw;float l=max(0.,log2(uB*uTx.x*.55));c=s(u,l)*.16;for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.);c+=s(u+vec2(cos(a),sin(a))*r*px,l)*.07;}}
else{c=texture(uT,u);if(uMx>0.)c=mix(c,texture(uT,u+uNx),uMx);}
vec4 t=mix(uC0,uC1,q.y);c*=vec4(t.rgb,1.)*t.a;c.rgb*=1.+uLit;
if(uSwA>0.){float b=(p.x+p.y*.45)/uS.x-uSw;c.rgb+=uSwA*exp(-b*b*60.)*c.a;}o=c*uA;}`);
// img(M,tex,w,h,{uv,a,blur,c,c1,clip,add})  tex={t,w,h}
function img(m,tx,w,h,o={}){const a=o.a??1;if(a<=.002)return;bindT(tx.t);const uv=o.uv||[0,0,1,1];const c=o.c?v4(o.c):[1,1,1,1];
 use(pTex,{uM:mul(o.vp||VP,m),uS:[w,h],uP:[0,0],uJ:JIT,uA:a,uT:0,uUV:uv,uC0:c,uC1:o.c1?v4(o.c1):c,uB:o.blur||0,uTx:[tx.w*uv[2]/w,0,uv[2]/w,uv[3]/h],uSw:o.sw||0,uSwA:o.swa||0,uCl:o.clip||[-1e5,1e5],uLit:o.lit||0,uNx:o.nx||[0,0],uMx:o.mx||0});
 if(o.add)gl.blendFunc(gl.ONE,gl.ONE);quad();if(o.add)gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
function canvasTex(w,h,k,f){const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const x=c.getContext('2d');x.scale(k,k);f(x,w,h);return{t:texFrom(c),w:c.width,h:c.height}}
// ---- post
const FV=`#version 300 es
layout(location=0) in vec2 a;out vec2 q;void main(){q=a+.5;gl_Position=vec4(a*2.,0.,1.);}`;
const FH=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D uT;`;
const pCopy=prog(FV,FH+`uniform float uK;void main(){o=vec4(texture(uT,q).rgb*uK,1.);}`);
const pBright=prog(FV,FH+`uniform vec2 uX;void main(){vec3 s=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec3 c=min(texture(uT,q+vec2(i,j)*uX).rgb,vec3(4.));float l=dot(c,vec3(.3,.55,.15));s+=c*smoothstep(1.,1.6,l);}o=vec4(s/9.,1.);}`);
const pBlur=prog(FV,FH+`uniform vec2 uX;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-12;i<13;i++){float k=exp(-float(i*i)/60.);s+=texture(uT,q+float(i)*uX).rgb*k;w+=k;}o=vec4(s/w,1.);}`);
const pPost=prog(FV,FH+`uniform sampler2D uB;uniform float uN,uV,uFlash,uCA;uniform vec3 uFC;
float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){vec2 d=(q-.5);vec3 c;if(uCA>0.){c.r=texture(uT,q-d*uCA).r;c.g=texture(uT,q).g;c.b=texture(uT,q+d*uCA).b;}else c=texture(uT,q).rgb;
c+=texture(uB,q).rgb*.6;float l=dot(d,d);c*=1.-uV*l;c=mix(c,uFC,uFlash);
c=mix(c,1.-exp(-(c-.0)),0.);vec3 x=max(c-.965,0.);c=min(c,.965)+.035*(1.-exp(-x/.05));
vec2 g=gl_FragCoord.xy;float r=h(g+uN*17.3)+h(g+uN*31.7+91.)-1.;c+=r*(1.6/255.);o=vec4(c,1.);}`);
function post(frame,v){gl.disable(gl.BLEND);to(B1);bindT(SCN.t);use(pBright,{uT:0,uX:[1.3/W,1.3/H]});quad();
 for(let k=0;k<2;k++){to(B2);bindT(B1.t);use(pBlur,{uT:0,uX:[(1+k*2)/B1.w,0]});quad();to(B1);bindT(B2.t);use(pBlur,{uT:0,uX:[0,(1+k*2)/B1.h]});quad()}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);bindT(SCN.t,0);bindT(B1.t,1);use(pPost,Object.assign({uT:0,uB:1,uN:frame%997,uV:.18,uFlash:0,uFC:[1,.95,.88],uCA:0},v));quad();gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE0)}
// ---- text
const FNT='"SF Pro Display",-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",Roboto,sans-serif';
let TK=2;
const mc=document.createElement('canvas').getContext('2d');const TC={};
function text(str,size,wt=700,sp=-.02,fam=FNT){const key=str+size+wt+sp+fam;if(TC[key])return TC[key];
 const k=size>200?1.25:TK,f=`${wt} ${size}px ${fam}`;mc.font=f;const chars=[...str],pos=[];let acc='';for(const c of chars){acc+=c;pos.push(mc.measureText(acc).width-mc.measureText(c).width+(pos.length)*sp*size)}
 const total=mc.measureText(str).width+(chars.length-1)*sp*size,pad=size*.28,gh=size*1.3+2*pad;const ws=chars.map(c=>mc.measureText(c).width);
 let x=0,y=0,mw=0;const cell=[];const MAXW=4000/k;chars.forEach((c,i)=>{const w=ws[i]+2*pad;if(x+w>MAXW){x=0;y+=gh}cell.push([x,y,w]);x+=w;mw=Math.max(mw,x)});
 const tx=canvasTex(mw,y+gh,k,g=>{g.font=f;g.fillStyle='#fff';g.textBaseline='alphabetic';chars.forEach((c,i)=>g.fillText(c,cell[i][0]+pad,cell[i][1]+pad+size*.98))});
 const cw=mw,ch=y+gh;const words=[];let wi=0;const wof=chars.map(c=>{const r=wi;if(c===' ')wi++;return r});
 return TC[key]={str,size,w:total,n:chars.length,chars,wof,nw:wi+1,wx:null,g:chars.map((c,i)=>({c,x:pos[i]-total/2+ws[i]/2,w:ws[i]+2*pad,h:gh,uv:[cell[i][0]/cw,cell[i][1]/ch,(ws[i]+2*pad)/cw,gh/ch]})),tx,dy:-(size*.98+pad-gh/2)+size*.35}}
// type(M,text,color,fn(i,word)->{x,y,z,s,sx,sy,r,rx,ry,a,b,c})
const G0={};
// numbers from one set of digits, so a running count makes no new pictures
function digits(str,size,wt,sp){const f=text('0123456789%',size,wt,sp),gs=[...str].map(c=>f.g['0123456789%'.indexOf(c)]),adv=gs.map(g=>g.w-2*size*.28+sp*size),w=adv.reduce((a,b)=>a+b,0)-sp*size;let x=-w/2;
 return{...f,str,w,n:gs.length,chars:[...str],wof:gs.map(()=>0),g:gs.map((g,i)=>{const q={...g,x:x+(adv[i]-sp*size)/2};x+=adv[i];return q})}}
function type(m,tt,c,fn,o={}){for(let i=0;i<tt.n;i++){if(tt.chars[i]===' ')continue;const g=tt.g[i],k=fn?fn(i,tt.wof[i],g):G0;if(k.a!==undefined&&k.a<=.002)continue;
 let q=M(m,T(g.x+(k.x||0),(k.y||0),k.z||0));if(k.rx)q=mul(q,RX(k.rx));if(k.ry)q=mul(q,RY(k.ry));if(k.r)q=mul(q,RZ(k.r));if(k.s!==undefined||k.sx!==undefined||k.sy!==undefined)q=mul(q,S((k.s??1)*(k.sx??1),(k.s??1)*(k.sy??1)));
 img(mul(q,T(0,tt.dy)),tt.tx,g.w,g.h,{uv:g.uv,a:(k.a??1)*(o.a??1),blur:k.b||0,c:k.c||c,c1:k.c?undefined:o.c1,vp:o.vp,clip:o.clip,lit:o.lit})}}
