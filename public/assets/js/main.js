(function () {
  /* ---------- Language switcher ---------- */
  document.querySelectorAll('.lang-switcher').forEach(function (root) {
    var toggle = root.querySelector('button[aria-haspopup]');
    if (!toggle) return;
    function close(focus) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      toggle.setAttribute('aria-expanded', 'false');
      if (focus) toggle.focus();
    }
    toggle.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) close(false); });
  });

  /* ---------- Framework diagram ----------
     The wheels are drawn at build time (Wheel.astro) with "Understand" shown.
     Roll over (or tap) a phase to explore its activities; the last one stays. */
  var SEG_COLORS=['#70C9CC','#E59D33','#31ADE3'];
  var fwWrap=document.querySelector('.fw-wrap');
  if (!fwWrap) return;
  var activeSeg=0;

  function applySeg(idx){
    activeSeg=idx;
    document.querySelectorAll('#six-wheel .wheel-seg').forEach(function(p,i){
      p.style.opacity=(i===idx)?'1':'0.5';
      p.style.filter=(i===idx)?'drop-shadow(0 0 12px '+SEG_COLORS[i]+'AA)':'';
    });
    document.querySelectorAll('.fw-chip[data-seg]').forEach(function(c){
      c.classList.toggle('fw-active',+c.dataset.seg===idx);
    });
    document.querySelectorAll('#fw-connectors g[data-seg]').forEach(function(g){
      g.classList.toggle('fw-active',+g.dataset.seg===idx);
    });
  }
  document.querySelectorAll('#six-wheel .wheel-seg').forEach(function(p){
    p.addEventListener('mouseenter',function(){applySeg(+this.dataset.seg);});
    p.addEventListener('click',function(){applySeg(+this.dataset.seg);});
  });

  // ── Connector lines: cards → wheel ──
  var overlay=document.getElementById('fw-connectors');
  function drawConnectors(){
    if(!overlay)return;
    if(window.innerWidth<=960){overlay.innerHTML='';return;}
    var wr=fwWrap.getBoundingClientRect();
    overlay.setAttribute('viewBox','0 0 '+wr.width.toFixed(0)+' '+wr.height.toFixed(0));
    var ws=document.getElementById('six-wheel').getBoundingClientRect();
    var scale=ws.width/500;
    var cx=ws.left-wr.left+250*scale, cy=ws.top-wr.top+252*scale;
    var R=(192+11)*scale; // just outside the wheel ring
    var h='';
    function grp(seg,inner){return'<g data-seg="'+seg+'" stroke="'+SEG_COLORS[seg]+'" fill="'+SEG_COLORS[seg]+'" stroke-width="2" opacity="0.85">'+inner+'</g>';}
    function cardsFor(seg){return[].slice.call(document.querySelectorAll('.fw-chip[data-seg="'+seg+'"]'));}

    // Understand (top): down from each card, merge, drop to wheel top
    var top=cardsFor(0).map(function(c){var r=c.getBoundingClientRect();return{x:r.left-wr.left+r.width/2,y:r.bottom-wr.top};});
    if(top.length===2){
      var wTop=cy-R, brY=top[0].y+(wTop-top[0].y)*0.5, inner='';
      top.forEach(function(p){inner+='<circle cx="'+p.x+'" cy="'+p.y+'" r="3.5" stroke="none"/><path fill="none" d="M'+p.x+','+p.y+' V'+brY+' H'+cx+'"/>';});
      inner+='<path fill="none" d="M'+cx+','+brY+' V'+wTop+'"/>';
      h+=grp(0,inner);
    }
    // Sides: horizontal from each card to a bracket, then into the wheel
    function side(seg,left){
      var cards=cardsFor(seg).map(function(c){var r=c.getBoundingClientRect();return{x:(left?r.right:r.left)-wr.left,y:r.top-wr.top+r.height/2};});
      if(cards.length!==2)return;
      var edgeX=left?cx-R:cx+R;
      var brX=cards[0].x+(edgeX-cards[0].x)*0.5;
      var midY=(cards[0].y+cards[1].y)/2;
      var dy=midY-cy, ex=Math.sqrt(Math.max(R*R-dy*dy,0));
      var wx=left?cx-ex:cx+ex;
      var inner='';
      cards.forEach(function(p){inner+='<circle cx="'+p.x+'" cy="'+p.y+'" r="3.5" stroke="none"/><path fill="none" d="M'+p.x+','+p.y+' H'+brX+'"/>';});
      inner+='<path fill="none" d="M'+brX+','+cards[0].y+' V'+cards[1].y+'"/>';
      inner+='<path fill="none" d="M'+brX+','+midY+' H'+wx+'"/>';
      h+=grp(seg,inner);
    }
    side(2,true);   // Check on the left
    side(1,false);  // Translate on the right
    overlay.innerHTML=h;
    applySeg(activeSeg); // re-mark active connector after redraw
  }
  window.addEventListener('resize',drawConnectors);
  // Once layout has settled, and again when web fonts change the card sizes.
  window.addEventListener('load',function(){setTimeout(drawConnectors,700);});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawConnectors);
})();
