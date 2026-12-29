/* ActiCheck exam demos, part 2: every other exam item and every test. Registers into ACTI_DEMOS (see demos.js).
   Numbers shown in measurement demos are example values only. Left and right are the PATIENT'S left and right.
   Every demo must be checked by a doctor before real use. */
(function(){
var X=ACTI_DEMOS.ext,K=X.K,SCN=X.SCN,BASE=X.BASE,VB=X.VB,P=X.P,def=X.def,ease=X.ease,lerp=X.lerp,cl=X.cl,hand=X.hand,LBL=X.LBL,eye=X.eye,mouthSVG=X.mouthSVG,FACE=X.FACE;
var INK=K.INK,SK=K.SK,SK2=K.SK2,HD=K.HD,SH=K.SH,PN=K.PN,BL=K.BL,DIM="#5B7396",PANTS="#2F5FA8",HAIR="#2B1D16";
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function wrap(t,n){var w=t.split(" "),l=[],c="";w.forEach(function(x){if((c+" "+x).trim().length>n){l.push(c);c=x}else c=(c+" "+x).trim()});if(c)l.push(c);return l}
function bubble(x,y,w,txt,tx,col,fs){fs=fs||11;var ls=wrap(txt,Math.floor(w/(fs*.56))),h=ls.length*(fs+4)+12,s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+(col||"#fff")+'" stroke="#B8CDE8"/>';if(tx!=null)s+='<path d="M'+(tx-6)+' '+(y+h-1)+' l6 10 l6 -10z" fill="'+(col||"#fff")+'"/>';ls.forEach(function(l,i){s+='<text x="'+(x+w/2)+'" y="'+(y+16+i*(fs+4))+'" font-size="'+fs+'" font-weight="700" text-anchor="middle" fill="'+INK+'">'+esc(l)+'</text>'});return{s:s,h:h}}
function txt(x,y,t,fs,col,anc,w){return '<text x="'+x+'" y="'+y+'" font-size="'+(fs||11)+'" font-weight="'+(w||800)+'" text-anchor="'+(anc||"middle")+'" fill="'+(col||INK)+'">'+esc(t)+'</text>'}
function ring(x,y,r,col,op,sw){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+(sw||2.5)+'" opacity="'+op+'"/>'}
var EX="EXAMPLE VALUES";
// ---------- shared bases ----------
var SIT='<rect x="140" y="94" width="100" height="168" rx="38" fill="'+SH+'"/><path d="M146 112 L126 208" stroke="'+SK+'" stroke-width="17" stroke-linecap="round"/><path d="M234 112 L254 208" stroke="'+SK+'" stroke-width="17" stroke-linecap="round"/><circle cx="190" cy="58" r="27" fill="'+SK+'"/><path d="M168 40 q22 -16 44 0" stroke="'+HAIR+'" stroke-width="8" stroke-linecap="round" fill="none"/><ellipse cx="180" cy="58" rx="2.4" ry="3" fill="'+HAIR+'"/><ellipse cx="200" cy="58" rx="2.4" ry="3" fill="'+HAIR+'"/><path d="M180 72 q10 6 20 0" stroke="'+HAIR+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
var BODYF='<circle cx="190" cy="38" r="22" fill="'+SK+'"/><path d="M170 24 q20 -14 40 0" stroke="'+HAIR+'" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="152" y="64" width="76" height="98" rx="30" fill="'+SH+'"/><path d="M156 76 L128 152" stroke="'+SK+'" stroke-width="14" stroke-linecap="round"/><path d="M224 76 L252 152" stroke="'+SK+'" stroke-width="14" stroke-linecap="round"/><path d="M172 160 L166 284" stroke="'+PANTS+'" stroke-width="24" stroke-linecap="round"/><path d="M208 160 L214 284" stroke="'+PANTS+'" stroke-width="24" stroke-linecap="round"/>';
BASE.sit=SIT;
// ---------- measuring: temperature, pulse, blood pressure, weight ----------
function therm(x,y,rot){return '<g transform="translate('+x+' '+y+') rotate('+rot+')"><rect x="-6" y="-40" width="12" height="80" rx="6" fill="#EEF2F8" stroke="#A9B8CE"/><rect x="-4.5" y="-28" width="9" height="16" rx="2" fill="#CFE8D8"/><circle cx="0" cy="36" r="4" fill="#8794A8"/></g>'}
SCN.temp=function(c){var k=c.st[2],a=c.a=c.u,tg=parseFloat(c.pr[0]||"38.6"),fx="",v="--.-",hot=false,lab="";
 if(k==="tp0"){var m=ease(a);fx=therm(lerp(310,226,m),lerp(140,126,m),-35)}
 else{var val=lerp(36.7,tg,ease(cl(a/.8)));v=val.toFixed(1);hot=tg>=38;fx=therm(226,126,-35);if(a>.8)lab=hot?"38 or above: fever":"Below 38: no fever"}
 fx+='<rect x="262" y="26" width="104" height="58" rx="14" fill="#fff" stroke="#B8CDE8"/><text x="314" y="66" font-size="28" font-weight="800" text-anchor="middle" fill="'+(hot&&a>.6?PN:INK)+'">'+v+'</text><text x="352" y="42" font-size="10" font-weight="800" text-anchor="end" fill="'+DIM+'">°C</text>';
 if(lab)fx+=LBL(lab);return{fx:fx,hand:"",pain:false,tag:EX}};
BASE.temp=SIT;VB.temp="0 0 380 300";
BASE.wrist='<path d="M16 150 L252 140 Q300 140 316 160 L316 190 Q300 206 252 200 L16 196 Z" fill="'+SK+'"/><ellipse cx="338" cy="172" rx="34" ry="28" fill="'+SK+'"/><path d="M60 156 L240 150" stroke="'+SK2+'" stroke-width="1.5" opacity=".5"/><circle cx="52" cy="256" r="18" fill="#fff" stroke="#B8CDE8"/><path d="M52 256 V245 M52 256 L60 260" stroke="'+INK+'" stroke-width="2" stroke-linecap="round"/>';
SCN.wrist=function(c){var k=c.st[2],a=c.u,bpm=+(c.pr[0]||108),fx="",lab="",m=ease(cl(a/.5));
 var fy=k==="pf"?lerp(70,104,m):104;fx+='<g transform="translate(222 '+fy+')"><rect x="-10" y="-20" width="12" height="62" rx="6" fill="'+HD+'" stroke="#B08A66"/><rect x="4" y="-20" width="12" height="62" rx="6" fill="'+HD+'" stroke="#B08A66"/></g>';
 if(k==="pc"){var ph=(c.t*bpm/60)%1;fx+=ring(224,146,8+16*ph,PN,.8*(1-ph),3);fx+='<text x="40" y="60" font-size="46" font-weight="800" fill="'+BL+'">'+Math.round(bpm*cl(a/.85))+'</text><text x="40" y="80" font-size="12" font-weight="700" fill="'+DIM+'">beats counted</text>';if(a>.85)lab=c.pr[1]==="slow"?"Pulse lower than the fever would usually cause":"Fast: over 100 a minute at rest"}
 else if(k==="pf")fx+=txt(190,60,"Two fingers on the wrist, thumb side",12,DIM);
 if(lab)fx+=LBL(lab);return{fx:fx,hand:"",pain:false,tag:k==="pc"?EX:""}};
BASE.bpb='<rect x="0" y="236" width="380" height="64" fill="#D9C4A5"/><path d="M40 206 L250 206" stroke="'+SK+'" stroke-width="42" stroke-linecap="round"/><ellipse cx="270" cy="206" rx="14" ry="20" fill="'+SK+'"/><rect x="274" y="96" width="96" height="104" rx="14" fill="#E6EDF7" stroke="#B8CDE8"/>';
SCN.bp=function(c){var k=c.st[2],a=c.u,fx="",lab="",s=parseInt(c.pr[0]||"0"),d=parseInt(c.pr[1]||"0"),arm=c.pr[2]||"",cu=0;
 if(k==="bpc")cu=ease(a);else if(k==="bp")cu=1;
 var cy=lerp(150,174,k==="bpc"?ease(a):1);if(k==="rest")cu=0;
 if(k!=="rest"){var inf=k==="bp"?(a<.3?a/.3:a<.5?1:Math.max(0,1-(a-.5)/.25)):0;fx+='<rect x="'+(116)+'" y="'+(cy)+'" width="76" height="'+(60+10*inf)+'" rx="10" fill="#4B6A9B" stroke="#2F4A78"/><path d="M192 '+(cy+30)+' C230 '+(cy+30)+' 240 140 274 140" stroke="#2A3A55" stroke-width="3" fill="none"/>'}
 var shown=k==="bp"&&a>.55,val=shown?s+"/"+d:(k==="bp"?"...":"- -/- -");
 fx+='<text x="322" y="140" font-size="10" font-weight="800" text-anchor="middle" fill="'+DIM+'">BP</text><text x="322" y="172" font-size="'+(shown?24:16)+'" font-weight="800" text-anchor="middle" fill="'+(shown&&(s>=140||d>=90)?PN:INK)+'">'+val+'</text>';
 if(arm)fx+='<rect x="16" y="16" width="96" height="26" rx="13" fill="#fff" stroke="#B8CDE8"/>'+txt(64,34,arm==="R"?"Right arm":"Left arm",12,INK);
 if(k==="rest"){var mins=s||5,left=Math.max(0,mins-Math.floor(a*(mins+.99)));fx+='<circle cx="190" cy="110" r="52" fill="#fff" stroke="#B8CDE8" stroke-width="3"/>'+txt(190,122,left+":00",34,BL)+txt(190,186,"Seated, back supported, feet flat",12,DIM)}
 if(shown){lab=c.pr[3]||""}if(lab)fx+=LBL(lab);return{fx:fx,hand:"",pain:false,tag:k==="bp"?EX:""}};
SCN.weigh=function(c){var k=c.st[2],a=c.u,fx="",m=ease(cl(a/.5)),y=lerp(-40,0,k==="sc0"?m:1),w=61.0;
 fx+='<g transform="translate(0 '+y+')"><circle cx="190" cy="44" r="22" fill="'+SK+'"/><rect x="152" y="68" width="76" height="86" rx="30" fill="'+SH+'"/><path d="M156 80 L140 150" stroke="'+SK+'" stroke-width="14" stroke-linecap="round"/><path d="M224 80 L240 150" stroke="'+SK+'" stroke-width="14" stroke-linecap="round"/><rect x="164" y="148" width="22" height="76" rx="8" fill="'+PANTS+'"/><rect x="194" y="148" width="22" height="76" rx="8" fill="'+PANTS+'"/></g>';
 fx+='<rect x="110" y="224" width="160" height="30" rx="10" fill="#C9D6E8" stroke="#A9B8CE"/><rect x="156" y="232" width="68" height="14" rx="4" fill="#1D2B44"/>'+txt(190,243,(k==="sc0"&&a<.5?"0.0":w.toFixed(1))+" kg",10,"#9EF0C0");
 if(k==="sc1"){fx+='<rect x="8" y="20" width="108" height="86" rx="12" fill="#fff" stroke="#B8CDE8"/>'+txt(62,42,"Past weight",11,DIM)+txt(62,70,"68.0 kg",20,INK)+txt(62,94,"Now: 61.0 kg",12,BL)+'<path d="M122 62 L146 62 M138 54 L148 62 L138 70" stroke="'+PN+'" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';if(a>.6)fx+=LBL("Weight has dropped: record it")}
 return{fx:fx,hand:"",pain:false,tag:k==="sc1"?EX:""}};
BASE.weigh='<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="'+PN+'"/></marker></defs>';
def("Temperature 38 or above","temp",[["Place the thermometer under the arm or in the ear.","","tp0"],["Wait for the beep and read the number.","","tp1|38.6",3.4]]);
def("Pulse slow for the height of the fever","temp",[["Measure the temperature.","","tp1|39.4",3.0],["Now count the pulse for a full minute.","","wrist:pc|68|slow",3.8]]);
def("Fast pulse at rest","wrist",[["Patient rests, seated.","","pf"],["Count the pulse for a full minute.","","pc|108|fast",3.8]]);
def("Weight loss","weigh",[["Weigh the patient in light clothing.","","sc0"],["Compare with the past weight.","","sc1",3.2]]);
def("Blood pressure normal","bpb",[["Seat the patient and rest the arm at heart level.","","bpc"],["Inflate the cuff and read the pressure.","","bp|118|76||Normal range",3.6]]);
def("Still raised after 5 minutes rest","bpb",[["Seat the patient quietly for 5 minutes.","","rest",3.0],["Use the right cuff size and measure again.","","bp|156|98||Still raised",3.6]]);
def("Raised in both arms","bpb",[["Measure the right arm.","","bp|154|96|R|Raised",3.4],["Then measure the left arm.","","bp|152|98|L|Raised in both arms",3.4]]);
def("BP 140/90 or above on two readings","bpb",[["First reading.","","bp|152|96||Raised",3.4],["Rest 15 minutes, then repeat.","","rest|15",3.0],["Second reading.","","bp|148|94||Raised twice",3.4]]);
SCN.bpb=SCN.bp;SCN.wrist=SCN.wrist;SCN.sc=SCN.weigh;
// ---------- face and neck ----------
BASE.face2=BASE.face;
SCN.face2=function(c){var k=c.st[2],a=c.u,e=ease(a),f="",h="",lab="",pain=false,L=[148,128],R=[232,128];
 var eyes=function(sc,sunk,dx){var o="";[L,R].forEach(function(p){o+=eye(p[0],p[1],sc||"#fff");});return o};
 if(k==="dm"||k==="se"){ // dry mouth, sunken eyes
  var sunk=k==="se"?ease(cl(a/.6)):0;
  f=eyes();if(sunk>0)[L,R].forEach(function(p){f+='<ellipse cx="'+p[0]+'" cy="'+(p[1]+4)+'" rx="30" ry="'+(14+8*sunk)+'" fill="#7A4B3A" opacity="'+(.35*sunk)+'"/>'});
  var dry=k==="dm"?ease(cl(a/.6)):1;f+='<path d="M158 210 Q190 200 222 210 Q190 232 158 210Z" fill="'+(dry>.5?"#C9A08A":"#B5645C")+'" stroke="#7A3B32" stroke-width="1.5"/>';if(dry>.5)f+='<path d="M170 208 l3 6 M186 206 l-2 7 M202 207 l3 6 M214 209 l-2 5" stroke="#7A3B32" stroke-width="1.2"/>';
  lab=(k==="dm"&&a>.6)?"Dry, cracked lips and dry tongue":(k==="se"&&a>.6)?"Sunken eyes: suggests dehydration":""}
 else if(k==="follow"){var fx=lerp(-1,1,(Math.sin(a*Math.PI*2.4)+1)/2),fy=a>.5?Math.sin(a*Math.PI*4)*.5:0;
  f=eye(L[0],L[1],"#fff").replace('r="7.5"','r="7.5"');[L,R].forEach(function(p){f+=eye(p[0],p[1],"#fff")});f+='<circle cx="'+(L[0]+fx*8)+'" cy="'+(L[1]+fy*3)+'" r="8" fill="#2B1D16"/><circle cx="'+(R[0]+fx*8)+'" cy="'+(R[1]+fy*3)+'" r="8" fill="#2B1D16"/>'+mouthSVG("M156 212 Q190 222 224 212");
  h=hand(190+fx*60,60+fy*10,.8,0);lab="Both eyes follow the finger smoothly"}
 else if(k==="smn"){var sm=ease(a);f=eyes()+mouthSVG("M152 "+(212+8*sm)+" Q190 "+(224+16*sm)+" 228 "+(212+8*sm));lab=a>.6?"Both sides of the face lift evenly":""}
 else if(k==="slur"||k==="slur1"){f=eyes();var op=4+6*Math.abs(Math.sin(a*14));f+=mouthSVG("M162 214 Q190 "+(214+op)+" 218 214",5);
  var q=bubble(10,6,360,'Ask: "Repeat after me: the sun is shining today."',null,"#fff",11);var ans=k==="slur"?"Patient: \"The sun is shining today.\"":'Patient: "Tha shun ish shinin tooday." (slurred)';
  lab="";f+=q.s+bubble(30,252,320,ans,null,k==="slur"?"#E8F6EC":"#FDECEA",11).s;if(k==="slur1"&&a>.5)lab=""}
 else if(k==="nodes"){f=eyes()+mouthSVG("M156 212 Q190 222 224 212");var m=ease(cl(a/.5)),big=k==="nodes"&&c.pr[0]==="big"?ease(cl((a-.5)/.5)):0;
  var hy=lerp(284,244,m);h=hand(128,hy,.9,-20)+hand(252,hy,.9,20);if(a>.6){f+='<circle cx="132" cy="250" r="'+(5+7*big)+'" fill="#B77D58" stroke="#8A5A3C"/><circle cx="150" cy="238" r="'+(4+5*big)+'" fill="#B77D58" stroke="#8A5A3C"/>';}
  lab=a>.7&&c.pr[0]==="big"?"Enlarged, firm nodes: note size and tenderness":"Feel both sides of the neck, gently"}
 else if(k==="veins"){f=eyes()+mouthSVG("M156 212 Q190 222 224 212");var up=c.pr[0]==="up"?ease(cl(a/.7)):0,pl=.6+.4*Math.sin(c.t*6);
  f+='<path d="M150 252 Q152 236 156 '+(236-30*up)+'" stroke="#3A6FD8" stroke-width="'+(5+3*up*pl)+'" stroke-linecap="round" fill="none" opacity=".9"/>';
  f+='<g transform="translate(40 252)"><rect x="-26" y="-6" width="54" height="10" rx="4" fill="#BFD6F2" transform="rotate(-45)"/>'+txt(-24,26,"Half sitting, 45°",10,DIM,"start")+'</g>';
  lab=up>.6?"Vein visible high up the neck: abnormal":""}
 else if(k==="dm2"){f=eyes()}
 if(lab)f+=LBL(lab,k==="slur"||k==="slur1"?246:294);return{fx:f,hand:h,pain:pain,tag:""}};
def("Dry mouth or sunken eyes","face2",[["Look at the mouth and tongue.","","dm"],["Look at the eyes.","","se",3.0]]);
def("Enlarged neck lymph nodes","face2",[["Feel both sides of the neck with the pads of your fingers.","","nodes"],["Note any lumps, their size and whether they are tender.","","nodes|big",3.2]]);
def("Swollen neck veins","face2",[["Half sit the patient at 45° and turn the head slightly.","","veins"],["A vein bulging high in the neck is abnormal.","","veins|up",3.2]]);
def("Speech slurred or wrong","face2",[["Ask them to repeat a sentence.","","slur"],["Slurred or wrong words are abnormal.","","slur1",3.0]]);
def("Normal eyes, face and limb check","face2",[["Eyes: ask them to follow your finger.","","follow",3.0],["Face: ask them to smile.","","smn",2.8],["Arms: ask them to hold both arms up.","","arms:a1",3.0],["Both arms stay up evenly.","","arms2:a2n",2.8]]);
SCN.arms2=function(c){var k=c.st[2],a=c.u,fx='<path d="M146 108 L96 22" stroke="'+SK+'" stroke-width="17" stroke-linecap="round"/><circle cx="96" cy="22" r="11" fill="'+HD+'"/><path d="M234 108 L284 22" stroke="'+SK+'" stroke-width="17" stroke-linecap="round"/><circle cx="284" cy="22" r="11" fill="'+HD+'"/>';if(a>.4)fx+=LBL("Both arms stay up evenly");return{fx:fx,hand:"",pain:false}};
BASE.arms2=BASE.arms;
// ---------- chest ----------
BASE.chest2=BASE.chest;
SCN.chest2=function(c){var k=c.st[2],a=c.u,pt=P[c.st[1]]||[190,150],fx="",h="",pain=false,tag="",x=c.x,y=c.y,br=1+.035*Math.sin(c.t*3.2),m=ease(cl(a/.4)),ap=cl((a-.4)/.6);
 if(k==="pw"||k==="pw!"){var hs=1-.13*Math.sin(Math.min(1,ap*1.2)*Math.PI);h=hand(x,y,hs,-10);if(ap>0)fx+=ring(pt[0],pt[1],10+22*ap,"#fff",.7*(1-ap),2);if(k==="pw!"&&ap>.3){pain=true;tag="CHEST WALL PAIN";fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(12+7*Math.abs(Math.sin(ap*9)))+'" fill="'+PN+'" opacity=".3"/>'}}
 else if(k==="q"||k==="wr"||k==="w1"){fx+='<path d="M'+x+' '+(y-12)+' C'+(x+(x<190?-28:28))+' '+(y-60)+' 190 '+(y-30)+' 190 84" stroke="'+K.TUBE+'" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.TUBE+'"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#9DB4D3"/>';
  if(ap>.1){var amp=k==="w1"?5:k==="wr"?1.2:0;if(amp){var wv="";for(var q=0;q<=24;q++)wv+=(q?"L":"M")+(x-30+q*2.5)+" "+(y+26+amp*Math.sin(q*.9+c.t*10));fx+='<path d="'+wv+'" stroke="'+BL+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>'}
   fx+=LBL(k==="q"?"Clear breath sounds, no extra noises":k==="w1"?"Whistling on breathing out":"Much less whistling: better")}}
 else if(k==="inh"){var ix=lerp(300,206,m),iy=lerp(150,64,m);h='<g transform="translate('+ix+' '+iy+') rotate(-30)"><rect x="-9" y="-22" width="18" height="44" rx="6" fill="#4B6A9B"/><rect x="-6" y="18" width="12" height="14" rx="3" fill="#E6EDF7" stroke="#8794A8"/></g>';if(ap>.2){for(var j=0;j<5;j++){var ph=(ap*3+j*.2)%1;fx+='<circle cx="'+(214-ph*14)+'" cy="'+(70+ph*10+j*3)+'" r="'+(2+ph*3)+'" fill="#9DB4D3" opacity="'+(1-ph)+'"/>'}}fx+=LBL("Give the bronchodilator as prescribed")}
 return{fx:fx,hand:h,pain:pain,tag:tag,breath:br}};
def("Pain reproduced by pressing the chest wall","chest2",[["Press along the ribs on the right.","rib1","pw"],["Press along the breastbone.","ster","pw"],["Press along the ribs on the left. Ask if it hurts.","rib2","pw!"]]);
P.rib1=[150,150];P.ster=[190,140];P.rib2=[230,150];
def("Chest clear","chest2",[["Listen at the top of the right lung.","lr","q"],["Then the left.","ll","q"],["Then both lung bases.","br","q"],["Left base.","bl","q"]]);
def("Better after a bronchodilator","chest2",[["Listen first: wheeze before treatment.","lr","w1"],["Give the bronchodilator as prescribed.","lr","inh",3.0],["Listen again after 15 to 20 minutes.","lr","wr",3.2]]);
// child chest indrawing
BASE.child='<rect x="150" y="96" width="80" height="150" rx="34" fill="'+SH+'"/><circle cx="190" cy="56" r="32" fill="'+SK+'"/><path d="M164 36 q26 -20 52 0" stroke="'+HAIR+'" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse cx="178" cy="56" rx="2.6" ry="3.2" fill="'+HAIR+'"/><ellipse cx="202" cy="56" rx="2.6" ry="3.2" fill="'+HAIR+'"/><path d="M180 72 q10 6 20 0" stroke="'+HAIR+'" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M156 112 L132 214" stroke="'+SK+'" stroke-width="15" stroke-linecap="round"/><path d="M224 112 L248 214" stroke="'+SK+'" stroke-width="15" stroke-linecap="round"/>';
SCN.child=function(c){var k=c.st[2],ph=(Math.sin(c.t*3.4)+1)/2,fx="",ind=k==="ci1"?ph:.12*ph,up=ph*10;
 fx+='<path d="M150 178 Q'+(150+(k==="ci1"?18:3)*ind)+' 208 150 238" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M230 178 Q'+(230-(k==="ci1"?18:3)*ind)+' 208 230 238" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>';
 fx+='<path d="M158 150 Q190 '+(138-up*.6)+' 222 150" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>';
 fx+='<g transform="translate(190 '+(124-up)+')"><path d="M0 -12 L-9 0 H-3 V10 H3 V0 H9Z" fill="'+BL+'"/></g>'+txt(190,262,"chest rises",10,BL);
 if(k==="ci1"){fx+=txt(112,206,"in",12,PN,"end")+txt(268,206,"in",12,PN,"start");if(ph>.6)fx+=LBL("Lower chest pulls IN as the child breathes in: abnormal")}else fx+=LBL("Watch the lower chest wall as the child breathes in");
 return{fx:fx,hand:"",pain:false,breath:1}};

def("Chest indrawing in a child","child",[["Keep the child calm and the chest uncovered.","","ci0"],["Watch the lower chest wall as the child breathes in.","","ci1",3.6]]);
// skin pinch
BASE.pinch=BASE.belly;
SCN.pinch=function(c){var k=c.st[2],a=c.u,pt=[190,236],fx="",h="",m=ease(cl(a/.5));
 var fold=k==="pn0"?ease(a):Math.max(0,1-a/.95),ht=28*fold;
 fx+='<path d="M170 240 L190 '+(240-ht)+' L210 240 Z" fill="'+SK2+'" stroke="#8A5A3C"/>';
 if(k==="pn0")h=hand(190,lerp(270,226,m),.9,0);else{h='';fx+=txt(316,104,(a*4).toFixed(1)+" s",22,BL)}
 if(k==="pn1"&&a>.85)fx+=LBL("Goes back slowly (over 2 seconds): dehydration");
 return{fx:fx,hand:h,pain:false}};
def("Skin pinch goes back slowly","pinch",[["Pinch a fold of belly skin between two fingers.","","pn0"],["Let go and count how long it takes to flatten.","","pn1",4.0]]);
// press along the spine
SCN.back2=function(c){var k=c.st[2],a=c.u,pt=P[c.st[1]]||[190,150],fx="",m=ease(cl(a/.4)),ap=cl((a-.4)/.6),h="",tag="";
 var hs=1-.13*Math.sin(Math.min(1,ap*1.2)*Math.PI);h=hand(c.x,c.y,hs,0);if(ap>0)fx+=ring(pt[0],pt[1],10+22*ap,"#fff",.7*(1-ap),2);
 if(k==="pp!"&&ap>.3){tag="TENDER: POSITIVE";fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(12+7*Math.abs(Math.sin(ap*9)))+'" fill="'+PN+'" opacity=".35"/>'}
 return{fx:fx+LBL(k==="pp!"?"Pain on pressing beside the spine":"Press along both sides of the spine"),hand:h,pain:false,tag:tag}};
BASE.back2=BASE.back;P.pa1=[160,150];P.pa2=[220,150];P.pa3=[160,206];P.pa4=[220,206];
def("Tender in the muscles beside the spine","back2",[["Press along the left side of the spine.","pa1","pp"],["Then the right side.","pa2","pp"],["Lower on both sides. Ask if it hurts.","pa3","pp!"]]);
// ---------- history questions ----------
function meter(x,y,v,lab){return '<rect x="'+x+'" y="'+y+'" width="16" height="84" rx="8" fill="#fff" stroke="#B8CDE8"/><rect x="'+(x+2)+'" y="'+(y+82-80*v)+'" width="12" height="'+(80*v)+'" rx="6" fill="'+(v>.55?PN:v>.25?"#F5B93C":"#7CC7A0")+'"/>'+txt(x+8,y+98,lab,10,DIM)}
function figF(x,y,s,extra){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+BODYF.replace(/cx="190"/g,'cx="0"')+'</g>'}
BASE.ask='<rect x="0" y="0" width="380" height="300" fill="none"/>';
function q(txtq,ans){var b=bubble(10,8,360,txtq,60,"#fff",11);return b.s+(ans?bubble(30,b.h+12+0,320,ans,null,"#E8F6EC",11).s:"")}
SCN.ask=function(c){var k=c.st[2],a=k==="a2"?1:c.u,kind=c.pr[0],fx="",lab="",e=ease(a);
 var quest={cal:"Ask: How long have you had the cough?",meal:"Ask: When does the pain come on, before, during or after meals?",stool:"Ask: What colour is the stool?",urine:"Ask: What colour is the urine?",cough:"Ask: Does it hurt when you cough or move?",spread:"Ask: Where does the pain travel?",effort:"Ask: What brings the pain on, and what eases it?",leg:"Ask: Can you point to where the pain goes?",saddle:"Ask: Any numbness around the groin, or trouble passing urine?",backonly:"Ask: Where does the pain travel?",move:"Ask: Does movement or rest change the pain?"}[kind];
 var qb=bubble(10,8,360,quest,40,"#fff",11);fx+=qb.s;var y0=qb.h+26;
 if(kind==="cal"){var days=Math.floor(cl(a/.8)*18);for(var i=0;i<21;i++){var cx=20+(i%7)*50,cy=y0+Math.floor(i/7)*50,on=i<days;fx+='<rect x="'+cx+'" y="'+cy+'" width="42" height="42" rx="10" fill="'+(on?(i>=14?"#FDECEA":"#E8F1FD"):"#fff")+'" stroke="'+(i>=14&&on?PN:"#B8CDE8")+'"/>'+txt(cx+21,cy+17,i+1,11,DIM)+(on?txt(cx+21,cy+34,"cough",9,i>=14?PN:BL):"")}
  if(a>.8)lab="More than 2 weeks"}
 else if(kind==="meal"){var seg=[["Before","meal"],["During",""],["After",""]],pos=Math.floor(cl(a/.9)*3);for(var i=0;i<3;i++){var x=24+i*116;fx+='<rect x="'+x+'" y="'+(y0+20)+'" width="104" height="90" rx="14" fill="'+(i===Math.min(2,pos)?"#FDECEA":"#fff")+'" stroke="'+(i===Math.min(2,pos)?PN:"#B8CDE8")+'"/>'+txt(x+52,y0+44,seg[i][0],13,INK)+'<circle cx="'+(x+52)+'" cy="'+(y0+78)+'" r="16" fill="#fff" stroke="#8794A8" stroke-width="2"/><circle cx="'+(x+52)+'" cy="'+(y0+78)+'" r="8" fill="#E8F1FD"/>'}
  fx+=txt(190,y0+140,"Note when it happens: before, during or after a meal",12,DIM);lab=a>.85?"Pain linked to meals: record the timing":""}
 else if(kind==="stool"){var cols=[["#8B5A2B","Brown"],["#5B3A1E","Dark brown"],["#1A1410","Black, tarry"]],hi=Math.floor(cl(a/.9)*3);for(var i=0;i<3;i++){var x=40+i*110;fx+='<circle cx="'+(x+30)+'" cy="'+(y0+60)+'" r="30" fill="'+cols[i][0]+'" stroke="'+(i===2&&hi>=2?PN:"#B8CDE8")+'" stroke-width="'+(i===2&&hi>=2?4:2)+'"/>'+txt(x+30,y0+112,cols[i][1],11,i===2&&hi>=2?PN:INK)}
  lab=a>.85?"Black, tar-like stool: abnormal":""}
 else if(kind==="urine"){var cs=["#FFF6C9","#FCE98A","#F2C94C","#C98A1B","#8B4A12"];var hi2=Math.floor(cl(a/.9)*5);for(var i=0;i<5;i++){var x=24+i*66;fx+='<path d="M'+x+' '+(y0+20)+' h46 v78 q0 10 -10 10 h-26 q-10 0 -10 -10z" fill="'+cs[i]+'" stroke="'+(i>=3&&hi2>=4?PN:"#B8CDE8")+'" stroke-width="'+(i>=3&&hi2>=4?3:2)+'"/>'}
  fx+=txt(70,y0+130,"Pale",11,DIM)+txt(310,y0+130,"Dark",11,DIM);lab=a>.85?"Dark, tea-coloured urine: abnormal":""}
 else{var fs=kind==="effort"||kind==="move"?.52:.74,oy=y0-(kind==="effort"||kind==="move"?0:8);
  var FIG=function(x,y,sc,back){return '<g transform="translate('+(x-190*sc)+' '+y+') scale('+sc+')">'+BODYF+(back?'<circle cx="190" cy="38" r="22" fill="'+HAIR+'"/><path d="M190 70 V158" stroke="#2B4F7A" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/>':"")+'</g>'};
  var MX=function(x){return 190+(x-190)*fs},MY=function(y){return oy+y*fs};
  if(kind==="effort"||kind==="move"){var up=a<.5,hi=up?a/.5:Math.max(.12,1-(a-.5)/.5);var lbl=kind==="effort"?(up?"Walking or effort":"Resting"):(up?"Moving":"Resting");
   fx+=FIG(105,oy+6,fs)+meter(168,oy+14,up?hi:.9,"Pain")+txt(105,oy+190,kind==="effort"?"Walking or effort":"Moving",12,PN)+FIG(290,oy+6,fs)+meter(240,oy+14,up?.12:.12+(1-hi)*0,"")+txt(290,oy+190,"Resting",12,"#2E8B5B");
   fx+='<rect x="'+(up?18:200)+'" y="'+(oy-2)+'" width="'+(up?170:170)+'" height="206" rx="14" fill="none" stroke="'+(up?PN:"#2E8B5B")+'" stroke-width="2" stroke-dasharray="5 5"/>';
   lab=a>.8?(kind==="effort"?"Pain on effort that eases with rest":"Worse with movement, better at rest"):""}
  else if(kind==="cough"){var p=(Math.sin(c.t*8)+1)/2;fx+=FIG(190,oy,fs)+ring(MX(160),MY(118),8+14*p,PN,.8,3)+'<circle cx="'+MX(160)+'" cy="'+MY(118)+'" r="7" fill="'+PN+'" opacity=".7"/>'+txt(MX(190)+78,MY(30),"cough!",15,INK)+'<path d="M'+(MX(190)+34)+' '+MY(46)+' q16 -8 30 0" stroke="'+DIM+'" fill="none" stroke-width="2"/>';lab=a>.6?"Pain when coughing or moving: record it":""}
  else if(kind==="spread"){var sp=cl(a/.8);fx+=FIG(190,oy,fs)+'<circle cx="'+MX(190)+'" cy="'+MY(100)+'" r="9" fill="'+PN+'" opacity=".85"/><path d="M'+MX(206)+' '+MY(100)+' L'+lerp(MX(206),MX(246),sp)+' '+lerp(MY(100),MY(150),sp)+'" stroke="'+PN+'" stroke-width="4" stroke-dasharray="5 5" stroke-linecap="round"/><path d="M'+MX(190)+' '+MY(92)+' L'+MX(190)+' '+lerp(MY(92),MY(54),sp)+'" stroke="'+PN+'" stroke-width="4" stroke-dasharray="5 5" stroke-linecap="round"/>'+txt(MX(190)+84,MY(150),"arm",11,PN,"start")+txt(MX(190)+34,MY(46),"jaw",11,PN,"start");lab=a>.85?"Chest pain that travels to the arm or jaw is a warning":""}
  else if(kind==="saddle"){var pu=.5+.5*Math.sin(c.t*5);fx+=FIG(190,oy,fs)+'<ellipse cx="'+MX(190)+'" cy="'+MY(176)+'" rx="'+(24*fs/.74)+'" ry="'+(14*fs/.74)+'" fill="'+PN+'" opacity="'+(.3+.3*pu)+'" stroke="'+PN+'"/>'+txt(MX(190)+54,MY(180),"groin and inner thighs",11,PN,"start");lab=a>.6?"If present, refer urgently":""}
  else if(kind==="leg"){var sp2=cl(a/.8);fx+=FIG(190,oy,fs,true)+'<circle cx="'+MX(186)+'" cy="'+MY(150)+'" r="8" fill="'+PN+'" opacity=".85"/><path d="M'+MX(186)+' '+MY(150)+' L'+lerp(MX(186),MX(172),sp2)+' '+lerp(MY(150),MY(262),sp2)+'" stroke="'+PN+'" stroke-width="4" stroke-dasharray="5 5" stroke-linecap="round"/>'+(sp2>.9?txt(MX(172)+22,MY(236),"below the knee",11,PN,"start"):"");lab=a>.85?"Pain going below the knee: possible nerve pain":""}
  else{var pu2=.5+.5*Math.sin(c.t*5);fx+=FIG(190,oy,fs,true)+'<ellipse cx="'+MX(190)+'" cy="'+MY(142)+'" rx="'+(26*fs/.74)+'" ry="'+(12*fs/.74)+'" fill="'+PN+'" opacity="'+(.3+.3*pu2)+'" stroke="'+PN+'"/>'+txt(MX(190)+56,MY(146),"low back only",11,PN,"start");lab=a>.7?"Pain stays in the back, not below the knee":""}} if(lab)fx+=LBL(lab);return{fx:fx,hand:"",pain:false}};
function A(name,kind,s1,s2,ans){def(name,"ask",[[s1,"","a1|"+kind],[s2,"","a2|"+kind,3.2]])}
A("Cough for over 2 weeks","cal","Ask how long the cough has lasted.","More than 2 weeks counts.");
A("Pain linked to meals","meal","Ask when the pain comes on.","Record the timing against meals.");
A("Black stool","stool","Ask about the colour, or look at the stool.","Black, tar-like stool is abnormal.");
A("Dark urine","urine","Ask about the colour of the urine.","Dark, tea-coloured urine is abnormal.");
A("Pain when coughing or moving","cough","Ask the patient to cough, then to move.","Note if either one brings on the pain.");
A("Pain spreads to arm or jaw","spread","Ask where the pain travels.","Spreading to the arm or jaw is a warning sign.");
A("Pain comes on with effort and eases with rest","effort","Ask what brings the pain on.","Pain on effort that eases with rest is the pattern to note.");
A("Pain travels below the knee","leg","Ask the patient to point to where it goes.","Pain going below the knee points to a nerve.");
A("Numbness around the groin or bladder trouble","saddle","Ask about numbness around the groin and bladder or bowel control.","If present, refer urgently.");
A("Pain stays in the back, not below the knee","backonly","Ask where the pain travels.","Pain that stays in the back does not go below the knee.");
A("Worse with movement, better at rest","move","Ask about movement and about rest.","Compare the pain when moving and when resting.");
// ---------- spleen and liver (both sides), bone tenderness ----------
def("Enlarged spleen or liver","belly",[["Start low on the right.","rlq","p"],["Move up under the right ribs as the patient breathes in.","ruq","e"],["Now start low on the left.","llq","p"],["Move up under the left ribs as the patient breathes in.","luq","e"]]);
BASE.bone=BASE.pit;
SCN.bone=function(c){var k=c.st[2],a=c.u,e=ease(a),pt=k==="bn0"?lerp(96,171,e):k==="bn1"?171:96,fx="",lab="",tag="";
 fx+='<ellipse cx="140" cy="170" rx="'+(12*(k==="bn0"?e:1))+'" ry="4" fill="#7C533A" opacity=".5"/><g transform="translate(140 '+pt+')"><rect x="-11" y="-60" width="22" height="64" rx="11" fill="'+HD+'" stroke="#B08A66"/><ellipse cx="0" cy="2" rx="9" ry="5" fill="#D9A67F"/></g>';
 if(k==="bn1"&&a>.3){tag="TENDER: POSITIVE";fx+=ring(140,170,12+10*((a*3)%1),PN,.7,3);lab="Pain on pressing the bone: record the site"}
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false,tag:tag}};
def("Bone tenderness","bone",[["Press firmly over the painful bone.","","bn0"],["Ask if it hurts. Compare with the other side.","","bn1",3.2]]);
// ---------- pale palms ----------
BASE.hands="";
SCN.hands=function(c){var k=c.st[2],a=c.u,pale=k==="hp1"?ease(cl((a-.15)/.55)):0,lerpc=function(p,q,t){return"rgb("+Math.round(lerp(p[0],q[0],t))+","+Math.round(lerp(p[1],q[1],t))+","+Math.round(lerp(p[2],q[2],t))+")"},pc=lerpc([229,160,140],[243,222,212],pale),nc=lerpc([232,140,140],[244,228,224],pale),fx="";
 var fingers=[[122,50,28,90],[158,32,28,108],[194,28,28,112],[230,46,26,94]];
 fx+='<path d="M120 190 Q70 190 84 154 Q100 128 128 150" fill="'+pc+'" stroke="#C48E7C"/><rect x="116" y="118" width="148" height="136" rx="44" fill="'+pc+'" stroke="#C48E7C"/>';
 fingers.forEach(function(f){fx+='<rect x="'+f[0]+'" y="'+f[1]+'" width="'+f[2]+'" height="'+f[3]+'" rx="13" fill="'+pc+'" stroke="#C48E7C"/><rect x="'+(f[0]+5)+'" y="'+(f[1]+4)+'" width="'+(f[2]-10)+'" height="22" rx="8" fill="'+nc+'" opacity="'+(k==="hp1"?1:.0)+'"/>'});
 fx+='<path d="M140 176 Q190 196 240 170 M144 206 Q190 224 238 202" stroke="#C48E7C" stroke-width="2" fill="none" opacity=".7"/>';
 if(k==="hp1"&&pale>.7)fx+=LBL("Pale or white palms and nail beds suggest anaemia");else fx+=txt(190,282,k==="hp0"?"Open the hand and look at the palm":"Look at the nail beds too",12,DIM);
 return{fx:fx,hand:"",pain:false}};
def("Pale palms or nail beds","hands",[["Open the hand and look at the palm in good light.","","hp0"],["Look at the nail beds. Pale or white suggests anaemia.","","hp1",3.4]]);
// ---------- reflexes, touch, ankle lift, neck flexion ----------
BASE.knee='<rect x="6" y="104" width="64" height="86" rx="28" fill="'+SH+'"/><rect x="14" y="196" width="226" height="22" rx="8" fill="#C9D6E8"/><rect x="30" y="218" width="12" height="70" fill="#B3C3DA"/><rect x="206" y="218" width="12" height="70" fill="#B3C3DA"/><rect x="20" y="162" width="200" height="38" rx="19" fill="'+PANTS+'"/>';
SCN.knee=function(c){var k=c.st[2],a=c.u,amp=+(c.pr[0]||14),brisk=c.pr[1]==="brisk",th=0,hx=300,hy=96,fx="",lab="";
 if(k==="kn1"){var hm=a<.2?ease(a/.2):a<.35?1-ease((a-.2)/.15):0;hx=lerp(300,236,a<.2?hm:a<.35?1-(1-hm):0);hy=lerp(96,182,hm);th=a>.3&&a<.8?amp*Math.sin(Math.PI*(a-.3)/.5):0;if(a>.85)lab=brisk?"Brisk: a sharp, large kick":"Normal: a smooth, small kick"}
 fx+='<g transform="rotate('+(-th)+' 220 180)"><rect x="206" y="176" width="28" height="104" rx="14" fill="'+PANTS+'"/><ellipse cx="226" cy="284" rx="30" ry="11" fill="#16243F"/></g>';
 fx+='<g transform="translate('+hx+' '+hy+') rotate(-25)"><rect x="-3" y="-4" width="6" height="80" rx="3" fill="#8794A8"/><rect x="-14" y="-12" width="28" height="14" rx="6" fill="#4B6A9B"/></g>';
 if(k==="kn1"&&a>.3&&a<.5)fx+=ring(226,184,10+14*((a-.3)/.2),"#fff",.8,2);
 if(lab)fx+=LBL(lab);return{fx:fx,hand:"",pain:false}};
def("Brisk reflexes","knee",[["Let the lower leg hang loose.","","kn0"],["Tap just below the kneecap with the reflex hammer.","","kn1|14",3.0],["Compare both sides. A very brisk kick is abnormal.","","kn1|36|brisk",3.2]]);
BASE.ankle='<rect x="168" y="20" width="26" height="160" rx="13" fill="'+PANTS+'"/><path d="M160 176 Q150 200 182 200" stroke="'+SK2+'" stroke-width="6" fill="none"/>';
SCN.ankle=function(c){var k=c.st[2],a=c.u,th=0,fx="",lab="",h="",hmx=60,hmy=130;
 if(k==="ak1"){var hm=a<.2?ease(a/.2):a<.35?1-ease((a-.2)/.15):0;hmx=lerp(40,150,hm);hmy=lerp(120,152,hm);var amp=+(c.pr[0]||14);th=a>.3&&a<.8?amp*Math.sin(Math.PI*(a-.3)/.5):0;if(a>.85)lab=c.pr[1]==="low"?"Little or no movement: reduced reflex":"Normal: the foot flicks down"}
 if(k==="df0"||k==="df1"){var up=k==="df0"?ease(a):1,weak=c.pr[0]==="weak",push=k==="df1"?ease(cl(a/.5)):0;th=-(20*up)*(1-push*(weak?1.4:.2));if(k==="df1")h=hand(250,lerp(110,160+(weak?14:0),push),.9,0);if(k==="df1"&&a>.6)lab=weak?"Weak lift: the foot gives way":"Strong lift against your hand"}
 fx+='<g transform="rotate('+th+' 181 176)"><path d="M172 176 Q172 214 196 214 L290 208 Q304 198 290 186 L196 180 Z" fill="'+SK+'" stroke="'+SK2+'"/></g>';
 fx+='<g transform="translate('+hmx+' '+hmy+') rotate(70)"><rect x="-3" y="-4" width="6" height="74" rx="3" fill="#8794A8"/><rect x="-14" y="-12" width="28" height="14" rx="6" fill="#4B6A9B"/></g>';
 if(k==="ak1"&&a>.3&&a<.45)fx+=ring(166,156,8+14*((a-.3)/.15),"#fff",.8,2);
 if(lab)fx+=LBL(lab);return{fx:fx,hand:h,pain:false}};
def("Reduced ankle reflex","ankle",[["Support the foot gently with the ankle relaxed.","","ak0"],["Tap the Achilles tendon behind the ankle.","","ak1|14",3.0],["Little or no movement is a reduced reflex.","","ak1|3|low",3.2]]);
def("Weak ankle or big toe lift","ankle",[["Ask them to pull the foot and big toe up.","","df0"],["Push down on the foot against their effort.","","df1|ok",3.0],["Weakness on one side is abnormal. Compare both sides.","","df1|weak",3.2]]);
BASE.touch=BASE.pit;
SCN.touch=function(c){var k=c.st[2],a=c.u,fx="",lab="",tag="",sx=k==="tc0"?lerp(60,96,ease(a)):k==="tc1"?lerp(96,330,ease(a)):330;
 fx+='<rect x="236" y="160" width="86" height="70" rx="20" fill="'+PN+'" opacity="'+(k==="tc2"?.25:.0)+'"/>';
 var sy=164;fx+='<g transform="translate('+sx+' '+(sy-38)+')"><rect x="-3" y="0" width="6" height="40" rx="3" fill="#E9EEF6" stroke="#A9B8CE"/><circle cx="0" cy="40" r="7" fill="#fff" stroke="#C9D6E8"/></g>';
 var numb=sx>236&&k!=="tc0";var bt=numb?bubble(30,16,200,"I can't feel it",null,"#FDECEA",11):bubble(30,16,200,"I can feel it",null,"#E8F6EC",11);if(k!=="tc2")fx+=bt.s;
 if(k==="tc2"){fx+=bubble(10,16,236,"An area they cannot feel is abnormal",null,"#FDECEA",11).s;tag="NUMB AREA";lab="Compare with the other leg"}
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false,tag:tag}};
def("Numbness along the leg or foot","touch",[["Touch lightly with cotton wool. Ask: can you feel this?","","tc0"],["Move down the leg and the foot.","","tc1",3.4],["An area they cannot feel is abnormal.","","tc2",3.0]]);
BASE.neckf='<rect x="150" y="150" width="76" height="150" rx="32" fill="'+SH+'"/><rect x="172" y="120" width="24" height="40" fill="'+SK2+'"/>';
SCN.neckf=function(c){var k=c.st[2],a=c.u,th=k==="nk1"?42*ease(a):k==="nk2"?12*Math.sin(Math.PI*Math.min(1,a*1.4)*.5)+0:0,fx="",lab="",tag="",pain=k==="nk2"&&a>.5;
 fx+='<g transform="rotate('+th+' 186 138)"><circle cx="190" cy="96" r="34" fill="'+SK+'"/><path d="M158 82 q30 -34 64 -6 l-8 12 q-26 -18 -50 0z" fill="'+HAIR+'"/><path d="M222 96 l12 12 l-12 6z" fill="'+SK2+'"/><ellipse cx="208" cy="92" rx="2.6" ry="3.2" fill="'+HAIR+'"/><path d="M204 116 q8 4 14 0" stroke="'+HAIR+'" stroke-width="2.2" fill="none"/>'+hand(150,100,.8,0)+'</g>';
 if(k==="nk1"&&a>.7)lab="Chin reaches the chest easily";
 if(pain){tag="PAIN AND STIFFNESS";fx+=ring(176,150,10+10*((a*3)%1),PN,.7,3);lab="Stiff, painful neck: abnormal"}
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false,tag:tag}};
def("Neck bends forward freely","neckf",[["Patient lies or sits relaxed. Support the head gently.","","nk0"],["Bend the neck forward. The chin should reach the chest easily.","","nk1",3.2],["A stiff, painful neck that will not bend is abnormal.","","nk2",3.0]]);
// ---------- tests ----------
function clock(x,y,p,label,sub){var ang=p*2*Math.PI-Math.PI/2;return '<circle cx="'+x+'" cy="'+y+'" r="44" fill="#fff" stroke="#B8CDE8" stroke-width="3"/><path d="M'+x+' '+y+' L'+(x+34*Math.cos(ang))+' '+(y+34*Math.sin(ang))+'" stroke="'+BL+'" stroke-width="4" stroke-linecap="round"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+INK+'"/>'+txt(x,y+66,label,12,INK)+(sub?txt(x,y+82,sub,11,DIM,"middle",700):"")}
function blood(x,y,r){return '<path d="M'+x+' '+(y-r*1.6)+' q'+(r*1.1)+' '+(r*1.6)+' 0 '+(r*2.2)+' q'+(-r*1.1)+' '+(-r*.6)+' 0 '+(-r*2.2)+'z" fill="#C8232C"/>'}
function fingerF(x,y){return '<rect x="'+(x-18)+'" y="'+y+'" width="36" height="96" rx="18" fill="'+SK+'" stroke="'+SK2+'"/><rect x="'+(x-10)+'" y="'+(y+6)+'" width="20" height="12" rx="6" fill="'+HD+'" opacity=".7"/>'}
BASE.rdt='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/>';
SCN.rdt=function(c){var k=c.st[2],a=c.u,e=ease(a),fx="",lab="",pr=c.pr,hiv=pr[0]==="hiv",res=pr[1]||"neg";
 var cas='<rect x="96" y="150" width="188" height="76" rx="12" fill="#fff" stroke="#A9B8CE" stroke-width="2"/><circle cx="136" cy="188" r="16" fill="#EEF2F8" stroke="#A9B8CE"/>'+txt(136,224,"S",10,DIM)+'<rect x="180" y="168" width="84" height="40" rx="6" fill="#F7E9E9" stroke="#A9B8CE"/>'+txt(204,164,"C",10,DIM)+txt(244,164,"T",10,DIM);
 if(k==="rc"){fx+=bubble(30,40,320,"Counsel the patient and get consent first.",null,"#fff",12).s+cas}
 else if(k==="r0"){fx+=fingerF(190,lerp(40,96,e))+'<g transform="translate(228 '+lerp(90,128,e)+') rotate(35)"><rect x="-3" y="-30" width="6" height="40" rx="3" fill="#8794A8"/></g>';if(a>.6)fx+=blood(190,196,6*cl((a-.6)/.4)+2);fx+=txt(190,284,"Clean the finger, prick the side of the fingertip",12,INK,"middle",700)}
 else if(k==="r1"){fx+=cas+blood(136,lerp(100,176,e),5)+(a>.5?'<circle cx="136" cy="188" r="10" fill="#C8232C" opacity=".85"/>':"")+(a>.6?'<rect x="296" y="116" width="26" height="60" rx="8" fill="#9CC9F0"/>'+blood(309,lerp(180,200,(a-.6)/.4),3)+'':"");fx+=txt(190,276,"Add the blood to the well, then the buffer drops",12,INK,"middle",700)}
 else if(k==="r2"){fx+=cas+clock(190,70,cl(a),"Wait the time on the pack","Do not read early")}
 else if(k==="r3"){var lineC=a>.2,lineT=res==="pos"&&a>.4;fx+=cas+(lineC?'<rect x="202" y="172" width="5" height="32" fill="#B5233A" opacity="'+(res==="inv"?0:1)+'"/>':"")+(lineT?'<rect x="242" y="172" width="5" height="32" fill="#B5233A"/>':"");
  if(a>.6)lab=res==="pos"?"Two lines (C and T): positive":"One line at C only: negative";fx+=(lab?LBL(lab):"")+txt(190,120,"No line at C: invalid, repeat the test",11,DIM,"middle",700)}
 return{fx:fx,hand:"",pain:false}};
def("Malaria RDT or microscopy","rdt",[["Clean the finger and prick the side of the fingertip.","","r0"],["Add the blood to the sample well, then the buffer.","","r1",3.0],["Wait the time written on the pack.","","r2",3.0],["Read the lines: C only is negative, C and T is positive.","","r3|x|pos",3.4],["Or send a blood film for microscopy.","","lab:lab|mic",3.2]]);
def("HIV test","rdt",[["Counsel the patient and get consent first.","","rc|hiv"],["Prick the finger and collect the blood.","","r0|hiv"],["Add the blood and the buffer to the cassette.","","r1|hiv",3.0],["Wait the time written on the pack.","","r2|hiv",3.0],["Read the result. A reactive result needs confirming as your national protocol says.","","r3|hiv|pos",3.6]]);
// venous blood draw and the lab
BASE.draw='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/><path d="M20 206 L250 206" stroke="'+SK+'" stroke-width="42" stroke-linecap="round"/><ellipse cx="270" cy="206" rx="14" ry="20" fill="'+SK+'"/>';
var TUBES={fbc:["#7B3FA0","Purple-top tube"],lft:["#D9A400","Gold or red-top tube"],bc:["#2E6FD8","Culture bottles"],ser:["#D9A400","Serum tube"],pcr:["#7B3FA0","Special tube for PCR"]};
function tube(x,y,col,f){return '<rect x="'+x+'" y="'+y+'" width="26" height="80" rx="12" fill="#fff" stroke="#8794A8" stroke-width="2"/><rect x="'+(x+3)+'" y="'+(y+80-76*f)+'" width="20" height="'+(76*f)+'" rx="9" fill="#C8232C"/><rect x="'+(x-1)+'" y="'+(y-6)+'" width="28" height="14" rx="5" fill="'+col+'"/>'}
SCN.draw=function(c){var k=c.st[2],a=c.u,e=ease(a),kind=c.pr[0]||"fbc",tb=TUBES[kind]||TUBES.fbc,fx="",lab=c.pr[1]||"";
 if(k==="ppe"){var W='fill="#fff" stroke="#8794A8" stroke-width="2"',G='fill="#4E92DD"';
  fx+='<rect width="380" height="300" fill="#DDEFFC"/><path d="M160 96 L128 176 M220 96 L252 176" stroke="#8794A8" stroke-width="28" stroke-linecap="round"/><path d="M160 96 L128 176 M220 96 L252 176" stroke="#fff" stroke-width="24" stroke-linecap="round"/><path d="M152 88 Q190 72 228 88 L230 172 L222 248 H194 L190 188 L186 248 H158 L150 172 Z" '+W+'/><path d="M162 60 Q162 24 190 24 Q218 24 218 60 Q216 84 190 84 Q164 84 162 60 Z" '+W+'/><ellipse cx="190" cy="56" rx="19" ry="22" fill="'+SK+'"/><rect x="172" y="44" width="36" height="13" rx="6" fill="#24507F"/><path d="M174 61 H206 Q204 78 190 79 Q176 78 174 61 Z" fill="#A9D3EE" stroke="#5B8DB8"/><circle cx="124" cy="186" r="13" '+G+'/><circle cx="256" cy="186" r="13" '+G+'/><path d="M158 232 H186 V262 H148 Q148 250 158 248 Z M222 232 H194 V262 H232 Q232 250 222 248 Z" fill="#2F4A78"/>';
  [["Eye protection",206,50,248,44,1],["Mask",176,68,136,62,-1],["Gown or coverall",226,120,262,118,1],["Gloves",113,186,92,186,-1],["Boots",230,254,262,254,1]].forEach(function(g,n){var o=ease(cl(a/.12-n*.7));if(o<.05)return;fx+='<g opacity="'+o+'"><path d="M'+g[1]+' '+g[2]+' L'+g[3]+' '+g[4]+'" stroke="'+DIM+'" stroke-width="1.6"/>'+txt(g[3]+g[5]*5,g[4]+4,g[0],13,INK,g[5]>0?"start":"end",700)+"</g>"});fx+=LBL("Wear full protective equipment")}
 else if(k==="d0"){fx+='<rect x="160" y="178" width="14" height="56" rx="6" fill="#E0A100"/><rect x="156" y="170" width="22" height="8" fill="#E0A100"/>'+txt(190,128,"Clean the skin and apply the tourniquet",12,INK,"middle",700)}
 else if(k==="d1"){fx+='<g transform="translate(150 '+lerp(110,172,e)+') rotate(-12)"><rect x="-4" y="0" width="8" height="40" rx="3" fill="#8794A8"/></g>'+tube(296,100,tb[0],e)+'<path d="M154 190 C200 190 260 150 300 150" stroke="#C8232C" stroke-width="3" fill="none" opacity=".7"/>'+txt(190,128,tb[1],12,INK,"middle",700)}
 else if(k==="d2"){fx+=tube(70,90,tb[0],1)+'<path d="M110 140 L224 140" stroke="'+BL+'" stroke-width="3" marker-end="url(#ar2)"/>'+'<defs><marker id="ar2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="'+BL+'"/></marker></defs><rect x="236" y="76" width="110" height="130" rx="10" fill="#fff" stroke="#A9B8CE"/><path d="M246 100 h90 M246 120 h90 M246 140 h60" stroke="#C9D6E8" stroke-width="5"/>'+txt(291,186,"Laboratory",11,DIM)+(a>.5?txt(190,250,lab||"Label it and send it to the lab",12,INK,"middle",700):"")}
 return{fx:fx,hand:"",pain:false}};
// Video only: no drawing yet. Words come from the checks in rules.js. Drafts for a doctor to check.
[["Too weak to sit or stand","sit",[["Ask the patient to sit up unaided.","","si0",2.8],["Too weak to sit up without help is abnormal.","","si1",4.0]]],
["Deep or laboured breathing","breath",[["Watch the chest and count breaths.","","br0",3.6],["Deep or laboured breathing is abnormal.","","br1",4.4]]],
["Stiff neck when bending forward","neckf",[["Gently bend the neck forward.","","nk2",3.0],["Resistance or pain is positive.","","nk3",3.2]]],
["Rash that does not fade when pressed","glass",[["Press a clear glass on the rash.","","gl0",3.0],["A rash that does not fade needs urgent treatment. Refer.","","gl1",3.4]]],
["Bleeding from gums, nose or injection sites","bleed",[["Look in the mouth for bleeding gums.","","bl0",3.0],["Look for bleeding from the nose.","","bl1",3.0],["Look at needle sites. If bleeding: isolate, use protective equipment, contact surveillance.","","bl2",3.6]]],
["Swelling of the face or neck","swell",[["Look at the face and neck.","","sw0",2.6],["Swelling of the face or neck is abnormal.","","sw1",3.4]]]].forEach(function(x){def(x[0],x[1],x[2]);X.D[x[0]].v=true});
BASE.lab='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/>';
SCN.lab=function(c){var k=c.st[2],a=c.u,kind=c.pr[0],fx="",lab="";
 if(kind==="mic"){fx+='<rect x="120" y="230" width="140" height="12" rx="4" fill="#8794A8"/><path d="M190 230 V110 Q190 90 220 90 L240 90" stroke="#6C7A90" stroke-width="16" fill="none"/><rect x="150" y="196" width="80" height="8" fill="#C9D6E8"/><rect x="170" y="150" width="14" height="46" fill="#6C7A90"/><circle cx="302" cy="94" r="38" fill="#fff" stroke="#8794A8" stroke-width="3"/>';for(var i=0;i<9;i++)fx+='<circle cx="'+(286+((i*37)%32))+'" cy="'+(78+((i*23)%32))+'" r="'+(3+(i%3))+'" fill="#B5233A" opacity=".8"/>';lab="Thick blood film read under the microscope"}
 else{fx+='<rect x="34" y="120" width="60" height="70" rx="10" fill="#fff" stroke="#8794A8" stroke-width="2"/><rect x="42" y="112" width="44" height="12" rx="4" fill="#9CC9F0"/>'+txt(64,160,"Sample",10,DIM)+'<path d="M104 156 L214 156" stroke="'+BL+'" stroke-width="3" stroke-dasharray="5 5"/><rect x="224" y="100" width="120" height="120" rx="12" fill="#fff" stroke="#A9B8CE"/><path d="M236 124 h96 M236 146 h96 M236 168 h70" stroke="#C9D6E8" stroke-width="6"/>'+txt(284,204,"Report",11,DIM);lab=c.pr[1]||"Send the sample with the request form"}
 return{fx:fx+(a>.4?LBL(lab):""),hand:"",pain:false}};
def("Full blood count","draw",[["Clean the skin and apply the tourniquet.","","d0"],["Fill the purple-top tube and mix it gently.","","d1|fbc",3.2],["Label it and send it to the lab.","","d2|fbc|Results come back as a printed report",3.0]]);
def("Liver function","draw",[["Clean the skin and apply the tourniquet.","","d0"],["Fill the tube for liver tests.","","d1|lft",3.2],["Label it and send it to the lab.","","d2|lft|Results come back as a printed report",3.0]]);
def("Blood culture","draw",[["Clean the skin very carefully. Take the sample before antibiotics if you can.","","d0"],["Fill the culture bottles without touching the tops.","","d1|bc",3.2],["Label the bottles and send them to the lab at once.","","d2|bc|Growth is checked over the next days",3.0]]);
def("Lassa PCR","draw",[["Wear full protective equipment. Treat the sample as a hazard.","","ppe"],["Fill the special tube as the lab instructs.","","d1|pcr",3.2],["Pack it as the reference lab instructs and send it.","","d2|pcr|Sent to the reference lab",3.0]]);
def("Typhoid test","draw",[["Clean the skin and apply the tourniquet.","","d0"],["Fill the serum tube.","","d1|ser",3.0],["Label it and send it to the lab.","","d2|ser|Serum is separated in the lab",3.0],["The lab mixes the serum with the test antigen.","","agg:agg0"],["Clumping means a reaction. Read it with the symptoms.","","agg:agg1",3.2]]);
BASE.agg='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/><rect x="70" y="110" width="240" height="110" rx="18" fill="#fff" stroke="#A9B8CE" stroke-width="3"/>';
SCN.agg=function(c){var k=c.st[2],a=c.u,fx="",clump=k==="agg1"?ease(a):0;
 for(var i=0;i<26;i++){var bx=100+((i*53)%180),by=130+((i*37)%70),cx=190+(bx-190)*(1-.7*clump),cy=165+(by-165)*(1-.7*clump),r=3+(i%3)+clump*3;fx+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(clump>.5?"#3A5FA8":"#8DB3E8")+'" opacity=".85"/>'}
 if(k==="agg0")fx+='<g transform="translate(190 '+(lerp(60,100,ease(a)))+')"><rect x="-4" y="0" width="8" height="28" rx="3" fill="#8794A8"/></g>';
 if(k==="agg1"&&a>.6)fx+=LBL("Clumping: a reaction. Read it with the symptoms");return{fx:fx,hand:"",pain:false}};
// urine dipstick, blood sugar
BASE.dip='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/><path d="M40 150 h90 l-8 96 h-74z" fill="#FFF3B0" stroke="#A9B8CE" stroke-width="3"/>';
SCN.dip=function(c){var k=c.st[2],a=c.u,e=ease(a),kind=c.pr[0]||"ua",fx="",lab="";
 var neg={glu:"#8BC6E8",prot:"#E6E27A",ua:"#E6E27A"},pos={glu:"#7A5A2B",prot:"#3F9A72",ua:"#3F9A72"};
 var chg=k==="dp2"?ease(cl(a/.6)):0,col=function(p,q,t){var h=function(x){return[parseInt(x.substr(1,2),16),parseInt(x.substr(3,2),16),parseInt(x.substr(5,2),16)]},A=h(p),B=h(q);return"rgb("+Math.round(lerp(A[0],B[0],t))+","+Math.round(lerp(A[1],B[1],t))+","+Math.round(lerp(A[2],B[2],t))+")"};
 var sy=k==="dp0"?lerp(40,150,a<.5?ease(a/.5):1-ease((a-.5)/.5)*.6):k==="dp1"?106:106;
 var sx=k==="dp2"?250:85;var syy=k==="dp2"?70:sy;
 fx+='<g transform="translate('+sx+' '+syy+')"><rect x="-10" y="0" width="20" height="150" rx="4" fill="#fff" stroke="#A9B8CE"/>';
 for(var i=0;i<6;i++){var pc=(kind==="ua"||i===(kind==="glu"?0:1))?col(neg[kind]||neg.ua,pos[kind]||pos.ua,chg):"#E8EEF6";if(kind==="ua"&&i!==0&&i!==1)pc=["#F3E3A0","#C9D8A8","#EAC7A0","#D7E6F2"][i%4];fx+='<rect x="-7" y="'+(10+i*22)+'" width="14" height="16" rx="3" fill="'+pc+'"/>'}
 fx+='</g>';
 if(k==="dp1")fx+=clock(230,100,cl(a),"Wait the time on the pack");
 if(k==="dp2"){fx+='<rect x="30" y="40" width="150" height="190" rx="12" fill="#fff" stroke="#A9B8CE"/>'+txt(105,62,"Colour chart",11,DIM)+'<rect x="50" y="80" width="30" height="22" rx="4" fill="'+(neg[kind]||neg.ua)+'"/><rect x="130" y="80" width="30" height="22" rx="4" fill="'+(pos[kind]||pos.ua)+'"/>'+txt(65,118,"Negative",9,DIM)+txt(145,118,"Positive",9,DIM)+(a>.6?'<path d="M215 130 L186 130" stroke="'+BL+'" stroke-width="3"/>':"");if(a>.7)lab=(kind==="glu"?"Sugar in the urine: pad turns brown (positive)":kind==="prot"?"Protein in the urine: pad turns green (positive)":"Compare every pad with the chart")}
 if(k==="dp0")fx+=txt(190,292,"Dip the strip in fresh urine, then lift it out",12,INK,"middle",700);
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false}};
function DS(name,kind,t){def(name,"dip",[["Dip the strip in fresh urine, then lift it out.","","dp0|"+kind],["Wait the time written on the pack.","","dp1|"+kind,3.0],["Compare the pads with the colour chart.","","dp2|"+kind,3.4]])}
DS("Sugar in the urine","glu");DS("Protein in the urine","prot");DS("Urinalysis","ua");
BASE.bg='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/>';
SCN.bg=function(c){var k=c.st[2],a=c.u,e=ease(a),fx="",lab="",val=c.pr[0]||"13.8";
 fx+='<rect x="230" y="70" width="110" height="160" rx="18" fill="#E6EDF7" stroke="#A9B8CE" stroke-width="2"/><rect x="244" y="88" width="82" height="52" rx="8" fill="#1D2B44"/>'+txt(285,122,k==="g2"?val:"---",24,"#9EF0C0")+(k==="g2"?txt(285,134,"mmol/L",9,"#9EF0C0"):"");
 if(k==="g0"){fx+=fingerF(120,lerp(40,96,e))+'<g transform="translate(160 '+lerp(80,118,e)+') rotate(35)"><rect x="-3" y="-26" width="6" height="34" rx="3" fill="#8794A8"/></g>'+(a>.6?blood(120,196,2+4*(a-.6)/.4*2):"")+txt(120,276,"Wash and dry the finger, prick the side",11,INK,"middle",700)}
 else if(k==="g1"){fx+=fingerF(150,lerp(60,100,e))+blood(150,200,5)+'<rect x="226" y="'+(176)+'" width="14" height="40" rx="3" fill="#fff" stroke="#8794A8"/><path d="M226 196 L168 204" stroke="#8794A8" stroke-width="6"/>'+txt(190,276,"Touch the drop to the strip",12,INK,"middle",700)}
 else{fx+=txt(120,150,"Note if the patient has fasted",13,INK,"middle",800);if(a>.5)lab="Still high: record the value and whether fasting"}
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false,tag:k==="g2"?EX:""}};
def("Blood sugar test","bg",[["Wash and dry the finger, then prick the side.","","g0"],["Touch the blood drop to the strip.","","g1",3.0],["Read the number and note if the patient has fasted.","","g2|13.8",3.2]]);
def("Repeat blood sugar still high","bg",[["Prepare to test again.","","g0"],["Touch the blood drop to the strip.","","g1",3.0],["Note the reading and whether the patient has fasted.","","g2|13.8",3.2]]);
// ECG
BASE.ecg='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/><rect x="20" y="168" width="230" height="40" rx="18" fill="#BFD6F2"/><circle cx="48" cy="150" r="26" fill="'+SK+'"/><rect x="74" y="138" width="150" height="36" rx="16" fill="'+SH+'"/><rect x="224" y="144" width="50" height="22" rx="10" fill="'+PANTS+'"/>';
SCN.ecg=function(c){var k=c.st[2],a=c.u,fx="",dots=[[110,146],[134,148],[160,148],[188,150]],n=k==="ec0"?0:k==="ec1"?Math.ceil(cl(a/.7)*4):4;
 dots.forEach(function(d,i){if(i<n)fx+='<circle cx="'+d[0]+'" cy="'+d[1]+'" r="7" fill="#fff" stroke="'+BL+'" stroke-width="3"/><path d="M'+d[0]+' '+d[1]+' Q'+(d[0]+20)+' 96 340 90" stroke="#6C7A90" stroke-width="1.5" fill="none" opacity=".7"/>'});
 fx+='<rect x="250" y="40" width="120" height="74" rx="10" fill="#0E1A2E" stroke="#6C7A90"/>';
 if(k!=="ec0"){var p="",tt=c.t*3;for(var x=0;x<=100;x+=2){var ph=((x/22+tt)%1),y=77;if(k==="ec2"||k==="ec1"){y=77-(ph>.42&&ph<.46?-6:0)-(ph>.46&&ph<.5?30:0)+(ph>.5&&ph<.54?14:0)-(ph>.7&&ph<.82?8*Math.sin((ph-.7)/.12*Math.PI):0)}p+=(x?"L":"M")+(260+x)+" "+y}fx+='<path d="'+p+'" stroke="#7CFFA6" stroke-width="2" fill="none"/>'}
 fx+=txt(190,282,k==="ec0"?"Lie flat and relax. Remove metal and clothing from the chest":k==="ec1"?"Place electrodes on the chest and limbs. Keep still":"A doctor reads the trace, rhythm and shape",11,INK,"middle",700);
 return{fx:fx,hand:"",pain:false}};
def("ECG","ecg",[["Lie flat and relax.","","ec0"],["Place the electrodes on the chest and limbs. Keep still.","","ec1",3.2],["The trace records. A doctor reads it.","","ec2",3.2]]);
// X-rays
BASE.xr='<rect x="0" y="0" width="380" height="300" fill="none"/>';
SCN.xr=function(c){var k=c.st[2],a=c.u,kind=c.pr[0]||"chest",fx="",lab="",side=kind==="spine";
 fx+='<rect x="236" y="30" width="120" height="220" rx="10" fill="#CFE0F5" stroke="#8794A8" stroke-width="3"/>'+txt(296,270,"Detector plate",10,DIM);
 var br=(Math.sin(c.t*3)+1)/2,hold=k==="x1"?1:0;
 if(!side){fx+='<g transform="translate(140 18) scale(.9)">'+BODYF.replace(/cx="190"/g,'cx="0"').replace(/x="152"/g,'x="-38"').replace(/M156 76 L128 152/g,"M-34 76 L-62 152").replace(/M224 76 L252 152/g,"M34 76 L62 152").replace(/M172 160 L166 284/g,"M-18 160 L-24 284").replace(/M208 160 L214 284/g,"M18 160 L24 284").replace(/M170 24 q20 -14 40 0/g,"M-20 24 q20 -14 40 0")+'</g>';
  if(k==="x1")fx+='<path d="M140 120 v-18" stroke="'+BL+'" stroke-width="3" marker-end="url(#ar3)"/><defs><marker id="ar3" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="'+BL+'"/></marker></defs>'}
 else{fx+='<g transform="translate(160 20)"><circle cx="30" cy="30" r="22" fill="'+SK+'"/><rect x="14" y="54" width="40" height="150" rx="18" fill="'+SH+'"/><rect x="18" y="200" width="32" height="80" rx="12" fill="'+PANTS+'"/></g>'}
 if(k==="x2"){fx+='<rect x="26" y="40" width="190" height="210" rx="12" fill="#0E1A2E" stroke="#6C7A90"/>';if(!side){fx+='<path d="M96 80 Q60 90 56 150 Q56 210 100 220 Q122 216 124 190 L124 100 Z" fill="#9FB4CE" opacity=".55"/><path d="M146 80 Q184 90 188 150 Q188 210 144 220 Q122 216 120 190 L120 100 Z" fill="#9FB4CE" opacity=".55"/><path d="M122 70 v150" stroke="#C9D6E8" stroke-width="6" opacity=".6"/>'}else{for(var i=0;i<8;i++)fx+='<rect x="'+(80+(i%2)*6)+'" y="'+(60+i*22)+'" width="52" height="16" rx="5" fill="#C9D6E8" opacity=".75"/>'}lab="A doctor reads the picture"}
 else fx+=txt(130,284,k==="x0"?"Remove metal. Stand as asked":(side?"Keep still":"Breathe in deeply and hold"),11,INK,"middle",700);
 return{fx:fx+(lab?LBL(lab,288):""),hand:"",pain:false}};
def("Chest X-ray","xr",[["Remove metal and jewellery. Stand against the plate.","","x0|chest"],["Breathe in deeply and hold still.","","x1|chest",3.0],["The picture appears. A doctor reads it.","","x2|chest",3.0]]);
def("Spine X-ray","xr",[["Remove metal and jewellery. Stand as the radiographer asks.","","x0|spine"],["Keep still while the picture is taken.","","x1|spine",3.0],["The picture appears. A doctor reads it.","","x2|spine",3.0]]);
// CT, ultrasound
BASE.ct='<rect x="0" y="0" width="380" height="300" fill="none"/>';
SCN.ct=function(c){var k=c.st[2],a=c.u,mv=k==="ct1"?ease(a):k==="ct2"?1-ease(a)*0:0,fx="";
 var tx=lerp(0,150,k==="ct0"?0:k==="ct1"?mv:1);
 fx+='<rect x="20" y="206" width="330" height="14" rx="6" fill="#8794A8"/><g transform="translate('+(-90+tx)+' 0)"><rect x="60" y="176" width="210" height="30" rx="14" fill="#BFD6F2"/><circle cx="90" cy="168" r="22" fill="'+SK+'"/><rect x="108" y="156" width="110" height="34" rx="16" fill="'+SH+'"/><rect x="214" y="160" width="60" height="26" rx="12" fill="'+PANTS+'"/></g>';
 fx+='<circle cx="270" cy="150" r="86" fill="none" stroke="#6C7A90" stroke-width="34"/><circle cx="270" cy="150" r="86" fill="none" stroke="#C9D6E8" stroke-width="6"/>';
 fx+=txt(190,278,k==="ct0"?"Lie still on the table. Remove metal":k==="ct1"?"The table moves slowly through the ring":"Images are read by a doctor (radiologist)",12,INK,"middle",700);
 return{fx:fx,hand:"",pain:false}};
def("CT scan","ct",[["Lie still on the table. Remove metal first.","","ct0"],["The table moves slowly through the ring. Stay still.","","ct1",3.4],["The images are read by a doctor.","","ct2",2.8]]);
BASE.uss=BASE.belly;
SCN.uss=function(c){var k=c.st[2],a=c.u,fx="",h="",m=ease(cl(a/.5));
 var px=k==="us0"?lerp(190,150,m):150+Math.sin(a*6)*40,py=k==="us0"?lerp(300,236,m):236+Math.cos(a*5)*10;
 fx+='<ellipse cx="'+px+'" cy="'+py+'" rx="30" ry="14" fill="#BFE9F7" opacity=".7"/><g transform="translate('+px+' '+(py-6)+') rotate(8)"><rect x="-14" y="-50" width="28" height="56" rx="10" fill="#4B6A9B"/><rect x="-16" y="0" width="32" height="10" rx="3" fill="#E6EDF7"/></g>';
 if(k!=="us0"){fx+='<path d="M296 40 L252 260 L340 260 Z" fill="#0E1A2E" stroke="#6C7A90"/>';for(var i=0;i<30;i++){var rx=296+(((i*47)%70)-35)*(.3+.8*(((i*29)%100)/100)),ry=70+((i*53)%170);fx+='<circle cx="'+rx+'" cy="'+ry+'" r="'+(1.5+(i%3))+'" fill="#B8CBE3" opacity="'+(.3+.4*Math.abs(Math.sin(c.t*2+i)))+'"/>'}}
 fx+=txt(190,296,k==="us0"?"Warm gel on the skin. Place the probe gently":k==="us1"?"Move the probe slowly. The picture builds on the screen":"A trained person reads the picture",11,INK,"middle",700);
 return{fx:fx,hand:"",pain:false}};
def("Ultrasound","uss",[["Put gel on the skin and place the probe gently on the belly.","","us0"],["Move the probe slowly. The picture appears.","","us1",3.4],["A trained person reads the picture.","","us2",2.8]]);
// lumbar puncture, sputum, H. pylori
BASE.lp='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/><rect x="40" y="190" width="300" height="34" rx="14" fill="#BFD6F2"/>';
SCN.lp=function(c){var k=c.st[2],a=c.u,e=ease(a),curl=k==="lp0"?e:1,fx="",lab="";
 var kx=lerp(250,196,curl),fy=lerp(206,224,curl);fx+='<circle cx="110" cy="176" r="22" fill="'+SK+'"/><path d="M116 156 q16 -10 30 0" stroke="'+HAIR+'" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="128" y="168" width="124" height="38" rx="18" fill="'+SH+'"/><path d="M246 190 L'+kx+' 212 L'+lerp(300,236,curl)+' '+fy+'" stroke="'+PANTS+'" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M140 196 Q132 208 '+lerp(150,170,curl)+' 210" stroke="'+SK+'" stroke-width="10" fill="none" stroke-linecap="round"/>';
 if(k!=="lp0")fx+='<circle cx="226" cy="186" r="20" fill="none" stroke="'+BL+'" stroke-width="3" stroke-dasharray="5 4"/>'+txt(226,156,"Sterile area",10,BL);
 if(k==="lp2"){fx+='<rect x="286" y="96" width="30" height="64" rx="10" fill="#fff" stroke="#8794A8" stroke-width="2"/><rect x="290" y="130" width="22" height="26" rx="8" fill="#E8F1FD"/>';lab="The fluid goes to the lab"}
 fx+=txt(190,282,k==="lp0"?"Curl up on the side, knees to chest":k==="lp1"?"A trained doctor does this under sterile conditions":"Rest afterwards as advised",12,INK,"middle",700);
 return{fx:fx+(lab?txt(190,262,lab,11,DIM):""),hand:"",pain:false}};
def("Lumbar puncture","lp",[["Curl up on the side, knees to the chest.","","lp0"],["A trained doctor cleans the back and takes the fluid under sterile conditions.","","lp1",3.2],["The fluid goes to the lab. Rest afterwards as advised.","","lp2",3.0]]);
BASE.sp='<rect x="0" y="236" width="380" height="64" fill="#E4EFFC"/><rect x="250" y="170" width="70" height="74" rx="14" fill="#fff" stroke="#8794A8" stroke-width="3"/><rect x="248" y="158" width="74" height="18" rx="6" fill="#9CC9F0"/>'+'';
SCN.sp=function(c){var k=c.st[2],a=c.u,fx="",ph=(Math.sin(c.t*9)+1)/2;
 fx+='<circle cx="150" cy="120" r="46" fill="'+SK+'"/><path d="M112 100 q38 -44 76 0" fill="'+HAIR+'"/><ellipse cx="168" cy="112" rx="3" ry="3.4" fill="'+HAIR+'"/><path d="M196 128 q-10 8 -24 4" stroke="'+HAIR+'" stroke-width="2.6" fill="none"/><rect x="120" y="164" width="60" height="76" rx="24" fill="'+SH+'"/>';
 if(k==="sp0")fx+='<rect x="190" y="120" width="26" height="40" rx="8" fill="#9CC9F0" stroke="#8794A8"/>'+txt(190,40,"Rinse the mouth with water",13,INK,"middle",700);
 if(k==="sp1"){for(var i=0;i<6;i++){var p2=(a*4+i*.17)%1;fx+='<circle cx="'+(196+p2*54)+'" cy="'+(140+p2*30+i*3)+'" r="'+(2+p2*2)+'" fill="#F0E6A8" opacity="'+(1-p2)+'"/>'}fx+=txt(190,40,"Cough deeply from the chest",13,INK,"middle",700)+txt(190,58,"Early morning is best",11,DIM)}
 if(k==="sp2")fx+=txt(190,40,"Close the pot tightly and label it",13,INK,"middle",700)+'<rect x="262" y="196" width="46" height="16" rx="4" fill="#FFF" stroke="#A9B8CE"/>';
 return{fx:fx,hand:"",pain:false}};
def("Sputum for TB","sp",[["Rinse the mouth with water.","","sp0"],["Cough deeply from the chest into the pot. Early morning is best.","","sp1",3.4],["Close the pot tightly, label it and send it to the lab.","","sp2",3.0]]);
def("H. pylori test","lab",[["Collect the sample the test needs.","","lab|samp|Stool, breath or blood, whichever is available"],["Label it and send it to the lab with the request form.","","lab|samp|Send the sample with the request form",3.0]]);
})();
