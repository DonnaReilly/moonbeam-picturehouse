
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('fm-grid'))xfilter({chips:'[data-f]',items:'.fm',count:'#fm-count',one:'film',many:'films'});
 var lines=document.getElementById('s-lines');
 if(lines){var F={"f1": "Rocket Rascals", "f2": "The Great Bake Off-Road", "f3": "Midnight on Marlow Street", "f4": "Dragon Post", "f5": "Neon Nights", "f6": "Pip the Penguin"},film=document.getElementById('s-film'),time=document.getElementById('s-time');
  var q=new URLSearchParams(location.search);if(q.get('film')&&F[q.get('film')])film.value=q.get('film');if(q.get('t')){[].forEach.call(time.options,function(o){if(o.value===q.get('t'))time.value=o.value})}
  var sel=[];
  function calc(){var t=0,h='';sel.sort();sel.forEach(function(s){var vip='FG'.indexOf(s[0])>-1,p=vip?11:9;t+=p;h+='<li><span>Seat '+s+(vip?' (premium)':'')+'</span><b>€'+p+'</b></li>'});
   if(document.getElementById('s-member').checked&&t){var d=Math.round(t*.2*100)/100;t-=d;h+='<li><span>Member −20%</span><b>−€'+d.toFixed(2)+'</b></li>'}
   lines.innerHTML=h||'<li>No seats selected yet.</li>';document.getElementById('s-total').textContent='€'+t.toFixed(2).replace('.00','');
   document.getElementById('s-film-t').textContent=F[film.value]+' · '+time.value}
  document.querySelectorAll('.seat:not(.taken)').forEach(function(b){b.onclick=function(){var s=b.dataset.s,i=sel.indexOf(s);
   if(i>-1){sel.splice(i,1);b.setAttribute('aria-pressed','false')}else{if(sel.length>=8){xtoast('Up to 8 seats per booking 🎟️');return}sel.push(s);b.setAttribute('aria-pressed','true')}calc()}});
  film.onchange=calc;time.onchange=calc;document.getElementById('s-member').onchange=calc;calc();
  window.mpCheck=function(){if(!sel.length){xtoast('Pick at least one seat first 🎬');return false}return true}}
 var ct=document.getElementById('cx-total');
 if(ct){function cc(){var P={solo:6.5,duo:11,family:19},t=P[document.querySelector('[name=combo]:checked').value];document.querySelectorAll('[name=cx]:checked').forEach(function(x){t+=+x.value});ct.textContent='€'+t.toFixed(2)}
  document.querySelectorAll('[name=combo],[name=cx]').forEach(function(i){i.addEventListener('change',cc)});cc()}
})();