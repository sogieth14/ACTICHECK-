/* ActiCheck haptics. Android and other browsers use the vibration API. iPhone Safari has no vibration API, so on
   iOS 17.4 and later this uses the system switch-control feedback through a hidden switch (it only works from a tap,
   and Apple may change it). Turn it off with the button in the header. Everything fails silently. */
(function(){
var KEY="acticheck_haptics",on=true;try{on=localStorage.getItem(KEY)!=="0"}catch(e){}
var vib=typeof navigator.vibrate==="function",ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),lab=null,sw=null,timers=[];
function mk(){if(lab||!document.body)return;lab=document.createElement("label");lab.setAttribute("aria-hidden","true");lab.style.cssText="position:fixed;left:-60px;top:-60px;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";sw=document.createElement("input");sw.type="checkbox";sw.setAttribute("switch","");sw.tabIndex=-1;lab.appendChild(sw);document.body.appendChild(lab)}
function iosTick(){try{mk();if(lab)lab.click()}catch(e){}}
function stop(){timers.forEach(clearTimeout);timers=[]}
// pattern: [pulse, gap, pulse, gap, ...] in milliseconds
function play(p){if(!on)return false;stop();
 if(vib){try{return navigator.vibrate(p)}catch(e){return false}}
 if(ios){var t=0;for(var i=0;i<p.length;i+=2){(function(at){if(at===0)iosTick();else timers.push(setTimeout(iosTick,at))})(t);t+=(p[i]||0)+(p[i+1]||0)}return true}
 return false}
var H=window.ActiHaptics={
 tick:function(){return play([8])},
 light:function(){return play([14])},
 medium:function(){return play([24])},
 heavy:function(){return play([40])},
 success:function(){return play([12,70,24])},
 warning:function(){return play([30,60,30])},
 error:function(){return play([40,50,40,50,40])},
 supported:function(){return vib||ios},
 how:function(){return vib?"vibration":ios?"ios-switch":"none"},
 enabled:function(){return on},
 set:function(v){on=!!v;try{localStorage.setItem(KEY,on?"1":"0")}catch(e){}if(on)setTimeout(H.success,0);return on},
 test:function(){return play([14,120,14,120,24,200,40])}
};
// header button: tap to turn haptics on or off (turning on plays a test buzz)
function btn(){var t=document.getElementById("theme");if(!t||document.getElementById("hap"))return;var b=document.createElement("button");b.className="ib";b.id="hap";b.type="button";
 var ic='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4 8v8M20 8v8M2 10.5v3M22 10.5v3"/></svg>';
 var paint=function(){b.innerHTML=ic+(on?"":'<svg viewBox="0 0 24 24" width="30" height="30" style="position:absolute" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 19L19 5"/></svg>');b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Haptics on. Tap to turn off":"Haptics off. Tap to turn on");b.title=H.supported()?"Haptics":"Haptics are not available on this phone or browser";b.style.position="relative"};
 paint();b.onclick=function(){H.set(!on);paint()};t.parentNode.insertBefore(b,t)}
// quiet, shared feedback on taps across the app
document.addEventListener("click",function(e){var el=e.target;if(!el||!el.closest)return;
 if(el.closest(".seg button,.chp,.tile"))H.tick();
 else if(el.closest("#wznext,#wzback,.ipbar button,.ipgb,.ob-next,.ob-back,#start,.b"))H.light()},true);
// a warning pulse whenever a new danger-sign card appears
(function(){var last=0,t=0;function check(){t=0;var n=document.querySelectorAll(".flag").length;if(n>last&&last>=0)H.warning();last=n}
function start(){if(!document.body||!window.MutationObserver)return;last=document.querySelectorAll(".flag").length;new MutationObserver(function(){if(!t)t=setTimeout(check,60)}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start()})();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",btn);else btn();
})();
