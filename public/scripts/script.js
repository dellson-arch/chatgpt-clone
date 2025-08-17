(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const prefersDark = mq ? mq.matches : false;
    const saved = localStorage.getItem('theme'); // 'light'|'dark'

    const apply = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      toggle.setAttribute('aria-pressed', theme === 'dark');
    };

    const initial = saved || (prefersDark ? 'dark' : 'light');
    apply(initial);

    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      apply(next);
    });

    if (mq) {
      const handler = (e) => {
        if (!localStorage.getItem('theme')) {
          apply(e.matches ? 'dark' : 'light');
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', handler);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(handler);
      }
    }
  });
})();