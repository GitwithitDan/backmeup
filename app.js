(function(){
var KEY='backmeup-v1',boxes=[].slice.call(document.querySelectorAll('input[type=checkbox]')),state={};
try{state=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function draw(){var d=boxes.filter(function(b){return b.checked}).length;
document.getElementById('bar').value=d;document.getElementById('count').textContent=d+' of '+boxes.length}
boxes.forEach(function(b){b.checked=!!state[b.dataset.id];b.addEventListener('change',function(){state[b.dataset.id]=b.checked;save();draw()})});
document.getElementById('reset').addEventListener('click',function(){boxes.forEach(function(b){b.checked=false});state={};save();draw()});
document.querySelectorAll('.prompt').forEach(function(p){var btn=p.querySelector('button.copy'),pre=p.querySelector('pre');
btn.addEventListener('click',function(){
function done(ok){btn.textContent=ok?'Copied':'Press Ctrl+C';setTimeout(function(){btn.textContent='Copy'},1800)}
function fallback(){var r=document.createRange();r.selectNodeContents(pre);var s=getSelection();s.removeAllRanges();s.addRange(r);var ok=false;try{ok=document.execCommand('copy')}catch(e){}done(ok)}
if(navigator.clipboard){navigator.clipboard.writeText(pre.textContent).then(function(){done(true)},fallback)}else fallback();
})});
draw();
})();
(function(){
var c=document.getElementById('rain');
if(!c||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
var x=c.getContext('2d'),size=16,drops=[],chars='アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789';
function fit(){c.width=innerWidth;c.height=innerHeight;var n=Math.ceil(c.width/size);while(drops.length<n)drops.push(Math.random()*c.height/size|0);drops.length=n}
addEventListener('resize',fit);fit();
setInterval(function(){
x.fillStyle='rgba(5,13,24,0.08)';x.fillRect(0,0,c.width,c.height);
x.fillStyle='#0088ff';x.font=size+"px 'Share Tech Mono', monospace";
drops.forEach(function(y,i){x.fillText(chars[Math.random()*chars.length|0],i*size,y*size);drops[i]=(y*size>c.height&&Math.random()>0.975)?0:y+1});
},60);
})();
