
(function(){
'use strict';
var gal = document.getElementById('inkyGrove');
if(gal){
var slides = [].slice.call(gal.querySelectorAll('.lemon-niche img'));
var thumbs = [].slice.call(gal.querySelectorAll('.lively-depot button'));
var count = document.getElementById('frostyStrand');
var cur = 0;
function show(i){
cur = (i + slides.length) % slides.length;
slides.forEach(function(im,n){ im.hidden = n !== cur; });
thumbs.forEach(function(bt,n){ bt.setAttribute('aria-current', n === cur ? 'true' : 'false'); });
if(count) count.textContent = (cur+1) + ' / ' + slides.length;
}
thumbs.forEach(function(bt){ bt.addEventListener('click', function(){ show(+bt.dataset.i); }); });
document.getElementById('nimblePetal').addEventListener('click', function(){ show(cur-1); });
document.getElementById('shinyAcorn').addEventListener('click', function(){ show(cur+1); });
gal.addEventListener('keydown', function(e){
if(e.key === 'ArrowLeft'){ show(cur-1); }
if(e.key === 'ArrowRight'){ show(cur+1); }
});
var x0 = null;
gal.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
gal.addEventListener('touchend', function(e){
if(x0 === null) return;
var dx = e.changedTouches[0].clientX - x0;
if(Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
x0 = null;
}, {passive:true});
show(0);
}
function selector(rootId, triggerSel, onChange){
var g = document.getElementById(rootId);
if(!g) return;
var triggers = [].slice.call(g.querySelectorAll(triggerSel));
var panels = triggers.map(function(b){ return document.getElementById(b.getAttribute('aria-controls')); });
function show(i){
triggers.forEach(function(b,n){ b.setAttribute('aria-expanded', n===i ? 'true' : 'false'); });
panels.forEach(function(p,n){ if(p) p.hidden = n !== i; });
if(onChange) onChange(triggers[i]);
}
triggers.forEach(function(b){ b.addEventListener('click', function(){ show(+b.dataset.i); }); });
g.addEventListener('keydown', function(e){
var i = triggers.indexOf(document.activeElement);
if(i < 0) return;
var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1
: e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
if(!d) return;
e.preventDefault();
var n = (i + d + triggers.length) % triggers.length;
triggers[n].focus(); show(n);
});
show(0);
}
var wireBox = document.querySelector('.dewy-juniper .coral-orbit');
var center = document.querySelector('.mellow-badge .rustic-knot');
var active = null;
function drawWire(btn){
if(!wireBox || !center || !btn) return;
active = btn;
var base = wireBox.getBoundingClientRect();
var c = btn.getBoundingClientRect();
var g = center.getBoundingClientRect();
var gap = g.width * 0.17;
var x1, y1, x2, y2, elbow;
if(c.top > g.bottom){
x1 = c.left + c.width / 2 - base.left;
y1 = c.top - base.top;
x2 = g.left + g.width / 2 - base.left;
y2 = g.bottom - g.height * 0.17 - base.top;
elbow = y1 - 20;
wireBox.querySelector('polyline').setAttribute('points', x1+','+y1+' '+x1+','+elbow+' '+x2+','+y2);
} else {
var mid = base.left + base.width / 2;
var left = c.left + c.width / 2 < mid;
x1 = (left ? c.right : c.left) - base.left;
y1 = c.top + c.height / 2 - base.top;
x2 = (left ? g.left + gap : g.right - gap) - base.left;
y2 = g.top + g.height / 2 - base.top;
elbow = x1 + (left ? 26 : -26);
wireBox.querySelector('polyline').setAttribute('points', x1+','+y1+' '+elbow+','+y1+' '+x2+','+y2);
}
var pt = wireBox.querySelector('circle');
pt.setAttribute('cx', x1); pt.setAttribute('cy', y1);
}
selector('urbanPlume', '.proud-moss button', drawWire);
addEventListener('resize', function(){ drawWire(active); });
addEventListener('load', function(){ drawWire(active); });
var targets = document.querySelectorAll('.rapid-arch');
if(targets.length && 'IntersectionObserver' in window){
var io = new IntersectionObserver(function(ents){
ents.forEach(function(e,i){
if(e.isIntersecting){
e.target.style.transitionDelay = (Math.min(i,5)*45) + 'ms';
e.target.classList.add('tender-alder');
io.unobserve(e.target);
}
});
}, {rootMargin:'0px 0px -12% 0px', threshold:.15});
targets.forEach(function(el){ io.observe(el); });
} else {
targets.forEach(function(el){ el.classList.add('tender-alder'); });
}
})();


(function(){function pad(n){return String(n).padStart(2,'0')}
var K='nb_deadline',end=0;function mid(){var x=new Date();x.setHours(24,0,0,0);return x.getTime()}
try{end=Number(sessionStorage.getItem(K))}catch(e){}
if(!end||end<=Date.now()||end-Date.now()>864e5){end=mid();try{sessionStorage.setItem(K,end)}catch(e){}}
function set(c,v){[].forEach.call(document.querySelectorAll(c),function(e){e.textContent=v})}
function tick(){var d=Math.max(0,end-Date.now()),t=Math.floor(d/1000);
set('.nb-h',pad(Math.floor(t/3600))+' HRS');set('.nb-m',pad(Math.floor(t%3600/60))+' MIN');set('.nb-s',pad(t%60)+' SEC');
if(d===0){end=mid();try{sessionStorage.setItem(K,end)}catch(e){}}}
tick();setInterval(tick,1000)})();
