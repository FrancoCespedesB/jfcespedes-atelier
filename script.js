(() => {
  const c = window.SITE_CONTENT;
  const get = (path) => path.split('.').reduce((o,k)=>o?.[k], c);
  document.querySelectorAll('[data-bind]').forEach(el => { const v=get(el.dataset.bind); if(v!==undefined) el.textContent=v; });
  document.getElementById('steps').innerHTML = c.steps.map(s=>`<article class="step reveal"><span class="step-number">${s.number}</span><h3>${s.title}</h3><p>${s.text}</p></article>`).join('');
  document.getElementById('trajectory-paragraphs').innerHTML = c.trajectory.paragraphs.map(p=>`<p>${p}</p>`).join('');
  document.getElementById('work-tags').innerHTML = c.works.titles.map(t=>`<span>${t}</span>`).join('');
  document.getElementById('benefits').innerHTML = c.membership.benefits.map(b=>`<li>${b}</li>`).join('');
  const wa=`https://wa.me/${c.contact.phoneLink}?text=${encodeURIComponent(c.contact.whatsappMessage)}`;
  document.querySelectorAll('.whatsapp-link').forEach(a=>a.href=wa);
  document.getElementById('year').textContent=new Date().getFullYear();
  const menu=document.querySelector('.menu-button'),nav=document.querySelector('.site-nav');
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();
