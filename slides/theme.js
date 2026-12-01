/* shared: title words, sparkles, count-up, replay on show */
(function(){
  var K = window.KK = {};
  var SPARK='<svg viewBox="0 0 52 52"><path d="M26 3 C28 18 34 24 49 26 C34 28 28 34 26 49 C24 34 18 28 3 26 C18 24 24 18 26 3Z"/></svg>';
  K.ease=function(t){return 1-Math.pow(1-t,4);};
  K.$=function(s,r){return (r||document).querySelector(s);};
  K.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};

  K.splitTitle=function(){
    var t=K.$('.title'); if(!t)return;
    var words=t.textContent.trim().split(/\s+/); t.textContent='';
    words.forEach(function(w,i){var s=document.createElement('span');s.className='wd';s.textContent=w;s.style.animationDelay=(0.15+i*0.07)+'s';
      t.appendChild(s); if(i<words.length-1)t.appendChild(document.createTextNode(' '));});
  };
  K.sparks=function(){K.$$('.spark').forEach(function(s){s.innerHTML=SPARK;});};

  /* <span class="cnt" data-to="216" data-delay="900" data-fmt="comma"> */
  K.count=function(){
    K.$$('.cnt').forEach(function(n){
      var to=+n.getAttribute('data-to'), delay=+(n.getAttribute('data-delay')||800), dur=+(n.getAttribute('data-dur')||1500),
          fmt=n.getAttribute('data-fmt'), start=null;
      function show(v){n.textContent=fmt==='comma'?v.toLocaleString('en-US'):v;}
      show(0);
      function step(ts){if(start===null)start=ts;var t=Math.min(1,Math.max(0,(ts-start-delay)/dur));show(Math.round(to*K.ease(t)));if(t<1)requestAnimationFrame(step);}
      requestAnimationFrame(step);
    });
  };

  var hooks=[], last=0;
  K.onPlay=function(fn){hooks.push(fn);};
  K.play=function(){
    var now=Date.now(); if(now-last<400)return; last=now;
    var st=K.$('.stage'); st.classList.remove('play'); void st.offsetWidth; st.classList.add('play');
    K.count(); hooks.forEach(function(f){f();});
  };
  K.start=function(){
    K.splitTitle(); K.sparks();
    window.addEventListener('pptshow',K.play);
    document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')K.play();});
    K.play();
  };
})();
