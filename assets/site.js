// Capturas que se agrandan al tocarlas + listas para tildar (se guardan en este navegador)
(function () {
  const z = document.getElementById('zoom');
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-z]');
    if (f && z) { const i = f.querySelector('img'); z.querySelector('img').src = i.src; z.querySelector('img').alt = i.alt; z.classList.add('on'); return; }
    if (e.target.closest('#zoom')) { z.classList.remove('on'); return; }
    const li = e.target.closest('ul.chk li');
    if (li) { li.classList.toggle('ok'); guardar(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && z) z.classList.remove('on'); });
  const KEY = 'larry-lanzamiento-' + (document.body.dataset.paso || 'x');
  function guardar() {
    const s = [...document.querySelectorAll('ul.chk li')].map(li => li.classList.contains('ok') ? 1 : 0);
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '[]');
    document.querySelectorAll('ul.chk li').forEach((li, i) => { if (s[i]) li.classList.add('ok'); });
  } catch (e) {}
})();
