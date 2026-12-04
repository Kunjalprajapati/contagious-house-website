(function(){
  var nav=document.getElementById('nav');
  if(nav) addEventListener('scroll',function(){nav.classList.toggle('scrolled',scrollY>8)},{passive:true});

  var btn=document.getElementById('menuBtn'),links=document.getElementById('navLinks');
  if(btn&&links){
    btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu'});
    links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='Menu'}});
  }

  var m=document.getElementById('marquee');
  if(m){var n=m.children.length;m.innerHTML+=m.innerHTML;[].slice.call(m.children,n).forEach(function(s){s.setAttribute('aria-hidden','true')})}

  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});

  /* Contact form: builds a WhatsApp message, nothing is stored or sent from the site */
  var f=document.getElementById('enquiry');
  if(f){
    var msgs={name:'Add your name so we know who to reply to.',business:'Tell us your business or profession.',handle:'Add your Instagram handle so we can look at your profile.'};
    function setErr(el,txt){
      var e=document.getElementById(el.id+'-err');
      el.setAttribute('aria-invalid',txt?'true':'false');
      if(e)e.textContent=txt||'';
    }
    f.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true'&&e.target.value.trim())setErr(e.target,'')});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var first=null;
      ['name','business','handle'].forEach(function(id){
        var el=f.elements[id],ok=el.value.trim().length>0;
        setErr(el,ok?'':msgs[id]);
        if(!ok&&!first)first=el;
      });
      if(first){first.focus();return}
      var h=f.elements.handle.value.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/\/$/,'');
      if(h.charAt(0)!=='@')h='@'+h;
      var lines=[
        'Hi Contagious House, I\'d like a free profile review.',
        '',
        'Name: '+f.elements.name.value.trim(),
        'Business: '+f.elements.business.value.trim(),
        'Instagram: '+h,
        'Looking for: '+f.elements.need.value
      ];
      var extra=f.elements.note.value.trim();
      if(extra)lines.push('','Note: '+extra);
      var url='https://wa.me/918154819926?text='+encodeURIComponent(lines.join('\n'));
      var done=document.getElementById('formDone');
      if(done){done.hidden=false;var a=done.querySelector('a');if(a)a.href=url}
      window.location.href=url;
    });
  }
})();
