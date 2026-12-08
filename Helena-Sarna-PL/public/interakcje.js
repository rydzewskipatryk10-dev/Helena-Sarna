document.querySelectorAll('.burger').forEach(b=>{const n=b.parentNode.querySelector('.hero-nav-links');const toggle=v=>{n.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v))};b.onclick=()=>toggle(!n.classList.contains('open'));n.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})});document.querySelectorAll('form').forEach(f=>{f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Wiadomość nie została wysłana.'};f.querySelector('[type=submit]').disabled=false});document.querySelectorAll('[data-review-select]').forEach(b=>b.onclick=()=>{let k=b.dataset.reviewSelect;document.querySelectorAll('[data-review]').forEach(x=>x.hidden=x.dataset.review!==k);document.querySelectorAll('[data-review-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})

// Trust bar: animate each statistic from zero when its strip becomes visible.
(() => {
  const bars = document.querySelectorAll('.trust-bar .trust-inner');
  if (!bars.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsObserver = 'IntersectionObserver' in window;
  const animate = (bar) => {
    if (bar.dataset.counted === 'true') return;
    bar.dataset.counted = 'true';
    bar.querySelectorAll('strong[data-count-target]').forEach((element, index) => {
      const target = Number(element.dataset.countTarget);
      const decimal = element.dataset.countDecimal === 'true';
      const suffix = element.dataset.countSuffix || '';
      const finalLabel = element.getAttribute('aria-label') || element.textContent.trim();
      const format = (value, complete = false) => {
        const number = decimal ? value.toFixed(1).replace('.', ',') : String(Math.round(value));
        return number + (value > 0 || complete ? suffix : '');
      };

      if (!Number.isFinite(target) || reducedMotion) {
        element.textContent = finalLabel;
        return;
      }
      const duration = 1750;
      const delay = index * 130;
      let startedAt;
      function tick(now) {
        if (startedAt === undefined) startedAt = now;
        const p = Math.min(1, Math.max(0, (now - startedAt - delay) / duration));
        const eased = 1 - Math.pow(1 - p, 3);
        element.textContent = p === 1 ? finalLabel : format(target * eased);
        if (p < 1) window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    });
  };

  bars.forEach((bar) => {
    bar.querySelectorAll('strong').forEach((element) => {
      const finalLabel = element.textContent.trim();
      const target = Number.parseFloat(finalLabel.replace(',', '.'));
      if (!Number.isFinite(target)) return;
      element.setAttribute('aria-label', finalLabel);
      element.dataset.countTarget = String(target);
      element.dataset.countDecimal = String(finalLabel.includes(','));
      element.dataset.countSuffix = finalLabel.endsWith('+') ? '+' : '';
      if (!reducedMotion && supportsObserver) element.textContent = finalLabel.includes(',') ? '0,0' : '0';
    });
  });

  if (reducedMotion || !supportsObserver) {
    bars.forEach(animate);
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      animate(entry.target);
    });
  }, { threshold: 0.55 });
  bars.forEach(bar => observer.observe(bar));
})();


// Mobile bottom call button appears after initial scrolling and remains fixed below.
(() => {
  const bar = document.getElementById('mobile-sticky-call');
  if (!bar) return;
  const mobile = window.matchMedia('(max-width: 620px)');
  const update = () => {
    const visible = mobile.matches && window.scrollY > 16;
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
