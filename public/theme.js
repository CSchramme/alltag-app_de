// Erscheinungsbild (Hell/Dunkel/Automatisch) und Glas (Getönt/Klar) vor dem ersten Zeichnen setzen –
// sonst blitzt kurz der helle Modus auf. Einstellungen gelten pro Gerät, wie bei Apple.
(function () {
  const root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
  window.applyLook = function () {
    const mode = get('look', 'auto'), dark = mode === 'dark' || (mode === 'auto' && mq.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.glass = get('glass', 'tinted');
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = root.dataset.skin === 'modern' ? (dark ? '#16302a' : '#e7ebe6') : dark ? '#0b0d14' : '#EEF1F8';
  };
  window.applyLook();

  // Website (Startseite für Besucher, Infoseiten): Knopf Hell/Dunkel oben rechts. Gleiche Einstellung wie im Profil der App;
  // passt die Wahl zum Gerät, gilt wieder „Automatisch“.
  document.addEventListener('DOMContentLoaded', () => {
    const cover = document.querySelector('.cover'), place = cover || (root.dataset.skin === 'modern' && document.querySelector('#login'));
    if (!place) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'look-switch';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></g></svg>';
    const name = () => { b.title = root.dataset.theme === 'dark' ? 'Helles Design' : 'Dunkles Design'; b.setAttribute('aria-label', `${b.title} einschalten`); };
    b.addEventListener('click', () => {
      const dark = root.dataset.theme !== 'dark', mode = dark === mq.matches ? 'auto' : dark ? 'dark' : 'light';
      try { localStorage.setItem('look', mode); localStorage.setItem('look-ui', JSON.stringify(mode)); } catch { root.dataset.theme = dark ? 'dark' : 'light'; name(); return; }
      window.applyLook();
    });
    new MutationObserver(name).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    name(); place.prepend(b);
  });
  if (mq.addEventListener) mq.addEventListener('change', window.applyLook);
})();
