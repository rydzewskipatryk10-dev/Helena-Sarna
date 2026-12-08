document.querySelectorAll('.burger').forEach(b=>{const n=b.parentNode.querySelector('.hero-nav-links');const toggle=v=>{n.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v))};b.onclick=()=>toggle(!n.classList.contains('open'));n.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})});document.querySelectorAll('form').forEach(f=>{f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Wiadomość nie została wysłana.'};f.querySelector('[type=submit]').disabled=false});document.querySelectorAll('[data-review-select]').forEach(b=>b.onclick=()=>{let k=b.dataset.reviewSelect;document.querySelectorAll('[data-review]').forEach(x=>x.hidden=x.dataset.review!==k);document.querySelectorAll('[data-review-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})

// Trust-bar numbers: count up from 0 every time the visible strip enters the viewport.
(() => {
  const bars = Array.from(document.querySelectorAll('.trust-bar .trust-inner'));
  if (!bars.length) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  bars.forEach(bar => {
    const items = Array.from(bar.querySelectorAll('strong')).map(el => {
      const label = el.textContent.trim();
      const target = parseFloat(label.replace(',', '.'));
      const decimal = label.includes(',');
      const suffix = label.endsWith('+') ? '+' : '';
      el.setAttribute('aria-label', label);
      return { el, label, target, decimal, suffix };
    }).filter(item => Number.isFinite(item.target));

    let animationFrame = 0;
    let startTimer = 0;
    let playing = false;
    let hasPlayed = false;

    function renderZero() {
      items.forEach(item => { item.el.textContent = item.decimal ? '0,0' : '0'; });
    }
    function renderFinal() {
      items.forEach(item => { item.el.textContent = item.label; });
    }
    function begin() {
      if (playing || hasPlayed) return;
      if (reduceMotion) { renderFinal(); hasPlayed = true; return; }
      playing = true;
      hasPlayed = true;
      renderZero();
      // Let the zero frame paint before the count begins, so it is visible.
      startTimer = window.setTimeout(() => {
        let startTime = null;
        const duration = 2300;
        function frame(now) {
          if (startTime === null) startTime = now;
          const p = Math.min(1, (now - startTime) / duration);
          const progress = 1 - Math.pow(1 - p, 2);
          items.forEach(item => {
            const current = progress * item.target;
            if (p === 1) {
              item.el.textContent = item.label;
            } else {
              const num = item.decimal ? current.toFixed(1).replace('.', ',') : String(Math.floor(current));
              item.el.textContent = num + (current >= 1 ? item.suffix : '');
            }
          });
          if (p < 1) animationFrame = window.requestAnimationFrame(frame);
          else playing = false;
        }
        animationFrame = window.requestAnimationFrame(frame);
      }, 350);
    }

    // A visible bar should trigger even if the page is refreshed while scrolled.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.20) begin();
        });
      }, { threshold: [0, 0.20, 0.5] });
      observer.observe(bar);
    } else {
      const check = () => {
        if (hasPlayed) return;
        const rect = bar.getBoundingClientRect();
        const visible = Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top);
        if (visible >= Math.min(rect.height * 0.20, 20)) begin();
      };
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check);
      window.addEventListener('pageshow', check);
      check();
    }
  });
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
