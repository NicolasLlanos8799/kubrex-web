(function(){try{
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(pointer:fine)').matches;
var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

/* titulares: palabra por palabra */
$('.display').forEach(function(el){
  var t=el.textContent.trim();
  el.setAttribute('aria-label',t);
  el.innerHTML=t.split(/\s+/).map(function(w,i){return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
  el.classList.add('split');
});
/* elementos que aparecen al scroll */
$('.sec-head>*,.about>*,.partner,.card,.step,.timeline,details,.row,.net>*,.contact>div>*,.facts>div,.hero .badge,.hero .lead,.hero .cta').forEach(function(el){
  el.classList.add('rv');
  var i=Array.prototype.indexOf.call(el.parentNode.children,el);
  el.style.setProperty('--d',(i*90)+'ms');
});
$('.map .pin').forEach(function(p,i){p.style.setProperty('--d',(500+i*170)+'ms')});
$('.timeline i,.timeline div').forEach(function(){});
$('.timeline div').forEach(function(d,i){var b=document.createElement('i');b.style.setProperty('--k',i);d.appendChild(b)});
var sw=document.createElement('div');sw.className='sweep';var map=$('.map')[0];if(map)map.insertBefore(sw,map.firstChild);
var ww=$('.wordwrap')[0];if(ww)ww.style.setProperty('--m','url('+$('.word')[0].src+')');
$('.card').forEach(function(c){var g=document.createElement('i');g.className='glare';c.appendChild(g)});

/* contadores */
var counters=$('.facts b');
counters.forEach(function(b){var m=b.textContent.match(/^(\d+)(.*)$/);b.dataset.to=m[1];b.dataset.rest=m[2];if(!RM)b.textContent=(m[1]==='0'?9:0)+m[2]});
function runCounters(){
  counters.forEach(function(b){
    var to=+b.dataset.to,from=to===0?9:0,t0=performance.now(),d=1500;
    (function f(n){var p=clamp((n-t0)/d,0,1),e=1-Math.pow(1-p,3);b.textContent=Math.round(from+(to-from)*e)+b.dataset.rest;if(p<1)requestAnimationFrame(f)})(t0);
  });
}

/* observador de scroll */
var io;
function startObs(){
  io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    e.target.classList.add('in');
    if(e.target.classList.contains('facts')&&!RM)runCounters();
    io.unobserve(e.target);
  })},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  $('.rv,.split,.facts').forEach(function(el){io.observe(el)});
  setTimeout(function(){$('.rv,.split').forEach(function(el){el.classList.add('in')})},6000);
}

/* loader: una pistola pinta la chapa y revela el logotipo */
var ld=document.getElementById('loader'),num=document.getElementById('ldNum'),lc=document.getElementById('ldCv'),gun=document.getElementById('gun'),skipped=false;
function finish(){
  if(finish.d)return;finish.d=true;
  document.body.classList.add('ready');
  if(ld){ld.classList.add('done');setTimeout(function(){ld.remove();if(gun)gun.remove()},1300)}
  setTimeout(startObs,RM?0:550);
}
function runLoader(){
  var W=innerWidth,H=innerHeight,pd=Math.min(1.5,devicePixelRatio||1),rnd=Math.random,u=Math.min(W,1000);
  var base=document.createElement('canvas'),paint=document.createElement('canvas'),tmp=document.createElement('canvas');
  [lc,base,paint,tmp].forEach(function(c){c.width=Math.round(W*pd);c.height=Math.round(H*pd)});
  var ctx=lc.getContext('2d'),pcx=paint.getContext('2d'),R=Math.max(40,Math.min(W,H)*.14);
  var wimg=new Image();wimg.src=$('.word')[0].src;
  function drawBase(){
    var b=base.getContext('2d');b.setTransform(pd,0,0,pd,0,0);b.clearRect(0,0,W,H);
    var g=b.createLinearGradient(0,0,W,H);g.addColorStop(0,'#92959b');g.addColorStop(.5,'#6a6d73');g.addColorStop(1,'#7c7f85');b.fillStyle=g;b.fillRect(0,0,W,H);
    var A=W*H,i;
    for(i=0;i<A/3000;i++){b.fillStyle='rgba('+(rnd()>.5?'255,255,255':'0,0,0')+','+(rnd()*.07).toFixed(3)+')';b.fillRect(rnd()*W,rnd()*H,rnd()*W*.4+30,1)}
    for(i=0;i<A/110000;i++){var x=rnd()*W,y=rnd()*H,r=rnd()*60+20,rg=b.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(120,70,40,.26)');rg.addColorStop(1,'rgba(150,70,26,0)');b.fillStyle=rg;b.beginPath();b.arc(x,y,r,0,7);b.fill()}
    for(i=0;i<A/1400;i++){b.fillStyle=rnd()>.5?'rgba(0,0,0,.28)':'rgba(255,255,255,.2)';b.fillRect(rnd()*W,rnd()*H,1.4,1.4)}
    b.strokeStyle='rgba(0,0,0,.25)';b.lineWidth=1;
    for(i=0;i<A/60000*3;i++){var sx=rnd()*W,sy=rnd()*H;b.beginPath();b.moveTo(sx,sy);b.lineTo(sx+rnd()*120-40,sy+rnd()*40-20);b.stroke()}
    [[26,26],[W-26,26],[26,H-26],[W-26,H-26]].forEach(function(c){b.fillStyle='rgba(0,0,0,.35)';b.beginPath();b.arc(c[0],c[1]+1,7,0,7);b.fill();b.fillStyle='#a9acb2';b.beginPath();b.arc(c[0],c[1],6,0,7);b.fill();b.fillStyle='rgba(0,0,0,.3)';b.fillRect(c[0]-4,c[1]-.5,8,1)});
    b.save();b.transform(1,0,-.2,1,0,0);b.fillStyle='rgba(0,0,0,.4)';
    b.font='800 '+Math.round(u*.085)+'px "Saira Extra Condensed","Arial Narrow",sans-serif';b.fillText('SIN TRATAR',W*.08,u*.14);
    b.font='700 '+Math.round(u*.036)+'px "Saira Extra Condensed","Arial Narrow",sans-serif';b.fillText('ÓXIDO · DESGASTE · HUMEDAD',W*.1,H*.5+u*.17);b.restore();
  }
  drawBase();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawBase);
  function spray(x,y,k){
    pcx.setTransform(pd,0,0,pd,0,0);
    var g=pcx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgba(11,11,12,'+(.26*k).toFixed(3)+')');g.addColorStop(1,'rgba(11,11,12,0)');
    pcx.fillStyle=g;pcx.beginPath();pcx.arc(x,y,R,0,7);pcx.fill();
    pcx.fillStyle='#0b0b0c';
    for(var i=0,n=Math.min(130,Math.round(20*k*R/40));i<n;i++){var a=rnd()*6.283,r=Math.pow(rnd(),1.3)*R*1.15,s=rnd()*2.2+.6;pcx.globalAlpha=.55+rnd()*.45;pcx.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,s,s)}
    pcx.globalAlpha=1;
  }
  function render(){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,lc.width,lc.height);ctx.drawImage(base,0,0);ctx.drawImage(paint,0,0);
    if(!wimg.naturalWidth)return;
    var t=tmp.getContext('2d');t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,tmp.width,tmp.height);t.drawImage(paint,0,0);
    t.globalCompositeOperation='source-in';var ww=Math.min(W*.82,780)*pd,wh=ww*wimg.naturalHeight/wimg.naturalWidth;t.drawImage(wimg,(lc.width-ww)/2,(lc.height-wh)/2,ww,wh);
    ctx.drawImage(tmp,0,0);
  }
  var n=Math.max(3,Math.round((H-R*.9)/(R*.85))+1),pts=[],xs=R*.4,xe=W-R*.4;
  for(var i=0;i<n;i++){var y=R*.45+i*(H-R*.9)/(n-1);if(i%2===0){pts.push([xs,y],[xe,y])}else{pts.push([xe,y],[xs,y])}}
  var cum=[0];for(i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  var total=cum[cum.length-1];
  function at(d){for(var j=1;j<cum.length;j++)if(d<=cum[j]){var f=(d-cum[j-1])/(cum[j]-cum[j-1]);return[pts[j-1][0]+(pts[j][0]-pts[j-1][0])*f,pts[j-1][1]+(pts[j][1]-pts[j-1][1])*f]}return pts[pts.length-1]}
  var t0=performance.now(),DUR=3000,lx=null,ly=null;
  document.getElementById('ldSkip').addEventListener('click',function(){skipped=true;if(gun)gun.classList.remove('on','spraying');finish()});
  gun.classList.add('on','spraying');
  function frame(now){
    if(skipped)return;
    var f=clamp((now-t0)/DUR,0,1),p=at(f*total),gx=p[0],gy=p[1];
    if(lx==null){spray(gx,gy,2)}else{var dx=gx-lx,dy=gy-ly,dist=Math.hypot(dx,dy),m=Math.max(1,Math.ceil(dist/(R*.4)));for(var q=1;q<=m;q++)spray(lx+dx*q/m,ly+dy*q/m,2*(m>1?.8:1))}
    lx=gx;ly=gy;
    gun.style.transform='translate('+(gx-232)+'px,'+(gy-38)+'px)';
    ld.style.setProperty('--p',(f*100).toFixed(1)+'%');num.textContent=String(Math.round(f*100)).padStart(3,'0');
    render();
    if(f<1){requestAnimationFrame(frame)}else{
      gun.classList.remove('spraying');gun.style.opacity='0';
      var k=0;(function top(){pcx.setTransform(1,0,0,1,0,0);pcx.fillStyle='rgba(11,11,12,.45)';pcx.fillRect(0,0,paint.width,paint.height);render();if(++k<3)setTimeout(top,60);else setTimeout(finish,380)})();
    }
  }
  requestAnimationFrame(frame);
}
if(RM||!ld||!lc||!gun){finish()}else{try{runLoader()}catch(err){console.error(err);finish()}}

/* cursor propio, imanes y tilt */
if(fine&&!RM){
  var cur=document.createElement('div');cur.className='cur';document.body.appendChild(cur);
  var cx=0,cy=0,tx=0,ty=0;
  addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cur.classList.add('on')});
  document.addEventListener('pointerover',function(e){cur.classList.toggle('big',!!e.target.closest('a,button,summary,.card'))});
  (function l(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(l)})();
  $('.btn').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.2)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});
    b.addEventListener('pointerleave',function(){b.style.translate=''});
  });
  $('.card').forEach(function(c){
    c.addEventListener('pointermove',function(e){
      var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      c.style.setProperty('--rx',((.5-py)*6).toFixed(2)+'deg');c.style.setProperty('--ry',((px-.5)*8).toFixed(2)+'deg');
      c.style.setProperty('--gx',(px*100)+'%');c.style.setProperty('--gy',(py*100)+'%');
    });
    c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
  });
}

/* scroll: progreso, parallax, línea del proceso, logotipo del pie, velocidad de las cintas */
var prog=document.getElementById('prog'),steps=$('.steps')[0],stepEls=$('.step'),ghost=document.getElementById('ghost'),cards=$('.card'),tracks=$('.tape .track');
var rate=1,lastY=scrollY;
function onScroll(){
  var H=document.documentElement.scrollHeight-innerHeight;
  prog.style.transform='scaleX('+(H>0?scrollY/H:0)+')';
  if(RM)return;
  cards.forEach(function(c){var r=c.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;c.style.setProperty('--py',clamp((r.top+r.height/2-innerHeight/2)*-.07,-30,30).toFixed(1)+'px')});
  if(steps){var r=steps.getBoundingClientRect(),p=clamp((innerHeight*.72-r.top)/(r.height+40),0,1);
    steps.style.setProperty('--fill',(p*100).toFixed(1)+'%');
    stepEls.forEach(function(s,i){s.classList.toggle('on',p>=i/3+.01)})}
  if(ghost){var g=ghost.getBoundingClientRect(),q=clamp((innerHeight-g.top)/(g.height*1.1),0,1);ghost.style.setProperty('--p',(q*100).toFixed(1)+'%')}
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(!RM)(function loop(){
  var y=scrollY,v=Math.abs(y-lastY);lastY=y;
  rate+=((1+Math.min(v*.4,8))-rate)*.08;
  tracks.forEach(function(t){var a=t.getAnimations()[0];if(a)a.playbackRate=rate});
  requestAnimationFrame(loop);
})();

/* spray de partículas en el hero */
var cv=document.getElementById('spray');
if(cv){
  var ctx=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),P=[],mx=-999,my=-999,vis=true;
  var hero=cv.parentNode;
  var mk=function(x,y,burst){return{x:x,y:y,vx:(Math.random()-.5)*.3,vy:-Math.random()*.4-.05,s:Math.random()*2.4+.7,a:Math.random()*.5+.1,life:burst?1:0,bx:burst?(Math.random()-.5)*9:0,by:burst?(Math.random()-.5)*9:0}};
  var size=function(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(clamp(W/9,40,140));P=[];for(var i=0;i<n;i++)P.push(mk(Math.random()*W,Math.random()*H,false))};
  size();addEventListener('resize',size);
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  hero.addEventListener('pointerleave',function(){mx=my=-999});
  hero.addEventListener('pointerdown',function(e){if(RM)return;var r=hero.getBoundingClientRect();for(var i=0;i<36;i++)P.push(mk(e.clientX-r.left,e.clientY-r.top,true))});
  new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(hero);
  var draw=function(){
    ctx.clearRect(0,0,W,H);
    for(var i=P.length-1;i>=0;i--){
      var p=P[i];
      if(p.life>0){p.x+=p.bx;p.y+=p.by;p.bx*=.93;p.by*=.93;p.life-=.016;if(p.life<=0){P.splice(i,1);continue}}
      else{
        var dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy);
        if(d<140&&d>0){var f=(140-d)/140*2.2;p.x+=dx/d*f;p.y+=dy/d*f}
        p.x+=p.vx;p.y+=p.vy;
        if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
        if(p.x<-4)p.x=W+4;if(p.x>W+4)p.x=-4;
      }
      ctx.fillStyle='rgba(255,255,255,'+(p.life>0?p.a*p.life+.2:p.a)+')';
      ctx.fillRect(p.x,p.y,p.s,p.s);
    }
  };
  if(RM)draw();else(function frame(){if(vis)draw();requestAnimationFrame(frame)})();
}
}catch(err){document.documentElement.classList.remove('js');var l=document.getElementById('loader');if(l)l.remove();console.error(err)}})();


document.querySelectorAll('[data-copy]').forEach(function(b){
  b.addEventListener('click',function(){
    var t=b.dataset.copy;
    var done=function(){b.textContent='Copiado';setTimeout(function(){b.textContent='Copiar'},1500)};
    if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,function(){})}
  });
});


/* menú móvil */
(function(){
  var bg=document.getElementById('burger'),mn=document.getElementById('mnav');
  if(!bg||!mn)return;
  function set(o){bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');mn.hidden=!o}
  bg.addEventListener('click',function(){set(mn.hidden)});
  mn.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  matchMedia('(min-width:821px)').addEventListener('change',function(e){if(e.matches)set(false)});
})();
