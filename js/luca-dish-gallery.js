(() => {
  const dishes = [
    { thumb: '/assets/luca-dishes/dish-01-thumb.webp', full: '/assets/luca-dishes/dish-01-full.webp', alt: 'Golden fried bites on a plate with garnish' },
    { thumb: '/assets/luca-dishes/dish-02-thumb.webp', full: '/assets/luca-dishes/dish-02-full.webp', alt: 'A table spread of Luca dishes and sides' },
    { thumb: '/assets/luca-dishes/dish-03-thumb.webp', full: '/assets/luca-dishes/dish-03-full.webp', alt: 'Golden ridged pastries served with dipping sauce' },
    { thumb: '/assets/luca-dishes/dish-04-thumb.webp', full: '/assets/luca-dishes/dish-04-full.webp', alt: 'Sliced fruit served with ice cream and garnish' },
    { thumb: '/assets/luca-dishes/dish-05-thumb.webp', full: '/assets/luca-dishes/dish-05-full.webp', alt: 'Colorful chopped salad with vegetables and herbs' },
    { thumb: '/assets/luca-dishes/dish-06-thumb.webp', full: '/assets/luca-dishes/dish-06-full.webp', alt: 'Glossy yellow-orange bites with herb garnish' },
    { thumb: '/assets/luca-dishes/dish-07-thumb.webp', full: '/assets/luca-dishes/dish-07-full.webp', alt: 'A colorful chopped side dish in a bowl' },
    { thumb: '/assets/luca-dishes/dish-08-thumb.webp', full: '/assets/luca-dishes/dish-08-full.webp', alt: 'A yellow-green dip or curry served in a bowl' },
    { thumb: '/assets/luca-dishes/dish-09-thumb.webp', full: '/assets/luca-dishes/dish-09-full.webp', alt: 'Crisp chips served with bowls of dip' },
    { thumb: '/assets/luca-dishes/dish-10-thumb.webp', full: '/assets/luca-dishes/dish-10-full.webp', alt: 'Small topped flatbreads with green dip and lime' },
    { thumb: '/assets/luca-dishes/dish-11-thumb.webp', full: '/assets/luca-dishes/dish-11-full.webp', alt: 'A close view of small topped bites with dip' },
    { thumb: '/assets/luca-dishes/dish-12-thumb.webp', full: '/assets/luca-dishes/dish-12-full.webp', alt: 'Grilled skewers with garnish and sauce' },
    { thumb: '/assets/luca-dishes/dish-13-thumb.webp', full: '/assets/luca-dishes/dish-13-full.webp', alt: 'Golden fried pieces with dipping sauce' },
    { thumb: '/assets/luca-dishes/dish-14-thumb.webp', full: '/assets/luca-dishes/dish-14-full.webp', alt: 'Crispy fried pieces served with dark dipping sauce' },
    { thumb: '/assets/luca-dishes/dish-15-thumb.webp', full: '/assets/luca-dishes/dish-15-full.webp', alt: 'Two plated savoury dishes on a dark table' },
    { thumb: '/assets/luca-dishes/dish-16-thumb.webp', full: '/assets/luca-dishes/dish-16-full.webp', alt: 'A restaurant table spread with plated dishes' }
  ];

  function initDishGallery() {
    const cards = [...document.querySelectorAll('.home-helmets [data-helmet-item]')];
    if (!cards.length) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'luca-dish-dialog';
    dialog.setAttribute('aria-label', 'Luca food photograph viewer');

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'luca-dish-close';
    closeButton.setAttribute('aria-label', 'Close food photograph');
    closeButton.textContent = 'Close';

    const count = document.createElement('p');
    count.className = 'luca-dish-count';
    count.setAttribute('aria-live', 'polite');

    const fullImage = document.createElement('img');
    fullImage.alt = '';
    fullImage.decoding = 'async';

    dialog.append(closeButton, count, fullImage);
    document.body.append(dialog);

    function closeDialog() {
      if (dialog.open) dialog.close();
    }

    function openDish(item, index) {
      fullImage.removeAttribute('src');
      fullImage.alt = item.alt;
      count.textContent = `Food photo ${String(index + 1).padStart(2, '0')} of ${String(dishes.length).padStart(2, '0')}`;
      fullImage.src = item.full;
      if (!dialog.open) dialog.showModal();
    }

    closeButton.addEventListener('click', closeDialog);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', () => fullImage.removeAttribute('src'));

    cards.forEach((card, index) => {
      const item = dishes[index];
      if (!item) {
        card.remove();
        return;
      }

      const thumbnail = document.createElement('img');
      thumbnail.className = 'luca-dish-thumb';
      thumbnail.src = item.thumb;
      thumbnail.alt = item.alt;
      thumbnail.loading = 'lazy';
      thumbnail.decoding = 'async';
      thumbnail.width = 720;
      thumbnail.height = 720;

      card.replaceChildren(thumbnail);
      card.classList.add('luca-dish-ready');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-haspopup', 'dialog');
      card.setAttribute('aria-label', `Open food photo ${index + 1} of ${dishes.length} at full size`);
      card.dataset.fullImage = item.full;

      card.addEventListener('click', () => openDish(item, index));
      card.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openDish(item, index);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDishGallery, { once: true });
  } else {
    initDishGallery();
  }
})();
