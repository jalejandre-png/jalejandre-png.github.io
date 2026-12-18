(function(){
var d=document,root=d.documentElement,reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');if(reduce)root.classList.add('quieto');
function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
/* barra de lectura */
var bar=d.createElement('div');bar.className='lectura';d.body.appendChild(bar);
addEventListener('scroll',function(){var h=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')'},{passive:true});
/* anillos en hero de casos */
var hero=d.querySelector('.hero');
if(hero&&!hero.querySelector('.ring')){var w=hero.querySelector('.wrap');
 [['260px','#8B3F96','-70px','30px'],['170px','#ABC541','150px','230px']].forEach(function(r){var e=d.createElement('div');e.className='ring';e.style.cssText='width:'+r[0]+';height:'+r[0]+';border-color:'+r[1]+';right:'+r[2]+';top:'+r[3];w.insertBefore(e,w.firstChild)})}
/* parallax de anillos con el mouse */
var rings=$$('.ring');
if(!reduce&&rings.length)addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;rings.forEach(function(r,i){var k=(i+1)*18;r.style.translate=(x*k)+'px '+(y*k)+'px'})});
/* hero: entrada escalonada */
if(hero)$$('.kick,h1,.lead,.cta,.meta',hero).forEach(function(e,i){e.classList.add('entra');e.style.animationDelay=(i*.12)+'s'});
/* revelar al hacer scroll */
var sel='section h2,section h3,.caso p,.card,.pilar,.tray li,.capa,.cifra,.falta,.ficha,.agente,.tel,.video,table,.modelo,.peldanos,.paso,.hitos li,.rueda-bloque,.carriles-scroll,.cierre,.antes,figure,.camino,.etapa,.disciplinas,.formacion div';
var items=$$(sel).filter(function(e){return !e.closest('.hero')});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var e=en.target;
 var sibs=e.parentNode?Array.prototype.indexOf.call(e.parentNode.children,e):0;e.style.transitionDelay=Math.min(sibs%6,5)*.07+'s';
 e.classList.add('visto');io.unobserve(e);if(e.classList.contains('cifra'))cuenta(e);if(e.classList.contains('peldanos'))e.classList.add('crece')})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
items.forEach(function(e){e.classList.add('rev');io.observe(e)});
/* contadores */
function cuenta(c){var b=c.querySelector('b');if(!b||reduce)return;var orig=b.textContent,nums=orig.match(/\d+/g);if(!nums)return;var t0=null,dur=1100;
 function paso(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),ez=1-Math.pow(1-p,3),i=0;
  b.textContent=orig.replace(/\d+/g,function(n){var v=Math.round(+nums[i++]*ez);return v});if(p<1)requestAnimationFrame(paso);else b.textContent=orig}
 requestAnimationFrame(paso)}
/* brillo que sigue al cursor en tarjetas */
$$('.card,.agente,.ficha,.cifra').forEach(function(c){c.classList.add('brilla');
 c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');
  if(c.matches('a.card')&&!reduce){var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateX('+(-y*4)+'deg) rotateY('+(x*5)+'deg) translateY(-4px)'}});
 c.addEventListener('mouseleave',function(){c.style.transform=''})});
/* rueda del ciclo */
var rb=d.querySelector('.rueda-bloque');
if(rb){var paths=$$('.rueda path',rb),txt=$$('.rueda-txt > div',rb),act=0,auto=null;
 function pon(i){act=i;paths.forEach(function(p,j){p.classList.toggle('on',j===i);p.classList.toggle('off',j!==i)});txt.forEach(function(t,j){t.classList.toggle('on',j===i)})}
 function gira(){if(reduce)return;clearInterval(auto);auto=setInterval(function(){pon((act+1)%paths.length)},2600)}
 paths.forEach(function(p,i){p.style.cursor='pointer';p.addEventListener('mouseenter',function(){clearInterval(auto);pon(i)});p.addEventListener('click',function(){clearInterval(auto);pon(i)})});
 txt.forEach(function(t,i){t.addEventListener('mouseenter',function(){clearInterval(auto);pon(i)})});
 rb.addEventListener('mouseleave',gira);pon(0);gira();
 /* punto que recorre el ciclo */
 var svg=rb.querySelector('svg');if(svg&&!reduce){var ns='http://www.w3.org/2000/svg',c=d.createElementNS(ns,'circle');c.setAttribute('r','7');c.setAttribute('fill','#F2F2F2');
  var m=d.createElementNS(ns,'animateMotion');m.setAttribute('dur','10.4s');m.setAttribute('repeatCount','indefinite');m.setAttribute('path','M260,18 A242,242 0 1 1 259.9,18');c.appendChild(m);svg.appendChild(c)}}
/* carriles: filtrar por actor y reproducir la semana */
var car=d.querySelector('.carriles');
if(car){var celdas=$$(':scope > div',car),cols=7,filas=[];celdas.forEach(function(c,i){c.dataset.f=Math.floor(i/cols);c.dataset.c=i%cols});
 var ctr=d.createElement('div');ctr.className='controles';
 ctr.innerHTML='<button data-k="play" class="play">▶ Reproducir la semana</button><span>Ver solo:</span>'+$$('.actor',car).map(function(a){return '<button data-f="'+a.dataset.f+'">'+a.textContent+'</button>'}).join('')+'<button data-f="todos" class="sel">Todos</button>';
 car.parentNode.parentNode.insertBefore(ctr,car.parentNode);
 function limpia(){car.classList.remove('foco');celdas.forEach(function(c){c.classList.remove('activo')})}
 function fila(f){limpia();if(f==='todos')return;car.classList.add('foco');celdas.forEach(function(c){if(c.dataset.f==f||c.dataset.f==0)c.classList.add('activo')})}
 var timer=null;
 function play(){clearInterval(timer);var k=1;limpia();car.classList.add('foco');
  function tic(){celdas.forEach(function(c){c.classList.toggle('activo',c.dataset.c==k||c.dataset.c==0)});var sc=car.parentNode,cab=celdas[k];if(sc.scrollWidth>sc.clientWidth&&cab)sc.scrollTo({left:Math.max(0,cab.offsetLeft-130),behavior:'smooth'});k++;if(k>6){clearInterval(timer);setTimeout(function(){limpia();car.parentNode.scrollTo({left:0,behavior:'smooth'})},2200)}}
  tic();timer=setInterval(tic,1500)}
 ctr.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',ctr).forEach(function(x){x.classList.remove('sel')});
  if(b.dataset.k==='play'){play();return}b.classList.add('sel');clearInterval(timer);fila(b.dataset.f)});
 celdas.forEach(function(c){if(+c.dataset.c===0||+c.dataset.f===0)return;c.addEventListener('mouseenter',function(){celdas.forEach(function(x){x.classList.toggle('col',x.dataset.c===c.dataset.c&&+x.dataset.f===0)})})});
 car.addEventListener('mouseleave',function(){celdas.forEach(function(x){x.classList.remove('col')})});
 var vio=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!reduce){play();vio.disconnect()}},{threshold:.5});vio.observe(car)}
/* agentes: tocar para ver el ejemplo */
$$('.agente[data-ej]').forEach(function(a){var p=d.createElement('div');p.className='ejemplo';p.innerHTML='<b>Ejemplo</b>'+a.dataset.ej;a.appendChild(p);
 var t=d.createElement('button');t.className='verej';t.textContent='Ver un ejemplo';a.insertBefore(t,a.querySelector('.nodecide'));
 t.addEventListener('click',function(){a.classList.toggle('abierto');t.textContent=a.classList.contains('abierto')?'Ocultar el ejemplo':'Ver un ejemplo'})});

/* trayectoria: etapas y disciplinas */
var et=$$('.etapa'),dis=$$('.disciplinas span'),dbox=d.querySelector('.disciplinas');
function marca(es){var any=false;dis.forEach(function(x){var on=es&&x.dataset.e.split(' ').some(function(v){return es.indexOf(v)>-1});x.classList.toggle('on',!!on);any=any||on});if(dbox)dbox.classList.toggle('foco',!!es);et.forEach(function(e){e.classList.toggle('on',!!es&&es.indexOf(e.dataset.e)>-1)})}
et.forEach(function(e){e.addEventListener('mouseenter',function(){marca([e.dataset.e])});e.addEventListener('mouseleave',function(){marca(null)});e.addEventListener('click',function(){marca([e.dataset.e])})});
dis.forEach(function(x){x.addEventListener('mouseenter',function(){marca(x.dataset.e.split(' '));dis.forEach(function(y){y.classList.toggle('on',y===x)})});x.addEventListener('mouseleave',function(){marca(null)})});

})();