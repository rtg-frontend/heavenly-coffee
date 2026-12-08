// Current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Split the name into letters for the entrance animation
const heroName = document.querySelector('.name');
let n = 0;
heroName.setAttribute('aria-label', 'Ramazan Toktav');
heroName.querySelectorAll('.line').forEach(line => {
  const text = line.textContent;
  line.textContent = '';
  line.setAttribute('aria-hidden', 'true');
  for (const c of text) {
    const s = document.createElement('span');
    s.className = 'ch';
    s.textContent = c;
    s.style.setProperty('--i', n++);
    line.appendChild(s);
  }
});

// Letters get bolder near the cursor (desktop only, respects reduced motion)
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const chars = [...document.querySelectorAll('.ch')];
  const hero = document.querySelector('.hero');
  let raf;
  hero.addEventListener('pointermove', e => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const w = chars.map(c => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        return Math.round(560 + 240 * Math.max(0, 1 - d / 340));
      });
      chars.forEach((c, i) => c.style.fontVariationSettings = `"wght" ${w[i]}`);
    });
  });
  hero.addEventListener('pointerleave', () => chars.forEach(c => c.style.fontVariationSettings = ''));
}
