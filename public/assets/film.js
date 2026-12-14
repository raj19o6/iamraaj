// Scroll reveals for the film cut: anything with .rv rises in once it enters the view.
// Siblings in one group get --d (0, 1, 2...) from data-stagger on their parent, so a list arrives line by line.
for (const group of document.querySelectorAll('[data-stagger]')) [...group.children].forEach((el, i) => el.style.setProperty('--d', i));
const items = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  items.forEach(el => io.observe(el));
} else items.forEach(el => el.classList.add('in'));

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Scene transitions: the first time a scene's top crosses the middle of the screen on the way down, letterbox bars
// slide in with its slate line, hold, and slide out. One at a time; a fast jump through several shows only the first.
const box = document.querySelector('.letterbox');
if (box && !reduced && 'IntersectionObserver' in window) {
  const cap = box.querySelector('.letterbox__cap');
  let busy = false;
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting || busy || e.boundingClientRect.top < 0) continue;
      if (document.documentElement.classList.contains('intro-on')) continue;
      io.unobserve(e.target);
      busy = true;
      cap.textContent = e.target.dataset.scene;
      box.classList.add('on');
      setTimeout(() => box.classList.remove('on'), 1000);
      setTimeout(() => { busy = false; }, 1600);
    }
  }, { rootMargin: '0px 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('[data-scene]').forEach(el => io.observe(el));
}

// Decoding titles: as a title comes into view its letters arrive scrambled and settle left to right.
// Only its text nodes change, so outlined spans keep their style; the real words sit in aria-label meanwhile.
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+';
function decode(el) {
  const nodes = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) nodes.push({ node: walk.currentNode, text: walk.currentNode.nodeValue });
  const total = nodes.reduce((n, t) => n + t.text.length, 0), start = performance.now(), dur = 650 + total * 12;
  el.setAttribute('aria-label', el.textContent.trim());
  el.classList.add('decoding');
  const step = now => {
    const shown = Math.floor(Math.min((now - start) / dur, 1) * total);
    let i = 0;
    for (const t of nodes) {
      let s = '';
      for (const ch of t.text) { s += i < shown || ch === ' ' || ch === '.' ? ch : glyphs[(Math.random() * glyphs.length) | 0]; i++; }
      t.node.nodeValue = s;
    }
    if (shown < total) requestAnimationFrame(step);
    else { el.classList.remove('decoding'); el.removeAttribute('aria-label'); }
  };
  requestAnimationFrame(step);
}
if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); decode(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-decode]').forEach(el => io.observe(el));
}

if (finePointer && !reduced) {
  // Magnetic buttons: they lean a few pixels toward the cursor and spring back when it leaves.
  for (const b of document.querySelectorAll('.btn, .reel__go')) {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 14}px`);
      b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 10}px`);
    });
    b.addEventListener('pointerleave', () => { b.style.removeProperty('--mx'); b.style.removeProperty('--my'); });
  }
  // Card tilt: a demo card turns slightly toward the cursor, like a print held up to the light.
  for (const c of document.querySelectorAll('.reel__card')) {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      const ax = -y, ay = x, ang = Math.hypot(x, y) * 6;
      c.classList.add('tilting');
      c.style.rotate = `${ax.toFixed(3)} ${ay.toFixed(3)} 0 ${ang.toFixed(2)}deg`;
    });
    c.addEventListener('pointerleave', () => { c.classList.remove('tilting'); c.style.rotate = ''; });
  }
}
