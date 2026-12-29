/* ActiCheck exam demos, version 2 (new style). Same API as before: ACTI_DEMOS.has(text), ACTI_DEMOS.mount(box,text).
   To add a demo, add a line to D keyed by the exact exam item text in rules.js. Scenes: belly, chest, back, face, arms, pit, slr.
   Steps are [caption, point, action, seconds, fromAngle, toAngle]. Everything is drawn in code, so it works offline.
   Left and right are the PATIENT'S left and right: on screen the patient's right is on the viewer's left.
   Every demo must be checked by a doctor before real use. */
(function(){
var INK="#06204D",SK="#C98F68",SK2="#B77D58",HD="#E3B38F",SH="#5B8DB8",PN="#E5484D",BL="#1B6CF5",TUBE="#2A3A55";
var P={ruq:[152,172],luq:[228,172],rlq:[152,236],llq:[228,236],epi:[190,152],sp:[190,262],lr:[150,118],ll:[230,118],br:[148,196],bl:[232,196],kr:[226,190],kl:[154,190]};
var D={};
function def(name,sc,steps){D[name]={sc:sc,st:steps}}
function B(n,s){def(n,"belly",s)}
B("Tender belly",[["Press gently, upper right.","ruq","p"],["Upper left.","luq","p"],["Lower left.","llq","p"],["Lower right. Ask about pain at each spot.","rlq","p!"]]);
B("Tender above the pubic bone",[["Press gently just above the pubic bone.","sp","p"],["Ask if it hurts.","sp","p!"]]);
B("Tender at the top of the belly",[["Press just below the breastbone.","epi","p"],["Ask if it hurts.","epi","p!"]]);
B("Tender in the lower right belly",[["Start away from the sore spot.","llq","p"],["Press gently in the lower right belly.","rlq","p"],["Watch the face for pain.","rlq","p!"]]);
B("Pain on quick release (rebound)",[["Press slowly and deeply, lower right.","rlq","h"],["Release fast. Sudden sharp pain is positive.","rlq","r!"]]);
B("Enlarged or tender spleen",[["Start low on the left.","llq","p"],["Move up toward the left ribs as the patient breathes in.","luq","e"]]);
B("Tender enlarged liver",[["Start low on the right.","rlq","p"],["Move up under the right ribs as the patient breathes in.","ruq","e"]]);
B("Belly soft, not rigid",[["Press gently all over.","ruq","s"],["A soft belly gives. A rigid one stays hard.","llq","s"]]);
def("Crackles or bronchial breathing","chest",[["Listen at the top of the right lung.","lr","c"],["Then the left.","ll","c"],["Then both lung bases.","br","c"]]);
def("Crackles at both lung bases","chest",[["Listen at the right base.","br","c"],["Then the left base.","bl","c"]]);
def("Wheeze on both sides when breathing out","chest",[["Listen on the right.","lr","w"],["Then the left. Ask the patient to breathe out fully.","ll","w"]]);
def("Dull note on tapping","chest",[["Tap over the right chest.","br","x"],["Tap over the left. A dull note is abnormal.","bl","xd"]]);
def("Tender over the back below the ribs","back",[["Patient sits. Tap gently over the right kidney area at the back.","kr","k!"],["Then the left.","kl","k"]]);
def("Pale inside the lower eyelids","face",[["Gently pull down the lower eyelid.","","lid"],["Pink inside is normal. Pale or white suggests anaemia.","","lid2",3.4]]);
def("Yellow eyes","face",[["Look at the whites of the eyes in daylight.","","y0"],["Yellow whites suggest jaundice.","","y1",3.2]]);
def("Face droops when smiling","face",[["Ask the patient to smile.","","sm0"],["One side drooping is abnormal.","","sm1",3.2]]);
def("Red throat without pus","face",[["Ask the patient to open wide.","","th0"],["Look at the throat and tonsils for redness or pus.","","th1",3.2]]);
def("Coated tongue","face",[["Ask the patient to stick out the tongue.","","tg0"],["Look for a thick white coat.","","tg1",3.2]]);
def("Arm drifts down when held up","arms",[["Ask the patient to hold both arms up, eyes closed.","","a0"],["Watch for 10 seconds.","","a1",3.4],["One arm sinking is abnormal.","","a2",3.2]]);
def("Pitting ankle swelling","pit",[["Press firmly over the shin with your thumb.","","t0"],["Hold for 5 seconds.","","t1",3.4],["Release. A dent that stays is pitting.","","t2",3.4]]);
D["Swollen ankles"]=D["Pitting ankle swelling"];
def("Pain on straight leg raise","slr",[["Patient lies flat, knee straight.","","a",2.2,0,0],["Lift the straight leg slowly.","","a",3.6,0,55],["Leg pain between 30 and 70° is positive. Back pain alone does not count.","","a",3.8,55,55],["Lower the leg slowly.","","a",2.8,55,0]]);

var ease=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},lerp=function(a,b,u){return a+(b-a)*u},cl=function(x){return Math.max(0,Math.min(1,x))};
var FACE='<circle cx="190" cy="46" r="25" fill="'+SK+'"/><path d="M168 38 q22 -18 44 0" stroke="#2B1D16" stroke-width="7" stroke-linecap="round" fill="none"/><g class="eyes"><ellipse cx="180" cy="48" rx="2.6" ry="3" fill="#2B1D16"/><ellipse cx="200" cy="48" rx="2.6" ry="3" fill="#2B1D16"/></g><path class="brw" d="M174 41 q6 -2 11 0 M195 41 q6 -2 11 0" stroke="#2B1D16" stroke-width="1.8" stroke-linecap="round" fill="none"/><path class="mth" d="M182 60 Q190 64 198 60" stroke="#2B1D16" stroke-width="2.2" stroke-linecap="round" fill="none"/><text class="ow" x="224" y="44" font-size="11" font-weight="800" fill="'+PN+'" opacity="0">Pain</text>';
var LBL=function(t,y){return '<text x="190" y="'+(y||294)+'" font-size="11" font-weight="800" text-anchor="middle" fill="'+INK+'">'+t+'</text>'};
var BASE={
belly:'<rect x="64" y="14" width="252" height="292" rx="26" fill="#BFD6F2" opacity=".7"/><rect x="180" y="66" width="20" height="16" fill="'+SK2+'"/><path d="M104 96 L96 238" stroke="'+SK2+'" stroke-width="20" stroke-linecap="round"/><path d="M276 96 L284 238" stroke="'+SK2+'" stroke-width="20" stroke-linecap="round"/><path d="M120 86 Q190 66 260 86 L268 150 Q272 232 252 282 L128 282 Q108 232 112 150 Z" fill="'+SK+'"/><path d="M118 88 Q190 68 262 88 L267 138 Q190 152 113 138 Z" fill="'+SH+'"/>'+FACE+'<path d="M190 150 V280 M114 205 H266" stroke="#fff" stroke-opacity=".45" stroke-dasharray="3 5"/><ellipse cx="190" cy="205" rx="3.5" ry="4.5" fill="'+SK2+'"/><g font-size="9" font-weight="800" fill="#fff" fill-opacity=".8" text-anchor="middle"><text x="152" y="160">RUQ</text><text x="228" y="160">LUQ</text><text x="152" y="256">RLQ</text><text x="228" y="256">LLQ</text></g><text x="88" y="208" font-size="10" font-weight="800" fill="#5B7396">R</text><text x="284" y="208" font-size="10" font-weight="800" fill="#5B7396">L</text>',
chest:'<rect x="180" y="66" width="20" height="18" fill="'+SK2+'"/><path d="M96 150 Q100 86 190 80 Q280 86 284 150 L278 280 L102 280 Z" fill="'+SK+'"/>'+FACE+'<g class="lungs"><path d="M186 100 Q146 92 128 140 Q120 214 156 240 Q184 238 186 210 Z" fill="rgba(27,108,245,.16)" stroke="rgba(27,108,245,.55)" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M194 100 Q234 92 252 140 Q260 214 224 240 Q196 238 194 210 Z" fill="rgba(27,108,245,.16)" stroke="rgba(27,108,245,.55)" stroke-width="1.4" stroke-dasharray="4 4"/></g><text x="86" y="270" font-size="10" font-weight="800" fill="#5B7396">R</text><text x="288" y="270" font-size="10" font-weight="800" fill="#5B7396">L</text>',
back:'<rect x="180" y="66" width="20" height="18" fill="'+SK2+'"/><path d="M96 150 Q100 86 190 80 Q280 86 284 150 L278 282 L102 282 Z" fill="'+SK+'"/><path d="M190 84 V282" stroke="'+SK2+'" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M146 110 Q166 150 160 168 M234 110 Q214 150 220 168" stroke="'+SK2+'" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M110 230 Q190 246 270 230" stroke="'+SK2+'" stroke-width="2" fill="none"/><circle cx="190" cy="46" r="25" fill="#2B1D16"/><text x="86" y="270" font-size="10" font-weight="800" fill="#5B7396">L</text><text x="288" y="270" font-size="10" font-weight="800" fill="#5B7396">R</text>',
face:'<rect x="160" y="226" width="60" height="56" fill="'+SK2+'"/><path d="M50 300 Q64 258 150 250 L230 250 Q316 258 330 300 Z" fill="'+SH+'"/><circle cx="100" cy="152" r="13" fill="'+SK2+'"/><circle cx="280" cy="152" r="13" fill="'+SK2+'"/><ellipse cx="190" cy="150" rx="88" ry="104" fill="'+SK+'"/><path d="M102 134 Q98 44 190 42 Q284 44 278 134 Q262 84 190 80 Q118 84 102 134 Z" fill="#2B1D16"/><path d="M190 140 q-9 30 -3 40 q9 5 17 0" stroke="'+SK2+'" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M122 108 q26 -12 50 0 M208 108 q26 -12 50 0" stroke="#2B1D16" stroke-width="5" stroke-linecap="round" fill="none"/>',
arms:'<rect x="140" y="92" width="100" height="168" rx="38" fill="'+SH+'"/><circle cx="190" cy="58" r="27" fill="'+SK+'"/><path d="M174 56 q7 5 14 0 M192 56 q7 5 14 0" stroke="#2B1D16" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M172 76 q18 8 36 0" stroke="#2B1D16" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M170 36 q20 -14 40 0" stroke="#2B1D16" stroke-width="8" stroke-linecap="round" fill="none"/><text x="130" y="276" font-size="10" font-weight="800" fill="#5B7396">R</text><text x="244" y="276" font-size="10" font-weight="800" fill="#5B7396">L</text>',
pit:'<rect x="14" y="228" width="352" height="22" rx="9" fill="#BFD6F2"/><path d="M24 176 L252 166 Q304 166 318 182 L318 212 Q304 226 252 224 L24 214 Z" fill="'+SK+'"/><ellipse cx="274" cy="196" rx="38" ry="30" fill="'+SK+'" stroke="'+SK2+'" stroke-width="1.2" opacity=".95"/><path d="M312 204 Q356 198 358 216 Q356 228 318 224 Z" fill="'+SK+'"/>',
slr:'<rect x="8" y="230" width="384" height="24" rx="9" fill="#BFD6F2"/><rect x="8" y="226" width="384" height="10" rx="5" fill="#E4EFFC"/><rect x="28" y="252" width="10" height="12" rx="3" fill="#BFD6F2"/><rect x="362" y="252" width="10" height="12" rx="3" fill="#BFD6F2"/><path class="zone" fill="rgba(245,185,60,.2)"/><path class="z30" stroke="#F5B93C" stroke-width="1.4" stroke-dasharray="4 5"/><path class="z70" stroke="#F5B93C" stroke-width="1.4" stroke-dasharray="4 5"/><text class="t30" font-size="11" font-weight="800" fill="#7A4B00"></text><text class="t70" font-size="11" font-weight="800" fill="#7A4B00" text-anchor="middle"></text><rect x="26" y="208" width="66" height="20" rx="10" fill="#fff" opacity=".9"/><rect x="84" y="190" width="84" height="38" rx="19" fill="'+SH+'"/><circle cx="62" cy="206" r="19" fill="'+SK+'"/><path d="M46 200 q12 -16 30 -4" stroke="#2B1D16" stroke-width="6" stroke-linecap="round" fill="none"/><line x1="160" y1="214" x2="328" y2="216" stroke="#20406F" stroke-width="24" stroke-linecap="round"/><ellipse cx="338" cy="219" rx="13" ry="8" fill="#16243F"/>'
};
var VB={slr:"0 0 400 270"};
var EXT={D:D,BASE:BASE,VB:VB,P:P,def:def,K:{INK:INK,SK:SK,SK2:SK2,HD:HD,SH:SH,PN:PN,BL:BL,TUBE:TUBE},ease:ease,lerp:lerp,cl:cl,hand:null,LBL:LBL,eye:eye,mouthSVG:mouthSVG,FACE:FACE};
function hand(x,y,sc,rot){return '<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+sc+')"><ellipse cx="3" cy="6" rx="15" ry="18" fill="#000" opacity=".16"/><rect x="-14" y="-18" width="28" height="38" rx="13" fill="'+HD+'" stroke="#B08A66"/><path d="M-5 -16 V-4 M2 -17 V-4 M9 -16 V-4" stroke="#B08A66" stroke-width="1" opacity=".7"/></g>'}
function eye(cx,cy,sc,iris){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="23" ry="12" fill="'+sc+'" stroke="'+SK2+'" stroke-width="1.5"/><circle cx="'+cx+'" cy="'+cy+'" r="7.5" fill="#2B1D16"/><circle cx="'+(cx+2)+'" cy="'+(cy-2)+'" r="2" fill="#fff"/>'}
EXT.hand=hand;var MOUTH="M156 212 Q190 222 224 212";
function mouthSVG(d,w){return '<path d="'+d+'" stroke="#7A3B32" stroke-width="'+(w||4.5)+'" stroke-linecap="round" fill="none"/>'}

// Each scene returns {fx:svg string, hand:svg string, pain:bool, tag:string}. s step, u progress in step, a = action progress, t seconds.
var SCN=EXT.SCN={
belly:function(c){var st=c.st,act=st[2],pt=P[st[1]],fx="",hs=1,pain=false,tag="",rot=-14,a=c.a;
 var dip=act==="r!"?(a<.6?cl(a/.3):Math.max(0,1-(a-.6)/.08)):Math.sin(Math.min(1,a*1.2)*Math.PI);hs=1-.13*dip;
 if(a>0&&act!=="r!"&&act!=="h")fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(10+26*a)+'" fill="none" stroke="#fff" stroke-width="2" opacity="'+(.7*(1-a))+'"/>';
 if(act==="s")fx+='<ellipse cx="'+pt[0]+'" cy="'+(pt[1]+6)+'" rx="'+(22*dip)+'" ry="'+(10*dip)+'" fill="#7C533A" opacity=".35"/>';
 if(act==="r!"&&a>.62){var q=(a-.62)/.38;fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(14+46*q)+'" fill="none" stroke="'+PN+'" stroke-width="3.5" opacity="'+(1-q)+'"/>';pain=true;tag="REBOUND PAIN: POSITIVE"}
 if(act==="e"){var q2=ease(a);fx+='<path d="M'+(pt[0]-30)+' '+(pt[1]+16)+' Q'+pt[0]+' '+(pt[1]+16-24*q2)+' '+(pt[0]+30)+' '+(pt[1]+16)+'" stroke="#7C533A" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/><text x="'+pt[0]+'" y="'+(pt[1]+38)+'" font-size="9.5" font-weight="800" text-anchor="middle" fill="#fff">breathe in</text>'}
 if(act==="p!"&&a>.3){pain=true;tag="TENDER: POSITIVE";fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(12+8*Math.abs(Math.sin(a*9)))+'" fill="'+PN+'" opacity=".3"/>'}
 if(act==="s"&&a>.55)fx+=LBL(c.s===1?"Gives under the hand":"Soft");
 return{fx:fx,hand:hand(c.x,c.y,hs,rot),pain:pain,tag:tag}},
chest:function(c){var st=c.st,act=st[2],pt=P[st[1]],fx="",a=c.a,x=c.x,y=c.y,h="";
 if(act==="x"||act==="xd"){var ph=(a*5)%1;if(a>.15)fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(8+22*ph)+'" fill="none" stroke="'+(act==="xd"?INK:BL)+'" stroke-width="2" opacity="'+(.7*(1-ph))+'"/>';fx+=LBL(act==="xd"?"Dull, flat note":"Resonant note");h=hand(x,y,1-.12*Math.abs(Math.sin(a*Math.PI*5)),-6)}
 else{fx+='<path d="M'+x+' '+(y-12)+' C'+(x+(x<190?-28:28))+' '+(y-60)+' 190 '+(y-30)+' 190 84" stroke="'+TUBE+'" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="'+x+'" cy="'+y+'" r="13" fill="'+TUBE+'"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#9DB4D3"/>';
  if(a>.1){if(act==="c"){for(var k=0;k<7;k++){var p2=(a*6+k*.37)%1,an=k*2.4;fx+='<circle cx="'+(x+Math.cos(an)*(14+14*p2))+'" cy="'+(y+Math.sin(an)*(14+14*p2))+'" r="1.8" fill="'+PN+'" opacity="'+(1-p2)+'"/>'}}
   else{var wv="";for(var k2=0;k2<=24;k2++){wv+=(k2?"L":"M")+(x-30+k2*2.5)+" "+(y+26+5*Math.sin(k2*.9+c.t*10)*cl(a*2))}fx+='<path d="'+wv+'" stroke="'+BL+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>'}
   fx+=LBL(act==="c"?"Crackling sounds":"Whistling on breathing out")}}
 return{fx:fx,hand:h,pain:false,breath:1+.035*Math.sin(c.t*3.2)}},
back:function(c){var st=c.st,act=st[2],pt=P[st[1]],a=c.a,fx="",pain=false,tag="";
 if(a>.1&&act==="k!"){pain=true;tag="TENDER: POSITIVE";fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(12+8*Math.abs(Math.sin(a*9)))+'" fill="'+PN+'" opacity=".32"/>'}
 if(a>.1)fx+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(8+20*((a*4)%1))+'" fill="none" stroke="#fff" stroke-width="2" opacity="'+(.6*(1-((a*4)%1)))+'"/>';
 fx+=LBL(act==="k!"?"Sharp pain on tapping: positive":"Compare both sides");
 var hs=1-.15*Math.abs(Math.sin(a*Math.PI*4));
 return{fx:fx,hand:'<g transform="translate('+c.x+' '+c.y+') scale('+hs+')"><circle cx="2" cy="5" r="14" fill="#000" opacity=".16"/><circle r="12" fill="'+HD+'" stroke="#B08A66"/></g>',pain:false,tag:tag,pain2:pain}},
face:function(c){var k=c.st[2],a=c.a,e=ease(a),f="",h="",lab="";
 var L=[148,128],R=[232,128];
 if(k==="lid"||k==="lid2"){var pull=k==="lid"?e:1,pale=k==="lid2"?cl((c.u-.35)/.4):0,col=pale>0?"rgb("+Math.round(lerp(229,243,pale))+","+Math.round(lerp(138,222,pale))+","+Math.round(lerp(138,214,pale))+")":"#E58A8A";
  f=eye(R[0],R[1],"#fff")+eye(L[0],L[1],"#fff")+'<ellipse cx="'+L[0]+'" cy="'+(141+5*pull)+'" rx="'+(24*pull)+'" ry="'+(1+10*pull)+'" fill="'+col+'" stroke="#C26E6E" stroke-width="'+(pull>.3?1:0)+'"/>';
  var fy=lerp(216,164,e);h=hand(L[0]+34*pull+10,fy,.9,-8);lab=k==="lid"?"":(pale<.5?"Pink inside: normal":"Pale or white: suggests anaemia");
  f+=mouthSVG(MOUTH)}
 else if(k==="y0"||k==="y1"){var y=k==="y1"?ease(cl(c.u/.7)):0,sc="rgb("+Math.round(lerp(255,232,y))+","+Math.round(lerp(255,212,y))+","+Math.round(lerp(255,74,y))+")";
  f=eye(L[0],L[1],sc)+eye(R[0],R[1],sc)+mouthSVG(MOUTH);lab=y>.5?"Yellow whites: jaundice":"White: normal"}
 else if(k==="sm0"||k==="sm1"){var sm=k==="sm0"?e:1,dr=k==="sm1"?ease(cl(c.u/.6)):0,
   lx=154,ly=212+6*sm+13*dr,rx=226,ry=212+6*sm-2*dr,cy=222+16*sm-8*dr;
  f=eye(L[0],L[1],"#fff")+eye(R[0],R[1],"#fff")+mouthSVG("M"+lx+" "+ly+" Q190 "+cy+" "+rx+" "+ry)+(dr>.5?'<path d="M150 190 q-6 14 -2 26" stroke="'+SK2+'" stroke-width="2" fill="none" opacity=".0"/>':"");
  lab=k==="sm1"&&dr>.6?"Right side droops: abnormal":""}
 else if(k==="th0"||k==="th1"){var op=k==="th0"?e:1,red=k==="th1"?ease(cl(c.u/.6)):0,tc="rgb("+Math.round(lerp(226,201,red))+","+Math.round(lerp(120,60,red))+","+Math.round(lerp(120,60,red))+")";
  f=eye(L[0],L[1],"#fff")+eye(R[0],R[1],"#fff")+'<ellipse cx="190" cy="208" rx="'+(18+30*op)+'" ry="'+(4+32*op)+'" fill="#4A1A1A"/>'+(op>.5?'<circle cx="162" cy="212" r="10" fill="'+tc+'"/><circle cx="218" cy="212" r="10" fill="'+tc+'"/><path d="M190 190 q-5 12 0 20 q5 -8 0 -20" fill="#C77"/><ellipse cx="190" cy="232" rx="30" ry="7" fill="#D26A6A"/>':"");
  lab=k==="th1"&&red>.5?"Red tonsils, no pus":""}
 else{var ex=k==="tg0"?e:1,co=k==="tg1"?ease(cl(c.u/.6)):0;
  f=eye(L[0],L[1],"#fff")+eye(R[0],R[1],"#fff")+'<ellipse cx="190" cy="212" rx="30" ry="10" fill="#4A1A1A"/><rect x="170" y="208" width="40" height="'+(8+52*ex)+'" rx="18" fill="#D26A6A"/><rect x="174" y="'+(214)+'" width="32" height="'+(46*ex*co)+'" rx="14" fill="#F3F0E6" opacity="'+(.9*co)+'"/>'+mouthSVG("M160 206 Q190 196 220 206",3);
  lab=k==="tg1"&&co>.5?"Thick white coat":""}
 if(lab)f+=LBL(lab);return{fx:f,hand:h,pain:false}},
arms:function(c){var k=c.st[2],a=c.a,dr=k==="a2"?ease(a)*38:0,fx="",lab="";
 var armL='<g transform="rotate('+(-dr)+' 146 108)"><path d="M146 108 L96 22" stroke="'+SK+'" stroke-width="17" stroke-linecap="round"/><circle cx="96" cy="22" r="11" fill="'+HD+'"/></g>';
 var armR='<path d="M234 108 L284 22" stroke="'+SK+'" stroke-width="17" stroke-linecap="round"/><circle cx="284" cy="22" r="11" fill="'+HD+'"/>';
 fx='<path d="M96 22 H70" stroke="#5B7396" stroke-width="1.2" stroke-dasharray="3 4" opacity="'+(k==="a2"?.9:0)+'"/>'+armL+armR;
 if(k==="a1")fx+='<text x="190" y="196" font-size="38" font-weight="800" text-anchor="middle" fill="#fff" opacity=".95">'+Math.max(0,10-Math.floor(a*10))+'</text>';
 if(k==="a2"&&a>.5)lab="Right arm sinks: abnormal";
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false}},
pit:function(c){var k=c.st[2],a=c.a,e=ease(a),ty=k==="t0"?lerp(96,171,e):k==="t1"?171:lerp(171,96,e),dent=k==="t0"?e:k==="t1"?1:1-ease(cl(c.u*1.2))*.0,fx="",lab="";
 var show=k==="t2"?1:dent;
 fx+='<ellipse cx="200" cy="170" rx="'+(15*show)+'" ry="'+(4.5*show)+'" fill="#7C533A" opacity=".55"/>';
 fx+='<g transform="translate(200 '+ty+')"><rect x="-11" y="-60" width="22" height="64" rx="11" fill="'+HD+'" stroke="#B08A66"/><ellipse cx="0" cy="2" rx="9" ry="5" fill="#D9A67F"/></g>';
 if(k==="t1")fx+='<text x="200" y="76" font-size="30" font-weight="800" text-anchor="middle" fill="'+BL+'">'+Math.max(1,5-Math.floor(a*5))+'</text>';
 if(k==="t2"&&a>.35)lab="A dent that stays is pitting";
 return{fx:fx+(lab?LBL(lab):""),hand:"",pain:false}},
slr:function(c){var an=lerp(c.st[4],c.st[5],ease(c.u)),H={x:160,y:208},fx="";
 var pt=function(a,r){return[H.x+r*Math.cos(a*Math.PI/180),H.y-r*Math.sin(a*Math.PI/180)]};
 var inZone=c.s===2&&an>=30&&an<=70,pulse=.55+.45*Math.sin(c.t*7),A=pt(an,172),hx=A[0],hy=A[1]+13;
 fx+='<g transform="translate(160 208) rotate('+(-an)+')"><line x1="0" y1="0" x2="168" y2="2" stroke="#2F5FA8" stroke-width="24" stroke-linecap="round"/>'+(inZone?'<path d="M26 12 L150 13" stroke="'+PN+'" stroke-width="12" stroke-linecap="round" opacity="'+(pulse*.45)+'"/><path d="M26 12 L150 13" stroke="'+PN+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9" stroke-dashoffset="'+(-(c.t*30)%10)+'"/>':"")+'<ellipse cx="180" cy="6" rx="13" ry="8" fill="#16243F"/></g><circle cx="160" cy="208" r="5" fill="#fff" stroke="'+BL+'" stroke-width="2.5"/>';
 if(an>1.5){var s0=pt(0,92),e0=pt(an,92),m=pt(an/2,112);fx+='<path d="M'+s0[0]+' '+s0[1]+' A92 92 0 0 0 '+e0[0]+' '+e0[1]+'" stroke="'+BL+'" stroke-width="3" stroke-linecap="round" fill="none"/>'+(an>12?'<text x="'+m[0]+'" y="'+(m[1]+4)+'" font-size="13" font-weight="800" fill="'+BL+'" text-anchor="middle">'+Math.round(an)+'°</text>':"")}
 fx+='<path d="M'+hx+' '+hy+' Q'+(hx+40)+' '+(hy+8)+' 410 '+(hy+36)+'" stroke="'+SK+'" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="'+hx+'" cy="'+hy+'" r="9" fill="'+SK+'" stroke="#fff" stroke-width="1.5"/>';
 fx+='<text x="14" y="40" font-size="40" font-weight="800" fill="'+BL+'">'+Math.round(an)+'</text><text x="66" y="40" font-size="13" font-weight="700" fill="#5B7396">° from bed</text>';
 return{fx:fx,hand:"",pain:false,tag:inZone?"PAIN IN 30–70° = POSITIVE":""}}
};
function css(){if(document.getElementById("dmx-css"))return;var s=document.createElement("style");s.id="dmx-css";
 s.textContent=".dmx .dst{position:relative;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#EAF4FF,#CFEBFA);cursor:pointer}.demo .dmx svg{display:block;width:100%;height:auto;max-height:none}.dmx video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.dmx .dno{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-weight:700;color:#06204D}.dmx .dno[hidden]{display:none}.dmx .left .dtg{right:auto;left:10px}.dmx .low .dtg{top:auto;bottom:10px}.dmx .dtg{position:absolute;right:10px;top:10px;font-size:.6875rem;font-weight:800;letter-spacing:.04em;color:#7A4B00;background:#FFF1CC;border-radius:8px;padding:4px 8px}.dmx .dbar span{cursor:pointer;position:relative}.dmx .dbar span:after{content:'';position:absolute;left:0;right:0;top:-14px;bottom:-14px}.dmx .dhint{font-size:.75rem;font-weight:600;color:var(--mute);margin-top:2px}";
 document.head.appendChild(s)}
window.ACTI_DEMOS={ext:EXT,has:function(t){return!!D[t]},mount:function(box,text){var d=D[text];if(!d)return;css();
 var n=d.st.length,dur=d.st.map(function(x){return x[3]||2.6}),starts=[],tot=0;dur.forEach(function(x){starts.push(tot);tot+=x});
 box.innerHTML='<div class="dmx"><div class="dst"><svg viewBox="'+(VB[d.sc]||"0 0 380 300")+'" role="img" aria-label="'+text.replace(/"/g,"&quot;")+'"><g class="base"></g><g class="fx"></g><g class="hd"></g></svg><div class="dtg" hidden></div></div><div class="dbar"></div><div class="dcap" aria-live="polite"></div><div class="dhint">Tap the picture to pause. Tap a bar to jump.</div></div>';
 var S=box.querySelector("svg"),baseG=S.querySelector(".base"),curSc=null,fxg=S.querySelector(".fx"),hg=S.querySelector(".hd"),bar=box.querySelector(".dbar"),cap=box.querySelector(".dcap"),tg=box.querySelector(".dtg");
 for(var i=0;i<n;i++){(function(i){var sp=document.createElement("span");sp.onclick=function(){t=starts[i];run=true;if(on)vid.currentTime=t+.001};bar.appendChild(sp)})(i)}
 function setScene(k){if(k===curSc)return;curSc=k;S.setAttribute("viewBox",VB[k]||"0 0 380 300");baseG.innerHTML=BASE[k]||"";if(k==="slr"){var H={x:160,y:208},R=150,pp=function(a,r){return[H.x+r*Math.cos(a*Math.PI/180),H.y-r*Math.sin(a*Math.PI/180)]},a3=pp(30,R),a7=pp(70,R);
  S.querySelector(".zone").setAttribute("d","M160 208 L"+a3[0]+" "+a3[1]+" A150 150 0 0 0 "+a7[0]+" "+a7[1]+" Z");S.querySelector(".z30").setAttribute("d","M160 208 L"+a3[0]+" "+a3[1]);S.querySelector(".z70").setAttribute("d","M160 208 L"+a7[0]+" "+a7[1]);
  var l3=pp(30,158),l7=pp(70,162),t3=S.querySelector(".t30"),t7=S.querySelector(".t70");t3.setAttribute("x",l3[0]);t3.setAttribute("y",l3[1]+4);t3.textContent="30°";t7.setAttribute("x",l7[0]);t7.setAttribute("y",l7[1]-2);t7.textContent="70°"}}
 var t=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches?starts[n-1]*.6:0,run=!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),last=null,ci=-1;
 // Video on top of the drawing. The drawing keeps its shape and works out the result label, and shows instead if the video cannot load.
 var file=(window.ACTI_VIDEOS||{})[text],vid=null,on=false,dst=box.querySelector(".dst");
 function drawn(){if(on||!box.isConnected)return;S.style.visibility="";if(d.v&&!box.querySelector(".dno")){var no=document.createElement("div");no.className="dno";no.textContent="This video is not saved on this phone yet. Connect to the internet to see it.";dst.appendChild(no)}}
 if(file){S.style.visibility="hidden";vid=document.createElement("video");vid.muted=true;vid.playsInline=true;vid.loop=true;vid.preload="auto";vid.style.visibility="hidden";vid.setAttribute("aria-label",text);
  vid.onloadeddata=function(){on=true;S.style.visibility="hidden";vid.style.visibility="";var no=box.querySelector(".dno");if(no)no.remove();vid.currentTime=t+.001;
   if(file==="slr"||file==="rebound")dst.classList.add("low");else if(/^(belly|chest|temp)/.test(d.sc)&&file.indexOf("pulse-slow")!==0)dst.classList.add("left")};
  vid.onerror=function(){on=false;dst.classList.remove("low","left");vid.remove();drawn()};vid.src="videos/"+file+".mp4";S.after(vid);setTimeout(drawn,1500)}else drawn();
 dst.onclick=function(){run=!run};
 function frame(now){if(!box.isConnected){if(vid){vid.onerror=null;vid.removeAttribute("src");vid.load()}return}if(on){t=vid.currentTime;if(run&&vid.paused)vid.play().catch(function(e){if(e.name==="NotAllowedError")run=false});else if(!run&&!vid.paused)vid.pause()}else if(last!==null&&run)t+=Math.min(.05,(now-last)/1000);last=now;if(t>=tot)t=0;
  var s=n-1;for(var i=0;i<n;i++)if(t<starts[i]+dur[i]){s=i;break}var u=cl((t-starts[s])/dur[s]),st0=d.st[s],sa=st0[2],sk=d.sc;var mm=sa.match(/^([a-z0-9]+):(.*)$/);if(mm&&SCN[mm[1]]){sk=mm[1];sa=mm[2]}var pr=sa.split("|"),st=[st0[0],st0[1],pr[0],st0[3],st0[4],st0[5]];setScene(sk);pt=P[st[1]]||[190,150],prevp=s===0?[pt[0]+70,pt[1]+60]:(P[d.st[s-1][1]]||pt),m=ease(cl(u/.4)),a=cl((u-.4)/.6);
  var c={s:s,u:u,st:st,pr:pr.slice(1),k:sk,t:t,a:sk==="belly"||sk==="chest"||sk==="back"?a:u,x:lerp(prevp[0],pt[0],m),y:lerp(prevp[1],pt[1],m)};
  var r=d.v?{fx:""}:SCN[sk](c);fxg.innerHTML=r.fx;hg.innerHTML=r.hand||"";
  var wp=r.pain||r.pain2;if(S.querySelector(".eyes")&&S.querySelector(".brw")&&S.querySelector(".ow")){var e1=S.querySelector(".eyes"),b1=S.querySelector(".brw"),m1=S.querySelector(".mth"),o1=S.querySelector(".ow");e1.setAttribute("transform",wp?"translate(0 48) scale(1 .35) translate(0 -48)":"");b1.setAttribute("d",wp?"M174 38 q6 4 11 2 M195 40 q6 2 11 -2":"M174 41 q6 -2 11 0 M195 41 q6 -2 11 0");m1.setAttribute("d",wp?"M182 63 Q190 56 198 63":"M182 60 Q190 64 198 60");o1.setAttribute("opacity",wp?1:0)}
  if(r.breath&&S.querySelector(".lungs")){var lg=S.querySelector(".lungs");lg.setAttribute("transform","translate(190 170) scale("+r.breath+") translate(-190 -170)")}
  tg.hidden=!r.tag;if(r.tag)tg.textContent=r.tag;
  if(s!==ci){ci=s;cap.textContent=st0[0];Array.prototype.forEach.call(bar.children,function(b,k){b.className=k===s?"on":""})}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame)}};
})();
