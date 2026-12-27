'use strict';
// The staging of the Freefall film: every picture is a function of one time, t, which the page's scrolling sets.
const TX={},K={};let V,h,cur_t=0,OPEN=0,WARM=false;
const GROUND=hex(0x0A080B),EMB=hex(0xFF6233),EMBL=hex(0xFF8A5C),WHITE=[1,1,1],GREY=hex(0x9A959D),DIM=hex(0x5E5963),PAN='#1B191D';
const F=(w,s)=>`${w} ${s}px ${FNT}`;
// how loud the voice is: alive while the page rests
let LT=0;const loud=d=>{const x=LT-d;return .30+.26*Math.sin(x*2.3)*Math.sin(x*5.1+1)+.2*Math.max(0,Math.sin(x*3.7))};
const go=(t,a,d)=>sm(rp(t,a,d)), io=(t,a,d)=>eio(rp(t,a,d));
// a thing that comes and goes: alpha, matrix
function ap(t,a,b,x=0,y=0,o={}){const i=eo5(rp(t,a,o.d||.8)),u=go(t,b,.32);return{a:go(t,a,.35)*(1-u),m:M(T(x,y+(1-i)*(o.dy??34)),S(.97+.03*i-.012*u))}}
const RR=(x,X,Y,w,hh,r)=>{x.beginPath();x.roundRect(X,Y,w,hh,r)};
// a window: dark, a hairline of light on its edge
function panel(w,hh,f,o={}){return canvasTex(w,hh,TK,x=>{RR(x,1,1,w-2,hh-2,o.r||26);x.save();x.clip();x.fillStyle=o.bg||PAN;x.fillRect(0,0,w,hh);const g=x.createLinearGradient(0,0,0,hh);g.addColorStop(0,'rgba(255,255,255,.05)');g.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,hh);
 if(o.bar){x.fillStyle='rgba(255,255,255,.035)';x.fillRect(0,0,w,60);x.fillStyle='rgba(255,255,255,.07)';x.fillRect(0,60,w,1.5);for(let i=0;i<3;i++){x.fillStyle=['#EC6A5E','#F4BF4F','#61C554'][i];x.beginPath();x.arc(36+i*28,30,8.5,0,7);x.fill()}if(o.name){x.font=F(600,24);x.fillStyle='#C9C4CC';x.textAlign='center';x.fillText(o.name,w/2,39);x.textAlign='left'}}
 f&&f(x,w,hh);x.restore();RR(x,1,1,w-2,hh-2,o.r||26);const k=x.createLinearGradient(0,0,0,hh);k.addColorStop(0,'rgba(255,255,255,.26)');k.addColorStop(1,'rgba(255,255,255,.08)');x.strokeStyle=k;x.lineWidth=1.6;x.stroke()})}
const put=(q,tx,w,hh,sh=1)=>{if(q.a<=.002)return;glow(M(q.m,T(0,30)),w*.98,hh*.98,30,[0,0,0],70,.55*q.a*sh);img(q.m,tx,w,hh,{a:q.a})};
const word=(q,x,y,s,size,wt,c,o={})=>type(M(q.m,T(x+(o.l?text(s,size,wt,o.sp??-.01).w/2:0),y)),text(s,size,wt,o.sp??-.01),c,null,{a:q.a*(o.a??1)});
function dune(x,w,H_,c,k=1){let g=x.createLinearGradient(0,0,0,H_);g.addColorStop(0,c[0]);g.addColorStop(.62,c[1]);g.addColorStop(1,c[2]);x.fillStyle=g;x.fillRect(0,0,w,H_);g=x.createRadialGradient(w*.5,H_*.60,0,w*.5,H_*.60,w*.42);g.addColorStop(0,`rgba(255,150,96,${.55*k})`);g.addColorStop(1,'rgba(255,120,70,0)');x.fillStyle=g;x.fillRect(0,0,w,H_);
 [[.60,.075,.4,c[3]],[.72,.065,2.4,c[4]],[.86,.05,4.4,c[5]]].forEach(([y,am,ph,col])=>{x.beginPath();x.moveTo(0,H_);for(let i=0;i<=90;i++){const u=i/90;x.lineTo(u*w,H_*(y+am*Math.sin(u*4.2+ph)+am*.3*Math.sin(u*9+ph*2)))}x.lineTo(w,H_);x.closePath();const q=x.createLinearGradient(0,H_*(y-am),0,H_);q.addColorStop(0,col);q.addColorStop(1,c[5]);x.fillStyle=q;x.fill()})}
const DUSK=['#1B1420','#4A2230','#A8482F','#6E2A2C','#43192A','#1C0D18'];
const DW=1300,DH=690;
const LZ={};
{
 LZ.deskf=()=>canvasTex(X.w,X.h,Math.min(2,TK),(x,w,H_)=>{dune(x,w,H_,DUSK);const v=x.createLinearGradient(0,0,w*.7,0);v.addColorStop(0,'rgba(10,8,11,.55)');v.addColorStop(1,'rgba(10,8,11,0)');x.fillStyle=v;x.fillRect(0,0,w,H_);x.fillStyle='rgba(10,8,11,.42)';x.fillRect(0,0,w,44);x.fillStyle='rgba(255,255,255,.92)';x.font=F(700,21);x.fillText('Finder',62,30);x.font=F(500,21);['File','Edit','View','Window'].forEach((s,i)=>x.fillText(s,[150,206,266,334][i],30));x.textAlign='right';x.fillText('Fri 18 Dec  09:41',w-62,30);x.textAlign='left';
  RR(x,w/2-370,H_-128,740,92,27);x.fillStyle='rgba(255,255,255,.17)';x.fill();x.strokeStyle='rgba(255,255,255,.26)';x.lineWidth=1.6;x.stroke();const D=[['#F2EFEC','#CFC9C6'],['#5C6B7A','#36424F'],['#E9E4DF','#BEB6B0'],['#1F1C22','#1D1A20'],['#FF8A5C','#D9481F'],['#8C98A6','#566270'],['#D8B48A','#A17B51'],['#3A353E','#1F1C22']];
  D.forEach((c,i)=>{const X=w/2-370+18+i*89.2,Y=H_-117,g=x.createLinearGradient(0,Y,0,Y+70);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);RR(x,X,Y,70,70,17);x.fillStyle=g;x.fill();x.fillStyle=i==0||i==2?'rgba(40,34,42,.7)':'rgba(255,255,255,.88)';if(i==3){x.textAlign='center';x.fillStyle='#FF7547';x.font=F(700,14);x.fillText('FRI',X+35,Y+22);x.fillStyle='#fff';x.font=F(650,34);x.fillText('18',X+35,Y+55);x.textAlign='left'}else if(i%4==0){for(let k=0;k<3;k++){RR(x,X+20,Y+20+k*13,30-(k==2?11:0),5,2.5);x.fill()}}else if(i%4==1){x.beginPath();x.arc(X+35,Y+35,14,0,7);x.lineWidth=5;x.strokeStyle=x.fillStyle;x.stroke()}else if(i%4==2){RR(x,X+20,Y+21,30,28,5);x.fill()}else{x.beginPath();x.moveTo(X+26,Y+20);x.lineTo(X+48,Y+35);x.lineTo(X+26,Y+50);x.closePath();x.fill()}})});
 LZ.sun=()=>canvasTex(X.tall?1100:1920,X.tall?1500:1080,1,(x,w,H_)=>dune(x,w,H_,['#1A2230','#5E4A5C','#DB8259','#6D3B46','#3E2333','#170F18'],1));
 LZ.w1=()=>panel(600,400,(x,w)=>{x.fillStyle='#F3F0F4';x.font=F(700,34);x.fillText('Weekend plan',40,118);[['Book the table',1],['Reply about Saturday',1],['Export the photos',0],['Pack the camera',0]].forEach(([s,d],i)=>{const y=172+i*52;x.beginPath();x.arc(53,y,11,0,7);if(d){x.fillStyle='#FF6233';x.fill();x.strokeStyle='#fff';x.lineWidth=2.6;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(48,y);x.lineTo(52,y+4);x.lineTo(58.5,y-4);x.stroke()}else{x.strokeStyle='#6B6570';x.lineWidth=2;x.stroke()}x.fillStyle=d?'#8B8590':'#E2DDE5';x.font=F(500,25);x.fillText(s,82,y+9)})},{bar:1,name:'Notes'});
 LZ.w2=()=>panel(520,350,(x,w,H_)=>{x.save();x.beginPath();x.rect(0,62,w,H_);x.clip();x.translate(0,62);dune(x,w,H_-62,['#2A3140','#7C5560','#E08A5E','#7D4048','#4A2836','#1D121C'],.9);x.restore()},{bar:1,name:'Photos'});
 // ---- acts while you talk
 LZ.cal=()=>panel(560,520,(x,w)=>{x.fillStyle='#F3F0F4';x.font=F(700,36);x.fillText('December',40,66);x.fillStyle='#8B8590';x.font=F(500,36);x.fillText('2026',222,66);const X=i=>74+i*68.7;x.textAlign='center';x.font=F(600,20);'MTWTFSS'.split('').forEach((s,i)=>x.fillText(s,X(i),124));x.fillStyle='rgba(255,255,255,.08)';x.fillRect(40,142,w-80,1.5);
  for(let d=1;d<=31;d++){const i=d,cx=i%7,cy=i/7|0,xx=X(cx),y=190+cy*66;x.fillStyle=d==18?'#fff':cx>4?'#8B8590':'#E2DDE5';x.font=F(d==18?700:500,26);x.fillText(d,xx,y+9);if([3,9,16,22].includes(d)){x.fillStyle='#FF8A5C';x.beginPath();x.arc(xx,y+24,3,0,7);x.fill()}}});
 LZ.mus=()=>panel(560,520,(x,w)=>{x.save();RR(x,140,44,280,280,18);x.clip();x.translate(140,44);dune(x,280,280,DUSK,1.1);x.restore();x.textAlign='center';x.fillStyle='#F3F0F4';x.font=F(700,30);x.fillText('Evening Light',w/2,372);x.fillStyle='#8B8590';x.font=F(500,23);x.fillText('Playlist',w/2,404);
  x.fillStyle='#F3F0F4';const c=w/2;for(const s of[-1,1])for(const k of[0,17]){x.beginPath();x.moveTo(c+s*(84+k),473);x.lineTo(c+s*(66+k),462);x.lineTo(c+s*(66+k),484);x.closePath();x.fill()}});
 LZ.vol=()=>panel(180,520,(x,w)=>{x.fillStyle='rgba(255,255,255,.10)';RR(x,w/2-26,52,52,360,26);x.fill();x.fillStyle=x.strokeStyle='#C9C4CC';x.lineWidth=4;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(66,456);x.lineTo(76,456);x.lineTo(89,445);x.lineTo(89,483);x.lineTo(76,472);x.lineTo(66,472);x.closePath();x.fill();x.stroke();for(const r of[12,22]){x.beginPath();x.arc(94,464,r,-.7,.7);x.stroke()}});
 // ---- the week
 LZ.week=()=>panel(1500,570,(x,w,H_)=>{const L=110,cw=(w-L-20)/7;x.textAlign='center';['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach((s,i)=>{const X=L+cw*(i+.5);x.fillStyle='#8B8590';x.font=F(500,23);x.fillText(s,X-20,50);x.fillStyle='#E2DDE5';x.font=F(650,25);x.fillText(14+i,X+24,50);x.fillStyle='rgba(255,255,255,.07)';x.fillRect(L+cw*i,78,1.5,H_)});x.fillStyle='rgba(255,255,255,.10)';x.fillRect(0,78,w,1.5);x.textAlign='right';['11:00','12:00','13:00','14:00','15:00'].forEach((s,i)=>{const y=122+i*100;x.fillStyle='rgba(255,255,255,.06)';x.fillRect(L,y,w,1.5);x.fillStyle='#77717C';x.font=F(500,20);x.fillText(s,L-18,y+7)});x.textAlign='left';
  [[0,122,86,'Stand-up'],[1,272,140,'Design review'],[2,172,90,'Call'],[3,322,140,'Writing']].forEach(([d,y,k,s])=>{RR(x,L+cw*d+7,y+3,cw-14,k,10);x.fillStyle='rgba(255,255,255,.075)';x.fill();RR(x,L+cw*d+7,y+3,5,k,2.5);x.fillStyle='#77717C';x.fill();x.fillStyle='#B4AEB8';x.font=F(550,21);x.fillText(s,L+cw*d+24,y+34)})});
 LZ.lunch=()=>canvasTex(182,144,2,(x,w,H_)=>{RR(x,0,0,w,H_,12);const g=x.createLinearGradient(0,0,0,H_);g.addColorStop(0,'#FF7547');g.addColorStop(1,'#E9501F');x.fillStyle=g;x.fill();x.fillStyle='#fff';x.font=F(700,25);x.fillText('Lunch',18,38);x.font=F(500,20);x.fillStyle='rgba(255,255,255,.85)';x.fillText('12:30 – 14:00',18,66)});
 // ---- export
 LZ.exp=()=>panel(1040,330,(x)=>{x.save();RR(x,48,104,150,150,16);x.clip();x.translate(48,104);dune(x,150,150,DUSK,1);x.restore();x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.arc(123,179,30,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(114,163);x.lineTo(139,179);x.lineTo(114,195);x.closePath();x.fill();x.fillStyle='#F3F0F4';x.font=F(700,33);x.fillText('Holiday film',238,146)},{bar:1,name:'Export'});
 LZ.check=()=>canvasTex(100,100,2,x=>{x.strokeStyle='#fff';x.lineWidth=11;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(26,52);x.lineTo(43,69);x.lineTo(75,33);x.stroke()});
 // ---- the player
 const PW=1180,PH=640;const player=(f)=>panel(PW,PH,(x,w,H_)=>{f(x,w,H_);const g=x.createLinearGradient(0,H_-190,0,H_);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,H_-190,w,190)},{r:26});
 LZ.vid=()=>player((x,w,H_)=>dune(x,w,H_,['#1A2230','#5E4A5C','#DB8259','#6D3B46','#3E2333','#170F18'],1));
 LZ.adv=()=>player((x,w,H_)=>{const g=x.createLinearGradient(0,0,w,H_);g.addColorStop(0,'#D9D5D1');g.addColorStop(1,'#A9A4A1');x.fillStyle=g;x.fillRect(0,0,w,H_);x.fillStyle='#2A262C';x.textAlign='center';x.font=F(700,76);x.fillText('Something you',w/2,H_/2-34);x.fillText('didn’t ask for.',w/2,H_/2+52);x.textAlign='left';RR(x,36,36,62,38,9);x.fillStyle='#2A262C';x.fill();x.fillStyle='#fff';x.font=F(650,22);x.fillText('Ad',54,63)});
 LZ.skip=()=>canvasTex(210,72,2,(x,w,H_)=>{RR(x,1,1,w-2,H_-2,14);x.fillStyle='rgba(18,15,20,.92)';x.fill();x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1.8;x.stroke();x.fillStyle='#fff';x.font=F(650,28);x.fillText('Skip ad',30,46);x.beginPath();x.moveTo(152,25);x.lineTo(168,36);x.lineTo(152,47);x.closePath();x.fill();RR(x,171,25,4.5,22,2);x.fill()});
 // ---- the message
 LZ.msg=()=>panel(1000,400,(x,w,H_)=>{x.fillStyle='#8B8590';x.font=F(500,26);x.fillText('To',44,112);x.fillStyle='#E2DDE5';x.font=F(600,26);x.fillText('Emma',88,112);x.fillStyle='rgba(255,255,255,.08)';x.fillRect(0,140,w,1.5);x.fillStyle='#F3F0F4';x.font=F(500,34);x.fillText('Lunch on Saturday, half past twelve?',44,206)},{bar:1,name:'New Message'});
 // ---- shown how
 LZ.play=()=>canvasTex(60,60,2,x=>{x.fillStyle='#F3F0F4';x.beginPath();x.moveTo(17,10);x.lineTo(50,30);x.lineTo(17,50);x.closePath();x.fill()});
 LZ.app=()=>panel(1240,620,(x,w,H_)=>{x.save();RR(x,44,102,616,474,14);x.clip();x.translate(44,102);dune(x,616,474,['#2A3140','#7C5560','#E08A5E','#7D4048','#4A2836','#1D121C'],.9);x.restore();const X=704,W_=492;x.fillStyle='#F3F0F4';x.font=F(700,34);x.fillText('Your print',X,132);
  [['Size','30 × 40 cm',186],['Delivery','Express',290]].forEach(([a,b,y])=>{x.fillStyle='#8B8590';x.font=F(500,22);x.fillText(a,X,y-14);RR(x,X,y,W_,56,12);x.fillStyle='rgba(255,255,255,.08)';x.fill();x.fillStyle='#E2DDE5';x.font=F(550,25);x.fillText(b,X+20,y+37);x.strokeStyle='#8B8590';x.lineWidth=3;x.beginPath();x.moveTo(X+W_-36,y+24);x.lineTo(X+W_-28,y+32);x.lineTo(X+W_-20,y+24);x.stroke()});
  x.fillStyle='rgba(255,255,255,.09)';x.fillRect(X,382,W_,1.5);x.fillStyle='#F3F0F4';x.font=F(700,29);x.fillText('Total',X,430);x.textAlign='right';x.fillText('€24.00',X+W_,430);RR(x,X,470,W_,76,16);x.fillStyle='#F1EDEA';x.fill();x.fillStyle='#1B191D';x.textAlign='center';x.font=F(680,29);x.fillText('Pay €24.00',X+W_/2,518);x.textAlign='left'},{bar:1,name:'Order a print'});
}
for(const k in LZ)Object.defineProperty(TX,k,{configurable:true,get(){const t=LZ[k]();Object.defineProperty(TX,k,{value:t,configurable:true});return t}});
const PROG=[[0,0],[.22,.26],[.38,.34],[.62,.68],[.80,.82],[1,1]];
function prog_(q){for(let i=0;i<PROG.length-1;i++)if(q<=PROG[i+1][0])return mix(PROG[i][1],PROG[i+1][1],sm((q-PROG[i][0])/(PROG[i+1][0]-PROG[i][0])));return 1}
function dart(x,y,a,press=0,m=I()){if(a<=0)return;const g=M(m,T(x+22,y+34),S(1-.1*press));img(M(g,T(5,12)),TX.dart,122,122,{c:[0,0,0,.6],blur:9,a});img(g,TX.dart,122,122,{a})}
function tick(x,y,s,a,m=I()){rect(M(m,T(x,y)),s,s,s/2,EMB,{a});img(M(m,T(x,y+1)),TX.check,s*.8,s*.8,{a})}

// ---- the staging: a moving camera, and four worlds (dark, dusk, ember, daylight)
const PERS=z=>1800/(1800-z),ZF=f=>1800*(1-1/f),eq=x=>x<.5?8*x**4:1-(-2*x+2)**4/2,ein=x=>x*x*x*x;
const lr=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
const CUT1=4.56,DIP=6.62,IRIS=11.02,FALL=13.80,RISE=16.62,WHIP=21.24,SIDE=23.70,ASK=26.86,CLOSE=28.56;
const L=-868;
const EG0=hex(0xD8431C),EG1=hex(0x5E1410),INK=hex(0x2A262C);
function tracks(){
 const s=(k,w=10)=>spring(k,w,1);
 K.oA=[s([[0,0],[3.2,P2(-560,0)]],12),s([[0,X.oy],[3.28,P2(-60,X.h*.30)]],9),s([[0,X.ok],[3.28,P2(3.5,2.4)]],9)];
 K.oB=X.tall?[()=>0,()=>X.h*.30,()=>2.4]:[s([[0,0],[5.80,-640]],10),s([[0,-416],[5.80,262]],10),s([[0,1.5],[5.80,1.85]],10)];
 K.fx=s([[0,375],[h.steps[0]-.24,45],[ASK,570]],9);K.fw=s([[0,1300],[h.steps[0]-.24,1360],[ASK,860]],9);
 K.zd=s([[0,ZF(2.2)],[CUT1-.06,0]],9);
 K.lx=s([[0,0],[h.music-.34,2100]],13);
 const b=(k,w,z)=>spring(k,w,z);K.nud=b([[0,0],[h.pop,1]],17,.72);K.pop=b([[0,0],[h.pop-.02,1]],19,.70);K.lev=s([[0,.86],[h.down,.2]],10);K.pl=s([[0,0],[h.music,1]],26);K.cir=b([[0,0],[h.calendar+.16,1]],20,.7);
 K.wx=s([[0,60],[h.flip-.1,330]],8);K.wz=s([[0,-500],[IRIS+.02,330],[h.flip-.1,520]],8);K.wr=s([[0,1.05],[IRIS+.02,.36],[h.flip-.1,.26]],8);K.wy=s([[0,-.4],[IRIS+.12,-.2],[h.flip-.1,.10]],8);
 K.day=s([[0,4],[h.flip-.08,5]],10);
 K.dx=s([[0,1040],[19.15,790],[h.skipshown+.08,716]],9);K.dy=s([[0,680],[19.15,430],[h.skipshown+.08,366]],9);
 K.mz=s([[0,0],[h.count[0]-.14,-700]],9);K.mr=s([[0,-.62],[WHIP+.02,-.30],[h.count[0]-.14,-.5]],7);
 K.rx=s([[0,0],[h.count[0]-.14,1]],10);K.rc=s([[0,0],[SIDE+.06,1]],10);
 K.pz=s([[0,-120],[h.steps[0]-.24,ZF(1.5)],[ASK,ZF(.95)]],9);K.px=s([[0,-400],[h.steps[0]-.24,150],[ASK,-330]],9);K.py=s([[0,0],[h.steps[0]-.24,-60],[h.steps[1]-.14,-5],[h.steps[2]-.14,70],[ASK,0]],10);K.pr=s([[0,-.9],[SIDE+.1,-.20],[h.steps[0]-.24,0],[ASK,-.12]],8);
 K.dkx=s([[0,560],[4.7,-60],[5.12,48],[5.9,-30]],11);K.dky=s([[0,240],[4.7,470],[5.62,330],[5.9,500]],11);
 K.q=s([[0,0],[h.question-.12,1]],11);
}
function orbAt(t){const o=t<CUT1?K.oA:K.oB;let x=o[0](t),y=o[1](t),k=o[2](t);
 if(t<CUT1){const d=ein(rp(t,4.30,.27));k*=1+P2(16,30)*d;x*=1-d;y=mix(y,0,d)}
 if(t>CLOSE+.1){x=0;y=mix(-20,X.oy,eo(rp(t,CLOSE+.25,.6)));k=X.ok*mix(9,1,eo5(rp(t,CLOSE+.2,.6)))}
 return{x,y,k,R:34*k}}
// the camera flies at a point P (world): c = where it was, q = how much of the way sideways is left, e = how far in (0..1), k1 = how large at the end
function fly(P,c,q,e,k1){const k0=1800/(1800-(c.z+P[2])),k=k0*Math.pow(k1/k0,e);return{x:P[0]-(P[0]-c.x)*k0*q/k,y:P[1]-(P[1]-c.y)*k0*q/k,z:1800-1800/k-P[2]}}
// a round opening in a sheet of colour
const hole=(x,y,r,c,a=1)=>{if(r<1500)ring(T(x,y),r+1300,2600,1,c,null,{a})};
const calM=(t,flat)=>M(T(400,20),RY((-.24+.10*Math.sin(t*.9))*(1-flat)),S(1.32));
const at3=(m,x,y)=>{const p=mul(m,T(x,y));return[p[12],p[13],p[14]]};
const lit=(at,t,base,on)=>lerp3(base,on,go(t,at-.05,.16));
// big words, one after another as they are said; lines=[[text,firstWord],...]
const css=c=>`rgb(${c.map(x=>Math.round(x*255)).join()})`;
const WORDS=new Map();let SHOWN=new Set();
function line(key,make){let e=WORDS.get(key);if(!e){e=make();WORDS.set(key,e);document.getElementById('words').append(e.el)}SHOWN.add(e);if(!e.on){e.on=true;e.el.hidden=false}return e}
function hideWords(){for(const e of WORDS.values())if(e.on&&!SHOWN.has(e)){e.on=false;e.el.hidden=true}SHOWN=new Set()}
function words(kind,lines,o){const el=document.createElement('p');el.className=kind;el.hidden=true;el.style.setProperty('--x',o.x);el.style.setProperty('--y',o.y);el.style.setProperty('--s',o.size);const w=[];
 lines.forEach(s=>{const d=document.createElement('span');d.className='ln';s.split(' ').forEach((t,i)=>{if(i)d.append(' ');const x=document.createElement('span');x.textContent=t;d.append(x);w.push(x)});el.append(d,' ')});return{el,w,was:[]}}
function pose(e,i,a,x,y,b,c){const s=a<.004?'0':a>.996&&b<.05&&Math.abs(y)<.003&&Math.abs(x)<.003?'1'+c:`${a.toFixed(3)},${x.toFixed(3)},${y.toFixed(3)},${b.toFixed(1)},${c}`;if(e.was[i]===s)return;e.was[i]=s;const st=e.w[i].style;
 st.opacity=s==='0'?0:a;st.transform=s==='0'||s[0]==='1'&&s[1]!=='.'&&s[1]!==','?'none':`translate(${x}em,${y}em)`;st.filter=b>.4&&s!=='0'?`blur(${b/40}em)`:'none';if(c)st.color=c}
// big words, one after another as they are said; lines=[[text,firstWord],...]
function say(id,lines,a,b,o={}){const t=cur_t;if(WARM||t<a||t>b+.3)return;const size=o.size||124,on=o.on||WHITE,u=go(t,b,.2),e=line(id+a,()=>words('say '+id,lines.map(l=>l[0]),{x:o.x??L,y:(o.y??-150)-size*.55,size}));let i=0;
 lines.forEach(([s,w0])=>s.split(' ').forEach((_,w)=>{const q=rp(t,Math.max((o.min||0)+w*.07,V[id].words[w0+w][1])-.12,.42),k=eo5(q);pose(e,i++,sm(cl(q*2))*(1-u),0,(1-k)*.42-u*.32,(1-k)*9+u*7,css(o.key&&o.key.includes(w0+w)?o.kc||EMBL:on))}))}
// what it means, small and always in the same corner
function label(str,a,b,c=WHITE){const t=cur_t;if(WARM||t<a||t>b+.25)return;const u=go(t,b,.2),e=line(str,()=>words('means',[str],{x:L,y:-440-32,size:58}));e.w.forEach((_,w)=>{const q=rp(t,a+w*.04,.5),k=eo5(q);pose(e,w,sm(cl(q*1.8))*(1-u),(1-k)-u,0,(1-k)*6+u*5,css(c))})}
const full=(c,a=1,o={})=>rect(I(),X.w*1.08,X.h*1.08,0,c,{a,vp:HUD,...o});
const P2=(a,b)=>X.tall?b:a;
// where a point of a picture lands on the screen
const seen=(vp,m,x,y)=>{const p=mul(mul(vp,m),T(x,y));return[p[12]/p[15]*X.w/2,-p[13]/p[15]*X.h/2]};
// a phone looks closer: x and width of the view in each scene, k = how far it may leave the middle
const near=(x,w,k=1,up=0)=>{w*=X.w/1100;FR=X.tall?[x*k,(up-.07*X.h)*k*w/X.w,w]:null};
const emberGround=(a=1)=>{full(EG0,a,{c1:EG1,g:[.35,.75]});glow(T(-500,-420),500,200,100,[1,.52,.24],620,.35*a,{add:true,vp:HUD})};

const WCW=(1500-130)/7;
let SENDAT=[0,0,31];
function scene(t){cur_t=t;FR=null;VP=HUD=view();full(GROUND);const o=orbAt(t),v=loud(0),HX=X.w/2,HY=X.h/2,LO=HY*.0625-33.75,AY=Math.max(-440,-HY+72/X.u+40);
 const warm=(x,y,a)=>glow(T(x,y),700,240,120,[1,.35,.17],560,a,{add:true});
 // ---- you say it
 if(t<CUT1){warm(0,60,.06*go(t,3.2,.8));glow(T(o.x,o.y),20,20,10,[1,.35,.17],430,.15*(1+.5*v),{add:true});
  if(t>3.2){const i=eo5(rp(t,3.34,.6)),u=go(t,4.30,.16);for(let k=0;k<66;k++){const x=P2(-240,-520)+k*P2(18.5,16),d=k/66,a=loud(d*.5),n=.3+.7*Math.abs(Math.sin(k*1.9+LT*4)*Math.cos(k*.47-LT*2.5));if(d>i)break;rect(T(x,P2(190,60)),6,6+420*a*n*(1-d*.75),3,lerp3(EMBL,WHITE,.25+.5*d),{a:(1-u)*(1-d*d)*.95})}
   say('say',[['You say it.',0]],3.4,4.26,{size:210,x:-240,y:-40})}}
 // ---- your Mac does it: the whole frame is the Mac
 if(t>=CUT1&&t<DIP){const u=rp(t,DIP-.44,.44),e=u*u*(.35+.65*u),c0={x:12*Math.sin(t),y:0,z:K.zd(t)},c=fly([-52.5,(HY-73.8)*1.0625-LO,0],c0,1-sm(cl(u*1.35)),e,30*X.kk);FR=null;VP=cam({...c,ry:.05*(1-rp(t,4.5,2))*(1-sm(cl(u*2)))});
  full(hex(0x1C0D18));
  img(T(0,-LO),TX.deskf,X.w*1.0625,X.h*1.0625);
  const w=(a,tx,x,y,ww,hh,fx,z)=>{const i=eo5(rp(t,a,.6));if(i<=0)return;put({a:go(t,a,.16)*(1-go(t,DIP-.16,.1)),m:M(T(mix(fx,x,i),mix(440,y,i),z*i),RY((1-i)*.9-.10),S(mix(.15,1.18,i)))},tx,ww,hh)};
  w(h.w1,TX.w1,P2(330,-90),P2(-60,-70),600,400,-60,40);w(h.w2,TX.w2,P2(640,130),P2(150,190),520,350,48,150);const c_=Math.max(1-Math.abs(rp(t,h.w1-.1,.2)*2-1),1-Math.abs(rp(t,h.w2-.1,.2)*2-1),1-Math.abs(rp(t,DIP-.36,.16)*2-1));dart(K.dkx(t),K.dky(t)+HY-540-LO,1-go(t,DIP-.22,.1),c_);
  VP=HUD;{const r=Math.pow(rp(t,CUT1+.02,.40),1.9)*1400;hole(0,0,r,EMB);if(r>0&&r<1390)ring(T(0,0),r,mix(30,8,r/1400),1,[1,.72,.52],null,{a:.9*(1-r/1300)})}
  say('mac',[['Your Mac',0],['does it.',2]],4.5,5.72,{size:176,y:-80,x:L+10});
  const v_=go(t,5.86,.2)*(1-go(t,DIP-.2,.2));glow(T(P2(-960,0),P2(-80,-HY)),P2(700,1100),500,200,hex(0x0A080B),380,.55*v_)}
 // ---- acts while you talk: one item after another, at the speed of the voice
 if(t>=DIP&&t<IRIS){full(GROUND);const pull=1-eo5(rp(t,DIP,.72)),u=rp(t,IRIS-.72,.72),ez=Math.pow(cl((u-.26)/.74),2.1),flat=Math.max(sm(cl(pull*1.5)),sm(cl(ez*3))),cm=calM(t,flat),P=at3(cm,-280+74+4*68.7,-260+190+131.7),x=K.lx(t),sp=(K.lx(t+.02)-K.lx(t-.02))/.04;
  warm(420-Math.min(x,300)*.12+200,60,.10);
  const c=u>0?fly(P,{x,y:0,z:0},1-eio(cl(u/.60)),ez,36*X.kk):fly(P,{x,y:0,z:0},1-sm(cl(pull*1.45)),pull,32.84*X.kk);near(400,1080,(1-pull)*(1-eio(cl(u/.6))));VP=cam({...c,ry:u>0?-.16*Math.sin(PI*cl(u/.6)):cl(sp/26000,-.2,.2)});
  put({a:1,m:cm},TX.cal,560,520);const ci=K.cir(t),d18=1-go(t,IRIS-.14,.1);if(ci>0){const q=M(cm,T(-280+74+4*68.7,62));rect(q,54*ci,54*ci,27*ci,EMB);type(M(q,T(0,0)),text('18',26,700,0),WHITE,null,{a:d18})}
  if(t>h.music-.5&&t<IRIS-.2){const G=M(T(2500,20),RY(-.24+.10*Math.sin(t*.9)-.05*K.nud(t))),n=K.nud(t),m=M(G,T(-98*n,0),S(1.32));put({a:1,m},TX.mus,560,520);const pl=K.pl(t),f=.16+.02*Math.max(0,t-h.music),bt=t<h.music?0:Math.exp(-(LT%.5)*7)*K.lev(t)/.86;
   if(bt>0)rect(M(m,T(0,-76)),280+10*bt,280+10*bt,20,WHITE,{a:0,stroke:3,k0:[1,.6,.42,.8*bt],k1:[1,.4,.2,.5*bt]});
   rect(M(m,T(0,168)),440,5,2.5,[1,1,1,.14]);rect(M(m,T(-220+220*f,168)),440*f,5,2.5,WHITE);img(M(m,T(2,213),S(1-.4*pl)),TX.play,54,54,{a:1-pl});for(const s_ of[-8.5,8.5])rect(M(m,T(s_*pl,213)),9,30*pl,3,hex(0xF3F0F4),{a:pl});
   for(let i=0;i<5;i++){const v_=K.lev(t)/.86,hh=5+pl*v_*(8+15*Math.abs(Math.sin(LT*(7.3+i*1.7)+i*1.9)));rect(M(m,T(104+i*9,101-hh/2)),4.5,hh,2.2,EMBL,{a:pl})}
   const p=K.pop(t);if(p>.01){const g=M(G,T(mix(250,392,p),0,50*p),S(.98*mix(.35,1,p)));put({a:cl(p*2.2),m:g},TX.vol,180,520,1.2);const H_=360*K.lev(t);rect(M(g,T(0,-260+412-H_/2)),52,H_,26,hex(0xF6F2F0),{a:cl(p*2.2)})}}
  VP=HUD;label('Acts while you talk.',DIP+.16,IRIS-.72);
  if(t>IRIS-.03)full(EMB,go(t,IRIS-.03,.03))}
 VP=HUD;if(t>5.9&&t<10.6){say('day',[['Open my',0],['calendar,',2]],DIP-.06,V.day.words[3][1]-.27,{key:[2],min:DIP+.1});say('day',[['play some',3],['music',5]],V.day.words[3][1]-.2,V.day.words[6][1]-.27,{key:[5]});say('day',[['and turn',6],['it down.',8]],V.day.words[6][1]-.2,10.12,{key:[9]})}
 // ---- keeps up: the week, close, on ember
 if(t>=IRIS&&t<FALL-.06){emberGround();full(EMB,1-go(t,IRIS,.3));const dr=Math.pow(rp(t,FALL-.38,.36),2.4),up=1-eo5(rp(t,IRIS+.02,.62));near(400,900,1,250);VP=cam({x:K.wx(t),y:-95,z:K.wz(t),rx:K.wr(t)+.5*dr,ry:K.wy(t),r:-.03*(1-rp(t,IRIS,2.6))});
  const m=T(150,130+950*up+1250*dr),cw=WCW,X=d=>-750+110+cw*(d+.5),y=62;put({a:1,m},TX.week,1500,570);
  rect(M(m,T(X(4)+24,-243)),46,46,23,EMB);type(M(m,T(X(4)+24,-242)),text('18',25,700,0),WHITE);
  const i=eo5(rp(t,h.friday-.14,.5));if(i>0){const d=K.day(t),li=Math.sin(cl(d-4)*PI),mv=go(t,h.flip,.3);if(mv>0)rect(M(m,T(X(4),y)),182,144,12,[1,.38,.2,.05],{a:mv,stroke:2,k0:[1,.5,.32,.7],k1:[1,.5,.32,.7]});
   glow(M(m,T(X(d),y+14+30*li)),178,140,14,[0,0,0],34+30*li,.5*i);img(M(m,T(X(d),mix(-420,y,i),mix(500,8+90*li,i)),S(1)),TX.lunch,182,144,{a:go(t,h.friday-.14,.1)})}
  VP=HUD;say('lunch',[['Lunch on Friday.',0]],10.98,V.lunch.words[3][1]-.27,{y:-318});say('lunch',[['No, Saturday.',3]],h.flip-.6,FALL-.24,{y:-318});label('Keeps up when you change your mind.',IRIS+.12,FALL-.24);
  if(t>FALL-.16){const k=eq(rp(t,FALL-.2,.2))}}
 // ---- waits: the ember falls together into a bar that crosses the frame
 if(t>=FALL-.06&&t<RISE+.24){full(GROUND);const p=prog_(rp(t,h.race-.45,h.full-h.race+.45)),k=eio(rp(t,FALL-.06,.44)),r=Math.pow(rp(t,RISE-.02,.26),2.2),gone=1-go(t,RISE-.16,.14),by=P2(130,240),w=Math.max(14,X.w*p),dn=go(t,h.full+.10,.14),dk_=go(t,h.full+.24,.16);
  warm(-HX+X.w*p,by,.13);
  if(k>=1&&r<=0){for(let i=0;i<=P2(48,24);i++){const x=-HX+i*X.w/P2(48,24),on=x<-HX+w;rect(T(x,by+46),2,i%6?14:30,1,on?EMBL:hex(0x3A353E),{a:.9})}rect(T(0,by),X.w,16,0,[1,1,1,.09])}
  const A=[-HX-20,-HY-20,X.w+40,X.h+40],B=[-HX,by-8,w,16],b=lr(A,B,k);
  if(r<=0){rect(T(b[0]+b[2]/2,b[1]+b[3]/2),b[2],b[3],0,lerp3(EG0,EMBL,k),{c1:lerp3(EG1,EMB,k),g:[mix(.35,1,k),mix(.75,0,k)]});if(k<1)glow(T(-500,-420),500,200,100,[1,.52,.24],620,.35*Math.pow(1-k,3),{add:true});if(k>=1)glow(T(-HX+w,by),10,16,8,[1,.55,.3],120,.55*(1-dn),{add:true})}
  const num=Math.round(prog_(rp(t,h.race-.45,h.full-h.race+.45))*100)+'%',nz=1+.10*rp(t,FALL,2.4),ni=eo5(rp(t,FALL+.2,.5));
  if(dn<1){const tt=digits(num,360,700,-.05);type(M(T(P2(470,0),P2(-130,0)+(1-ni)*160),S(nz*(1-.12*rp(p,.93,.07))*(1-.25*dn))),tt,WHITE,()=>({a:go(t,FALL+.2,.2)*(1-dn),b:dn*14}))}
  if(dk_>0&&r<=0&&gone>0){const dn=dk_*gone,e=eo5(rp(t,h.full+.22,.45));tick(P2(500,0),P2(-190,-60),mix(330,230,e),dn);const tt=text('Saved to Movies',74,660,-.02);type(T(P2(500,0),P2(10,140)+(1-e)*50),tt,WHITE,null,{a:dn})}
  const uo=RISE-.06;say('save',[['When it’s',0],['done,',2],['save it.',3]],V.save.at-.1,uo,{key:[2],y:-250});label('Waits for the right moment.',FALL+.2,uo);
  if(r>0){const H_=mix(16,X.h*1.35,r),w_=Math.pow(rp(t,RISE+.03,.21),2)*X.h;rect(T(0,mix(by,0,r)),X.w+40,H_,0,EMB);rect(T(0,mix(by,0,r)),X.w+40,w_,0,hex(0xF0ECE8))}}
 // ---- catches the button: daylight, then the film itself
 if(t>=RISE+.22&&t<WHIP+.32){const hit=h.skiphit,k=t>=hit+.02,wy=-(X.h+100)*eq(rp(t,WHIP-.22,.5)),pu=eio(rp(t,18.95,1.0)),B=[700,350,0],r=t<hit+.02?0:Math.pow(rp(t,hit+.02,.40),1.7)*1400,FL=hex(0xD8D2CD);FR=null;const cov=Math.max(X.w/2060,X.h/1140,.001),by=X.h/2-P2(40,430),bw=X.w-P2(160,140);
  if(k){VP=cam({x:0,y:0,z:ZF(1.22-.22*eo5(rp(t,hit,.8)))});const m=T(0,wy);img(m,TX.sun,P2(2100*Math.max(1,cov),X.w*1.1),P2(1181*Math.max(1,cov),X.h*1.1));const f=.31+.012*(t-hit);rect(M(m,T(0,by)),bw,8,4,[1,1,1,.3]);rect(M(m,T(-bw/2+bw/2*f,by)),bw*f,8,4,EMB)}
  VP=HUD;if(k)hole(0,0,r,FL);
  near(0,mix(1660,1100,pu),1-pu);const ex=X.w*(FR?1.8:1)+1900,ey=X.h*(FR?1.66:1)+900;VP=cam(fly(B,{x:0,y:0,z:0},1-pu,pu,P2(2.3,2)));
  if(!k){rect(T(700,350),ex,ey,0,FL);rect(I(),X.w*P2(1.1,2),X.h*P2(1.1,2),0,hex(0xF3EFEB),{c1:hex(0xCFC8C3)});full(hex(0xF0ECE8),1-go(t,RISE+.22,.25));const ou=go(t,18.95,.3);[['Something you',-250],['didn’t ask for.',-60]].forEach(([s,y],i)=>type(T(0,y),text(s,P2(196,210),740,-.04),INK,(j,w)=>{const q=eo5(rp(t,RISE+.22+(i*2+w)*.05,.5));return{y:(1-q)*90-ou*60,a:sm(cl(q*1.5))*(1-ou),b:(1-q)*12+ou*14}}));
   rect(T(P2(840,-660),P2(AY,-400)),74,46,11,INK,{a:1-ou});type(T(P2(840,-660),P2(AY+1,-399)),text('Ad',27,680,0),WHITE,null,{a:1-ou});const f=.04+.5*cl((t-h.ad)/3.5);rect(T(0,P2(500,560)),P2(1760,1460),8,4,[0,0,0,.16]);rect(T(P2(-880,-730)*(1-f),P2(500,560)),P2(1760,1460)*f,8,4,hex(0xE9A91F));full(FL,go(t,19.1,.8))}
  const pr=1-Math.abs(rp(t,hit-.1,.2)*2-1),rd=t>=h.skipshown,bo=1-go(t,hit+.03,.12),bi=eo5(rp(t,RISE+.4,.5)),g=M(T(700,350+(1-bi)*60),S(1.3*(rd?1+.10*Math.exp(-(t-h.skipshown)*9)*Math.cos((t-h.skipshown)*18):1)*(1-.07*pr)*(1-.25*(1-bo))));
  if(bo>0){const s_=go(t,h.skipshown-.04,.08);rect(g,210,72,14,[.07,.06,.08,.30],{a:bi*(1-s_)});for(let n=3;n>0;n--){const a=h.skipshown-n,al=(n==3?1:go(t,a,.1))*(1-go(t,a+1-(n==1?.04:0),.1));if(al>0)type(g,text('Skip in '+n,28,620,-.005),WHITE,null,{a:bi*al})}img(g,TX.skip,210,72,{a:s_*bo});
   if(rd&&t<h.skipshown+.5){const e=eo5(rp(t,h.skipshown,.5));rect(g,210+44*e,72+44*e,14+22*e,WHITE,{a:0,stroke:3,k0:[...EMB,1-e],k1:[...EMB,1-e]})}}
  dart(K.dx(t),K.dy(t),go(t,19.2,.16)*(1-go(t,hit+.1,.16)),pr);
  VP=HUD;if(r>0&&r<1390)ring(T(0,0),r,mix(26,6,r/1400),1,EMB,null,{a:1-Math.pow(r/1400,3)});
  label('Catches the button.',RISE+.3,WHIP-.2,lerp3(INK,WHITE,go(t,hit+.27,.07)));say('skip',[['Skip the ad',0],['as soon as you can.',3]],V.skip.at-.1,19.0,{on:INK,size:84,x:-420,y:236,key:[0,1,2],kc:hex(0xD9481F)})}
 // ---- right on time
 if(t>WHIP-.22&&t<SIDE+.4){const wp=eq(rp(t,WHIP-.22,.5)),pn=eq(rp(t,SIDE,.52)),y=(X.h+100)*P2(1,1.14)*(1-wp)-60*eo5(rp(t,h.count[0]+.2,.6));if(wp>0){if(wp>=1)full(GROUND);else{const q=X.h+100;rect(T(0,q-q*wp),X.w+40,q,0,GROUND,{vp:HUD})}warm(P2(400,0),60,.09);near(310,1250);VP=cam({z:K.mz(t),ry:0});
  const q={a:1,m:M(T(310-2300*pn,y),RY(K.mr(t)),RX(.06),S(1.08))};put(q,TX.msg,1000,400);SENDAT=[...seen(VP,q.m,243,142),31/P2(1,1.14)];const c=go(t,V.send.words[1][1]-.1,.3);rect(M(q.m,T(398,134)),134,66,16,EMB,{a:q.a*mix(1,.45,c)});word(q,398,135,'Send',28,660,WHITE);
  VP=HUD;say('send',[['In three',0],['seconds,',2],['send it.',3]],V.send.at-.06,SIDE+.02,{key:[1,2],y:-250});label('Right on time.',V.send.at,SIDE+.04)}}
 // ---- shows you how: the camera goes from step to step
 if(t>SIDE&&t<CLOSE+.22){const pn=eq(rp(t,SIDE,.52)),qa=K.q(t),dim=go(t,ASK,.35),N0=go(t,h.no-.04,.14);near(K.fx(t),K.fw(t));VP=cam({x:K.px(t),y:K.py(t),z:K.pz(t),ry:K.pr(t)});const m=T(2300*(1-pn),0);if(pn>=1)full(GROUND);warm(200,60,.08*pn);put({a:1,m},TX.app,1240,620);
  const so=1-go(t,ASK-.02,.2);[[330,-96,504,68,'Pick a size'],[330,8,504,68,'Choose delivery'],[330,198,508,92,'Then pay']].forEach(([x,y,w,H_,s_],i)=>{const a=h.steps[i],p=eo5(rp(t,a-.06,.4)),al=go(t,a-.06,.14)*so;if(al<=0)return;const on=i==2?1:1-.55*go(t,h.steps[i+1]-.05,.3),e=(1-p)*70;
   rect(M(m,T(x,y)),w+e,H_+e,17,[1,.38,.2,.10],{stroke:3.5,k0:[...EMBL,1],k1:[...EMB,1],a:al*on});const tt=text(s_,27,620,-.005),pw=tt.w+92,g=M(m,T(x-w/2-22-pw/2+(1-p)*50,y,30));glow(M(g,T(0,10)),pw,60,30,[0,0,0],22,.5*al);rect(g,pw,60,30,EMB,{a:al*mix(.8,1,on)});rect(M(g,T(-pw/2+32,0)),36,36,18,WHITE,{a:al});type(M(g,T(-pw/2+32,1)),text(String(i+1),24,720,0),hex(0xD9481F),null,{a:al});type(M(g,T(22,1)),tt,WHITE,null,{a:al})});
  if(dim>0)rect(m,1240,620,26,GROUND,{a:.62*dim});let g=null;
  if(qa>.002){const a=cl((qa-.68)/.3),W_=mix(492,600,qa),H_=mix(76,340,qa);g=M(m,T(mix(330,215,qa),mix(198,15,qa),150*qa),RY(.05*Math.sin(LT*.9)*qa));glow(M(g,T(0,40)),W_,H_,34,[0,0,0],110,.75*qa);rect(g,W_,H_,mix(16,34,qa),lerp3(hex(0xF1EDEA),hex(0x2B272F),sm(cl(qa*1.7))),{c1:lerp3(hex(0xF1EDEA),hex(0x1D1A20),sm(cl(qa*1.7))),stroke:1.8,k0:[1,1,1,.42*qa],k1:[1,1,1,.12*qa]});type(M(g,T(0,-92*qa),S(mix(29/54,1,qa))),text('Pay €24.00'+(qa>.35?'?':''),54,680,-.02),lerp3(hex(0x1B191D),WHITE,sm(cl(qa*1.9-.2))),null,{a:1});
   type(M(g,T(0,-32)),text(N0>.5?'Nothing was paid.':'Freefall waits for your answer.',26,500,-.005),GREY,null,{a:a*Math.abs(N0*2-1)});const pr=1-Math.abs(rp(t,h.no-.06,.2)*2-1);rect(M(g,T(-136,82),S(1-.05*pr)),244,80,18,lerp3(hex(0x3A363E),EMB,N0),{a});type(M(g,T(-136,83)),text('No',31,660,0),WHITE,null,{a:a*(1-go(t,CLOSE-.12,.1))});rect(M(g,T(136,82)),244,80,18,hex(0x3A363E),{a:a*(1-.5*N0)});type(M(g,T(136,83)),text('Yes',31,660,0),WHITE,null,{a:a*(1-.6*N0)});
   const e=Math.pow(rp(t,CLOSE-.06,.28),2.6);if(e>0){const[x_,y_]=seen(VP,g,-136,82),r=1800/(1800-(K.pz(t)+150))*(FR?X.w/FR[2]:1);VP=HUD;rect(T(mix(x_,0,e),mix(y_,0,e)),mix(244*r,2800,e),mix(80*r,2800,e),mix(18*r,1400,Math.min(1,e*1.4)),EMB)}}
  VP=HUD;const wa=1-go(t,h.steps[0]-.3,.2);if(t<CLOSE+.02){say('how',[['Show me',0],['how.',2]],V.how.at-.1,h.steps[0]-.3,{key:[2],y:-190});label('Or shows you how.',V.how.at+.02,h.steps[0]-.2);say('no',[['No.',0]],27.4,CLOSE-.06,{size:300,y:-60,key:[0]});label('Asks before it pays.',ASK+.16,CLOSE-.06)}}
 // ---- everything closes into the orb
 VP=HUD;if(t>=CLOSE+.2){full(GROUND);const e=eo5(rp(t,CLOSE+.2,.6)),r=mix(1400,X.r,e);glow(T(o.x,o.y),20,20,10,[1,.35,.17],mix(1200,430,e),mix(.5,.15,e),{add:true});const da=1-go(t,CLOSE+.25,.14);if(da>0)rect(T(o.x,o.y),2*r,2*r,r,EMBL,{c1:hex(0xD8371C),a:da})
  const q=rp(t,h.end+.28,.7),z=eo5(q);type(M(T(0,1e5)),text('Freefall',124,660,-.028),WHITE,(i)=>{const p=rp(t,h.end+.24+i*.025,.6),k=eo5(p);return{y:(1-k)*46,a:sm(cl(p*1.8)),b:(1-k)*12}});}
 // ---- the countdown: big, then in the corner while something else goes on
 if(t>V.send.words[1][1]-.12&&t<27.12){const n=t<h.count[0]?3:Math.max(1,3-Math.floor(t-h.count[0]+1e-4)),fr=t<h.count[0]?1:cl((h.fire-t)/3),sent=go(t,h.fire,.16),A=SENDAT,B=[P2(340,0),P2(-40,-.03*X.h),215],C=[P2(HX-260,-95),P2(-HY+72/X.u+58,-.18*X.h),19],g=lr(lr(A,B,K.rx(t)),C,K.rc(t)),a=go(t,V.send.words[1][1]-.1,.25)*(1-go(t,h.fire+.42,.2)),m=T(g[0],g[1]),cc=go(t,SIDE+.34,.25),rc=K.rc(t);
  if(rc>.5)rect(T(C[0]+76,C[1]),230,76,38,[.13,.12,.14,.9],{stroke:1.6,k0:[1,1,1,.26],k1:[1,1,1,.08],a:a*cc});ring(m,g[2],g[2]*.155,1,[1,1,1,.14],null,{a:a*(1-sent)});ring(m,g[2],g[2]*.155,fr,EMBL,null,{a:a*(1-sent)});
  const fz=t>h.count[0]?(t-h.count[0])%1:1,nq=eo5(cl(fz/.3));type(M(m,T(0,2),S(g[2]/30*(1+.25*(1-nq)))),text(String(n),30,690,0),WHITE,null,{a:a*(1-go(t,SIDE+.06,.14))});if(sent>0)tick(g[0],g[1],42,a*sent);const c={a:a*cc,m:T(0,0)};word(c,C[0]+38,C[1]+1,'Send in '+n,26,580,hex(0xE2DDE5),{l:1,a:1-sent});word(c,C[0]+38,C[1]+1,'Sent',27,640,WHITE,{l:1,a:sent})}
 // ---- the orb and its glass
 VP=HUD;if(t>=CLOSE-.1&&t<CLOSE+.2||OPEN<1){}else{const hide=t>CUT1-.12&&t<CUT1?1-go(t,CUT1-.12,.1):t>=CLOSE+.2?go(t,CLOSE+.22,.1):t>=CUT1&&t<CUT1+.5?go(t,CUT1+.16,.2):1;drawOrb(o,hide)}
 if(t>=4.40&&t<CUT1)full(EMB,go(t,4.42,.12));
 drawOpening(t);
}
