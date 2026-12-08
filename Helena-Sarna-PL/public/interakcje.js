document.querySelectorAll('.burger').forEach(b=>{const n=b.parentNode.querySelector('.hero-nav-links');const toggle=v=>{n.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v))};b.onclick=()=>toggle(!n.classList.contains('open'));n.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})});document.querySelectorAll('form').forEach(f=>{f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Wiadomość nie została wysłana.'};f.querySelector('[type=submit]').disabled=false});document.querySelectorAll('[data-review-select]').forEach(b=>b.onclick=()=>{let k=b.dataset.reviewSelect;document.querySelectorAll('[data-review]').forEach(x=>x.hidden=x.dataset.review!==k);document.querySelectorAll('[data-review-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})

// Mobile bottom call button appears after initial scrolling and remains fixed below.
(() => {
  const bar = document.getElementById('mobile-sticky-call');
  if (!bar) return;
  const mobile = window.matchMedia('(max-width: 620px)');
  const update = () => {
    const contact = document.getElementById('kontakt');
    const contactRect = contact ? contact.getBoundingClientRect() : null;
    const contactVisible = contactRect && contactRect.top < window.innerHeight && contactRect.bottom > 0;
    const visible = mobile.matches && window.scrollY > 16 && !contactVisible;
    bar.classList.toggle('is-visible', visible);
    bar.setAttribute('aria-hidden', String(!visible));
    const action = bar.querySelector('a');
    if (action) action.tabIndex = visible ? 0 : -1;
  };
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update, {passive: true});
  window.addEventListener('pageshow', update);
  update();
})();
