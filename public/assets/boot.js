// Runs in <head> before the first paint (a file, not inline, so the Content-Security-Policy can stay strict).
// js: reveals may hide things, because film.js is coming to show them. played: the title card's name rises.
// The opening titles (film.css, .intro): once a visit, not under reduced motion, and not in headless checks unless
// the URL has ?intro. At 13.7s the curtain parts ('intro-open', and the name rises behind it); at 14.6s it is gone.
// Any key, click, tap or wheel skips it. If anything fails, 'played' still lands by 17s.
const root = document.documentElement;
root.classList.add('js');
{
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const forced = /[?&]intro\b/.test(location.search);
  let seen = false; try { seen = sessionStorage.getItem('intro') === '1'; } catch {}
  const play = () => root.classList.add('played');
  if (forced || (!seen && !reduced && !/HeadlessChrome/.test(navigator.userAgent))) {
    root.classList.add('intro-on');
    let done = false;
    const open = () => { if (!root.classList.contains('intro-opening')) { root.classList.add('intro-opening'); play(); dispatchEvent(new Event('intro-open')); } };
    const end = () => { if (done) return; done = true; open(); root.classList.remove('intro-on', 'intro-skip'); try { sessionStorage.setItem('intro', '1'); } catch {} };
    const tOpen = setTimeout(open, 13700), tEnd = setTimeout(end, 14600);
    const skip = () => { if (done) return; clearTimeout(tOpen); clearTimeout(tEnd); root.classList.add('intro-skip'); open(); setTimeout(end, 420); };
    for (const ev of ['keydown', 'pointerdown', 'wheel', 'touchmove']) addEventListener(ev, skip, { once: true, passive: true });
    setTimeout(end, 17000);
  } else {
    requestAnimationFrame(() => requestAnimationFrame(play));
  }
}
