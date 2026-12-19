(() => {
  'use strict';

  const media = '/assets/luca-media/';
  const storyPhotos = [
    ['lounge-atmosphere.webp', 'Luca’s warmly lit lounge at night'],
    ['bar-interior.webp', 'The bar glowing under Luca’s red evening lights'],
    ['cocktail-pour.webp', 'A Luca bartender pouring a cocktail'],
    ['signature-cocktails.webp', 'Two colourful cocktails at Luca'],
    ['chef-at-work.webp', 'Luca’s chef working in the kitchen'],
    ['grill-story.webp', 'Food cooking over the grill at Luca'],
    ['dj-after-dark.webp', 'The DJ bringing the room to life at Luca'],
    ['gathering-wide.webp', 'Friends gathered around a table at Luca'],
    ['celebration-toast.webp', 'Guests raising a toast at Luca']
  ];

  const setImage = (img, file, alt, priority = false) => {
    if (!img) return;
    img.src = media + file;
    img.removeAttribute('srcset');
    img.alt = alt;
    img.loading = priority ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (priority) img.fetchPriority = 'high';
  };

  const makePicture = () => {
    const picture = document.createElement('picture');
    picture.className = 'luca-hero-portrait';
    const mobile = document.createElement('source');
    mobile.media = '(max-width: 640px)';
    mobile.srcset = media + 'hero-portrait-mobile.webp';
    const img = document.createElement('img');
    setImage(img, 'hero-portrait.webp', 'A guest enjoying an evening at Luca', true);
    picture.append(mobile, img);
    return picture;
  };

  function repairHero() {
    const hero = document.querySelector('.home-hero .c.home-hero');
    if (!hero || hero.querySelector('.luca-hero-portrait')) return;
    hero.classList.add('luca-hero-stage');
    hero.prepend(makePicture());
    const copy = document.createElement('div');
    copy.className = 'luca-hero-copy';
    copy.innerHTML = '<p class="luca-hero-kicker">AFRO-LATIN · ACCRA</p><h1>A night made to unfold slowly.</h1><p>Good food, thoughtful drinks and music after dark.</p><a href="https://www.instagram.com/luca.accra/" target="_blank" rel="noopener noreferrer">Ask Luca about an evening <span aria-hidden="true">↗</span></a>';
    hero.append(copy);
    hero.querySelectorAll('.gl-canvas, [data-gl="head"], [data-rive-file="reef"], .home-hero-next-race-w, .home-hero-touch-controls-w').forEach(el => el.classList.add('luca-no-racing'));
    hero.querySelectorAll('img').forEach(img => {
      if (/lando|norris|ln4/i.test((img.src || '') + ' ' + img.alt)) img.classList.add('luca-no-racing');
    });
  }

  function repairBrand() {
    const brandTitle = 'Luca — Afro-Latin Speakeasy · Accra';
    document.title = brandTitle;
    const enforceTitle = () => { if (document.title !== brandTitle) document.title = brandTitle; };
    enforceTitle();
    setTimeout(enforceTitle, 250);
    setTimeout(enforceTitle, 1200);
    const titleNode = document.querySelector('title');
    if (titleNode) titleNode.textContent = brandTitle;
    new MutationObserver(enforceTitle).observe(document.head, { childList: true, subtree: true, characterData: true });
    document.querySelectorAll('a[href="#reserve"], a[title*="Reserve" i]').forEach(a => {
      a.href = 'https://www.instagram.com/luca.accra/';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', 'Ask Luca about a table on Instagram');
      a.querySelectorAll('.btn-text, [split-text]').forEach(el => { el.textContent = 'ASK ABOUT A TABLE'; });
      if (!a.querySelector('.btn-text, [split-text]')) a.textContent = 'ASK ABOUT A TABLE';
    });
    document.querySelectorAll('meta[property="og:image"], meta[property="twitter:image"]').forEach(meta => meta.content = new URL(media + 'lounge-atmosphere.webp', location.href).href);
    const brand = document.querySelector('[data-nav-group="brand"]');
    if (brand) {
      brand.title = 'Luca home';
      brand.setAttribute('aria-label', 'Luca home');
      brand.innerHTML = '<span class="luca-brand-mark">LUCA</span>';
    }
    document.querySelectorAll('[data-rive-ln4], .page-ln4-svg').forEach(el => {
      el.classList.add('luca-no-racing');
      const mark = document.createElement('span');
      mark.className = 'luca-brand-mark luca-brand-mark-small';
      mark.textContent = 'LUCA';
      el.replaceWith(mark);
    });
    document.querySelectorAll('.home-marquee').forEach(section => {
      section.classList.add('luca-values-marquee');
      section.innerHTML = '<div class="luca-values-track" aria-label="Afro-Latin flavour · Accra after dark · Good food · Thoughtful drinks · Music after dark"><span>AFRO-LATIN FLAVOUR <i>✳</i> ACCRA AFTER DARK <i>✳</i> GOOD FOOD, NO HURRY <i>✳</i> THOUGHTFUL DRINKS <i>✳</i> MUSIC AFTER DARK <i>✳</i></span><span aria-hidden="true">AFRO-LATIN FLAVOUR <i>✳</i> ACCRA AFTER DARK <i>✳</i> GOOD FOOD, NO HURRY <i>✳</i> THOUGHTFUL DRINKS <i>✳</i> MUSIC AFTER DARK <i>✳</i></span></div>';
    });
    document.querySelectorAll('.nav-menu-img-w img').forEach((img, i) => {
      const picks = [
        ['lounge-atmosphere.webp', 'Luca lounge at night'],
        ['bar-interior.webp', 'Luca’s warmly lit bar'],
        ['signature-cocktails.webp', 'Cocktails at Luca'],
        ['chef-at-work.webp', 'Luca kitchen'],
        ['dj-after-dark.webp', 'Music after dark at Luca']
      ];
      setImage(img, ...picks[i % picks.length]);
    });
  }

  function repairStory() {
    const imgs = [...document.querySelectorAll('.is-horizontal-track .horizontal-item-img-w img, .is-horizontal-track img')];
    imgs.forEach((img, i) => {
      const [file, alt] = storyPhotos[i % storyPhotos.length];
      setImage(img, file, alt);
    });
    document.querySelectorAll('.is-otot-home img, .is-otot-end img').forEach((img, i) => {
      const images = [
        ['guest-portrait-alt.webp', 'A guest smiling in Luca’s warm evening light'],
        ['chef-at-work.webp', 'Luca’s chef at work'],
        ['celebration-toast.webp', 'Friends sharing a toast at Luca']
      ];
      const [file, alt] = images[i % images.length];
      setImage(img, file, alt);
    });
  }

  function repairExperienceSections() {
    const menu = document.querySelector('.is-lando-exe');
    if (menu) {
      menu.classList.add('luca-table-feature');
      const menuImages = [...menu.querySelectorAll('img')];
      const picks = [
        ['chef-at-work.webp', 'Luca’s chef preparing the evening’s food'],
        ['signature-cocktails.webp', 'Signature cocktails at Luca'],
        ['gathering-wide.webp', 'A table full of good company at Luca']
      ];
      menuImages.forEach((img, i) => setImage(img, ...picks[i % picks.length]));
      menu.querySelectorAll('a').forEach(a => {
        if (/lando|shop|store|merch/i.test((a.href || '') + ' ' + a.innerText)) {
          a.href = 'https://www.instagram.com/luca.accra/';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.setAttribute('aria-label', 'Ask Luca about food and drinks on Instagram');
        }
      });
    }

    const collabs = document.querySelector('.is-home-collabs');
    if (collabs) {
      collabs.classList.add('luca-no-racing');
      const heading = collabs.querySelector('h1,h2,h3');
      if (heading) heading.textContent = 'AFRO-LATIN FLAVOUR · ACCRA AFTER DARK';
      collabs.querySelectorAll('img,canvas').forEach(el => el.classList.add('luca-no-racing'));
      const ticker = document.createElement('p');
      ticker.className = 'luca-values-copy';
      ticker.textContent = 'Good food, thoughtful drinks, music-led evenings and a little Luca mischief.';
      collabs.querySelector('.title-layout')?.append(ticker);
    }

    const social = document.querySelector('.is-callout-socials [data-social-callout="wrap"]');
    if (social) {
      const cards = [...social.children].filter(el => el.matches('.callout-socials-card-w'));
      const pics = [
        ['lounge-atmosphere.webp', 'The Luca lounge after dark'],
        ['cocktail-pour.webp', 'A cocktail being poured at Luca'],
        ['celebration-toast.webp', 'Guests celebrating together at Luca'],
        ['dj-after-dark.webp', 'Music after dark at Luca'],
        ['bar-interior-detail.webp', 'Inside Luca’s bar'],
        ['gathering-wide.webp', 'Friends gathered at Luca']
      ];
      cards.forEach((card, i) => {
        card.removeAttribute('data-video-stream');
        card.removeAttribute('data-stream-url');
        card.removeAttribute('data-stream-autoplay');
        card.querySelectorAll('video').forEach(video => { video.pause?.(); video.remove(); });
        const [file, alt] = pics[i % pics.length];
        const img = document.createElement('img');
        img.className = 'luca-social-photo';
        setImage(img, file, alt);
        card.replaceChildren(img);
        card.classList.add('luca-photo-card');
      });
    }
  }

  function removeRacingResidue() {
    document.querySelectorAll('img').forEach(img => {
      const signatureOrSponsor = /lando|norris|ln4|monster|hilton|ralph|google|tumi|quadrant|android|ps4/i.test((img.src || '') + ' ' + img.alt);
      if (!signatureOrSponsor) return;
      const wrapper = img.closest('.footer-marquee-logo-w, .marquee-signature-w, .nav-menu-img-w, .horizontal-item-img-w');
      if (wrapper && !wrapper.closest('.is-horizontal-track')) wrapper.classList.add('luca-no-racing');
      else if (!wrapper) img.classList.add('luca-no-racing');
    });
    document.querySelectorAll('[title*="Lando" i]').forEach(el => el.removeAttribute('title'));
    document.querySelectorAll('a[href="/calendar"],a[href="/on-track"],a[href="/off-track"],a[href="/partnerships"]').forEach(a => {
      const text = (a.innerText || '').toLowerCase();
      if (text.includes('event') || text.includes('what') || text.includes('tonight')) a.href = '#luca-nights';
      else if (text.includes('food') || text.includes('feeling') || text.includes('luca')) a.href = '#luca-table';
      else a.href = '#luca-nights';
    });
    document.querySelector('.is-otot-home')?.setAttribute('id', 'luca-nights');
    document.querySelector('.is-lando-exe')?.setAttribute('id', 'luca-table');
  }

  function init() {
    document.documentElement.classList.add('luca-site-ready');
    repairHero();
    repairBrand();
    repairStory();
    repairExperienceSections();
    removeRacingResidue();
    document.querySelectorAll('.otot-home-text-w, .otot-home-p-w, .horizontal-item-text-w, .horizontal-item-content-w').forEach(el => el.classList.add('luca-readable-panel'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
