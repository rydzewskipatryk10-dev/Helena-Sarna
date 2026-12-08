document.querySelectorAll('.burger').forEach(b=>{const n=b.parentNode.querySelector('.hero-nav-links');const toggle=v=>{n.classList.toggle('open',v);b.setAttribute('aria-expanded',String(v))};b.onclick=()=>toggle(!n.classList.contains('open'));n.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})});document.querySelectorAll('form').forEach(f=>{f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Wiadomość nie została wysłana.'};f.querySelector('[type=submit]').disabled=false});document.querySelectorAll('[data-review-select]').forEach(b=>b.onclick=()=>{let k=b.dataset.reviewSelect;document.querySelectorAll('[data-review]').forEach(x=>x.hidden=x.dataset.review!==k);document.querySelectorAll('[data-review-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})

// Trust figures: show a visible zero, then count upwards when scrolled into view.
(() => {
  const strips = document.querySelectorAll('.trust-bar .trust-inner');
  strips.forEach(strip => {
    const figures = Array.from(strip.querySelectorAll('strong')).map(el => {
      const text = el.textContent.trim();
      return {
        el,
        text,
        target: Number.parseFloat(text.replace(',', '.')),
        decimal: text.includes(','),
        plus: text.endsWith('+')
      };
    }).filter(figure => Number.isFinite(figure.target));
    if (!figures.length) return;

    figures.forEach(figure => figure.el.setAttribute('aria-label', figure.text));
    let active = false;
    let animationId = 0;
    let firstFrame = null;
    let scrollQueued = false;

    const showFinal = () => figures.forEach(f => { f.el.textContent = f.text; });
    const showZero = () => figures.forEach(f => { f.el.textContent = f.decimal ? '0,0' : '0'; });

    function runCountUp() {
      if (active) return;
      active = true;
      firstFrame = null;
      showZero();
      const hold = 450;
      const duration = 2350;
      function frame(now) {
        if (firstFrame === null) firstFrame = now;
        const elapsed = now - firstFrame;
        const t = Math.min(1, Math.max(0, (elapsed - hold) / duration));
        const eased = 1 - Math.pow(1 - t, 2);
        figures.forEach(f => {
          if (t === 1) {
            f.el.textContent = f.text;
            return;
          }
          const n = eased * f.target;
          const number = f.decimal ? n.toFixed(1).replace('.', ',') : String(Math.floor(n));
          f.el.textContent = number + (n >= 1 && f.plus ? '+' : '');
        });
        if (t < 1) animationId = window.requestAnimationFrame(frame);
      }
      animationId = window.requestAnimationFrame(frame);
    }

    function inView() {
      const rect = strip.getBoundingClientRect();
      if (rect.height <= 0 || rect.width <= 0) return false;
      const shown = Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top);
      return shown >= rect.height * 0.65;
    }
    function update() {
      scrollQueued = false;
      if (inView()) {
        runCountUp();
      } else if (active) {
        window.cancelAnimationFrame(animationId);
        active = false;
        showFinal();
      }
    }
    function scheduleUpdate() {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(update);
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    window.requestAnimationFrame(update);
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
