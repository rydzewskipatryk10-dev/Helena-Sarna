document.querySelectorAll('.burger').forEach(b=>{const n=b.parentNode.querySelector('.hero-nav-links');const toggle=v=>{n.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v))};b.onclick=()=>toggle(!n.classList.contains('open'));n.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})});document.querySelectorAll('form').forEach(f=>{f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Wiadomość nie została wysłana.'};f.querySelector('[type=submit]').disabled=false});document.querySelectorAll('[data-review-select]').forEach(b=>b.onclick=()=>{let k=b.dataset.reviewSelect;document.querySelectorAll('[data-review]').forEach(x=>x.hidden=x.dataset.review!==k);document.querySelectorAll('[data-review-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})

// Trust bar: count up once when the visible strip enters the viewport.
(() => {
  const bars = document.querySelectorAll('.trust-bar .trust-inner');
  if (!bars.length || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const values = entry.target.querySelectorAll('strong');
      values.forEach((element, index) => {
        const finalLabel = element.textContent.trim();
        const target = Number.parseFloat(finalLabel.replace(',', '.'));
        if (!Number.isFinite(target)) return;
        const decimal = finalLabel.includes(',');
        const suffix = finalLabel.endsWith('+') ? '+' : '';
        const format = (number) => (decimal
          ? number.toFixed(1).replace('.', ',')
          : String(Math.round(number))) + suffix;
        element.setAttribute('aria-label', finalLabel);
        element.textContent = format(0);

        let startedAt;
        const duration = 1350;
        const stagger = index * 100;
        function tick(now) {
          if (startedAt === undefined) startedAt = now;
          const progress = Math.min(1, Math.max(0, (now - startedAt - stagger) / duration));
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = progress === 1 ? finalLabel : format(target * eased);
          if (progress < 1) window.requestAnimationFrame(tick);
        }
        window.requestAnimationFrame(tick);
      });
    });
  }, { threshold: 0.25 });
  bars.forEach((bar) => observer.observe(bar));
})();


// Mobile bottom call button appears after initial scrolling and remains fixed below.
(() => {
  const bar = document.getElementById('mobile-sticky-call');
  if (!bar) return;
  const mobile = window.matchMedia('(max-width: 620px)');
  const update = () => {
    const threshold = Math.min(180, Math.max(100, window.innerHeight * .2));
    const visible = mobile.matches && window.scrollY > threshold;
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
