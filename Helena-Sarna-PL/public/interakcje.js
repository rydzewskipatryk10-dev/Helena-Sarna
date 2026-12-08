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


// Fit the full Polish homepage headline to one line on the ACTUAL device font.
(() => {
  const title = document.querySelector('#poczatek #hero-title');
  if (!title) return;
  const range = document.createRange();
  range.selectNodeContents(title);
  const fit = () => {
    if (window.innerWidth > 620) {
      title.style.removeProperty('font-size');
      return;
    }
    const available = title.clientWidth - 6;
    if (available <= 0) return;
    let size = Math.min(46, window.innerWidth * .115);
    for (; size > 22; size -= .5) {
      title.style.fontSize = size + 'px';
      if (range.getBoundingClientRect().width <= available) break;
    }
  };
  fit();
  window.addEventListener('resize', fit, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
