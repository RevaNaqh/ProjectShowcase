const lightbox = document.querySelector('.lightbox');
if (lightbox && typeof lightbox.showModal === 'function') {
  const links = [...document.querySelectorAll('[data-evidence]')];
  const picture = lightbox.querySelector('img');
  const caption = lightbox.querySelector('.viewer-caption');
  const position = lightbox.querySelector('.viewer-position');
  const previous = lightbox.querySelector('[data-step="-1"]');
  const next = lightbox.querySelector('[data-step="1"]');
  const original = lightbox.querySelector('.viewer-original');
  let active = 0;
  let opener;

  function show(index) {
    if (index < 0 || index >= links.length) return;
    active = index;
    const link = links[active];
    const alt = link.querySelector('img').alt;
    picture.src = original.href = link.href;
    picture.alt = caption.textContent = alt;
    position.textContent = `${active + 1} ${document.documentElement.lang === 'id' ? 'dari' : 'of'} ${links.length}`;
    previous.disabled = active === 0;
    next.disabled = active === links.length - 1;
  }

  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(index);
    lightbox.showModal();
  }));
  previous.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(active - 1);
    if (event.key === 'ArrowRight') show(active + 1);
  });
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => opener?.focus());
}
