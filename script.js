
const linkprincipal = 'https://app.thelinksti.com.br/docspizzaria'
const LINK = [
  {
    saboresPizza: 'https://app.thelinksti.com.br/docspizzaria?id=282885#produto',
    pizzaTrad: 'https://app.thelinksti.com.br/docspizzaria?id=3751311#produto',
    calzone: 'https://app.thelinksti.com.br/docspizzaria?id=282137#produto',
    sucoG: 'https://app.thelinksti.com.br/docspizzaria?id=5233311#produto',
    sucoP: 'https://app.thelinksti.com.br/docspizzaria?id=5233350#produto',
    coca: 'https://app.thelinksti.com.br/docspizzaria?id=302008#produto',
  }
]

const select = (selector) => document.querySelector(selector);

// EXEMPLO: troque pelos sabores reais do cardápio da pizzaria
const SABORES = [
  'Calabresa',
  'Mussarela',
  'Marguerita',
  'Frango com catupiry',
  'Portuguesa',
  'Quatro Queijos',
];

const PIZZAS = [
  {
    n: 'Pizza 4 sabores',
    d: 'Escolha 4 sabores e monte a sua pizza.',
    p: 'R$ 49,99',
    i: 'pizza1',
    s: 1,
    l:'https://app.thelinksti.com.br/docspizzaria?id=282885#produto',
  },
  {
    n: 'Pizza grande',
    d: 'Monte a sua: diversos sabores, inclusive meio a meio.',
    p: 'Ver no pedido',
    i: 'pizza2',
    s: 1,
    l:'https://app.thelinksti.com.br/docspizzaria?id=3751311#produto',
  },
  {
    n: 'Calzone',
    d: 'Recheado e assado na hora.',
    p: 'A partir de R$ 24,99',
    i: 'calzone',
    s: 1,
    l:'https://app.thelinksti.com.br/docspizzaria?id=282137#produto',
  },
];

const DRINKS = [
  {
    n: 'Suco Arupi 1L',
    d: 'Novidade. Escolha o sabor ao pedir.',
    p: 'R$ 11,99',
    i: 'suco-300ml',
    l:'https://app.thelinksti.com.br/docspizzaria?id=5233311#produto',
  },
  {
    n: 'Suco Arupi 300ml',
    d: 'Novidade. Escolha o sabor ao pedir.',
    p: 'R$ 5,99',
    i: 'suco-1L',
    l:'https://app.thelinksti.com.br/docspizzaria?id=5233350#produto',
  },
  {
    n: 'Coca-Cola 1L',
    d: 'Geladinha.',
    p: 'R$ 9,99',
    i: 'cocacola',
    l:'https://app.thelinksti.com.br/docspizzaria?id=302008#produto',
  },
];

function createCard(product) {
  const image = product.i
    ? `background-image:var(--i-${product.i})`
    : '';
  const flavors = product.s
    ? `<div class="chips">${SABORES.map((flavor) => `<span>${flavor}</span>`).join('')}</div>`
    : '';
  const links = product.l
    ? `<a class="btn sm" href="${product.l}" rel="noopener">Pedir</a>`
    :'';
  return `
    <article class="card rv">
      <div class="img">
        <div class="ph" style="${image}"></div>
      </div>
      <div class="cb">
        <h3>${product.n}</h3>
        <p>${product.d}</p>
        ${flavors}
        <div class="row">
          <b>${product.p}</b>
          ${links}
        </div>
      </div>
    </article>`;
}

select('#pizzas').innerHTML = PIZZAS.map(createCard).join('');
select('#drinks').innerHTML = DRINKS.map(createCard).join('');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 },
);

document.querySelectorAll('.rv').forEach((element, index) => {
  element.style.transitionDelay = `${(index % 3) * 0.08}s`;
  revealObserver.observe(element);
});

// Carrossel principal
const heroSlides = [...document.querySelectorAll('.hs')];
const heroDots = select('#hdots');
let currentHeroSlide = 0;
let heroTimer;

heroDots.innerHTML = heroSlides
  .map((_, index) => `<button aria-label="Slide ${index + 1}"></button>`)
  .join('');

function showHeroSlide(index) {
  currentHeroSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle('on', slideIndex === currentHeroSlide);
  });

  [...heroDots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle('on', dotIndex === currentHeroSlide);
  });

  clearTimeout(heroTimer);
  heroTimer = setTimeout(() => showHeroSlide(currentHeroSlide + 1), 6000);
}

heroDots.addEventListener('click', (event) => {
  const index = [...heroDots.children].indexOf(event.target);
  if (index !== -1) showHeroSlide(index);
});

showHeroSlide(0);

// Instagram (vídeos em videos/post1.mp4 ... ; sem o arquivo, avança sozinho)
const INSTAGRAM_SLIDES = [
  { p: 'cheddar', v: 'videos/post1.mp4', t: 'Do forno pra você' },
  { p: 'massa', v: 'videos/post2.mp4', t: 'Massa feita na hora' },
  { p: 'borda', v: 'videos/post3.mp4', t: 'Refri Gratuito' },
  {
    p: 'delivery',
    v: 'videos/post4.mp4',
    t: 'É só pedir que a gente entrega',
  },
];

const instagram = select('#ig');
const instagramDots = select('#idots');
let currentInstagramSlide = 0;
let instagramTimer;

instagram.insertAdjacentHTML(
  'afterbegin',
  INSTAGRAM_SLIDES.map(
    (slide) => `
      <div class="sl" style="background-image:var(--i-${slide.p})">
        <video muted playsinline preload="metadata" data-src="${slide.v}"></video>
        <div class="cap">
          <b>${slide.t}</b>
          <a href="https://www.instagram.com/docspizzaria_oficial" target="_blank" rel="noopener">Ver no Instagram</a>
        </div>
      </div>`,
  ).join(''),
);

instagramDots.innerHTML = INSTAGRAM_SLIDES
  .map((_, index) => `<button aria-label="Vídeo ${index + 1}"></button>`)
  .join('');

const instagramSlides = [...instagram.querySelectorAll('.sl')];

let somLigado = false;

function showInstagramSlide(index) {
  currentInstagramSlide =
    (index + INSTAGRAM_SLIDES.length) % INSTAGRAM_SLIDES.length;

  instagramSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle('on', slideIndex === currentInstagramSlide);

    if (slideIndex !== currentInstagramSlide) {
      slide.querySelector('video').pause();
    }
  });

  [...instagramDots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle('on', dotIndex === currentInstagramSlide);
  });

  clearTimeout(instagramTimer);

  const video = instagramSlides[currentInstagramSlide].querySelector('video');
  const scheduleNextSlide = () => {
    clearTimeout(instagramTimer);
    instagramTimer = setTimeout(
      () => showInstagramSlide(currentInstagramSlide + 1),
      4500,
    );
  };

  if (!video.getAttribute('src')) video.src = video.dataset.src;

  if (video.readyState > 0) video.currentTime = 0;

  video.muted = !somLigado; // respeita o botão de som

  video.onended = () => showInstagramSlide(currentInstagramSlide + 1);
  video.onerror = () => {
    video.classList.add('off');
    scheduleNextSlide();
  };
  video.play().catch(scheduleNextSlide);
}

select('#ip').addEventListener('click', () => {
  showInstagramSlide(currentInstagramSlide - 1);
});
select('#in').addEventListener('click', () => {
  showInstagramSlide(currentInstagramSlide + 1);
});
instagramDots.addEventListener('click', (event) => {
  const index = [...instagramDots.children].indexOf(event.target);
  if (index !== -1) showInstagramSlide(index);
});

showInstagramSlide(0);
const soundButton = select('#som');

soundButton.addEventListener('click', () => {
  somLigado = !somLigado;

  instagramSlides.forEach((slide) => {
    slide.querySelector('video').muted = !somLigado;
  });

  soundButton.textContent = somLigado ? '🔊' : '🔇';
  soundButton.setAttribute(
    'aria-label',
    somLigado ? 'Desligar som' : 'Ligar som',
  );
});
// Modal da promoção (#promocao)
const modal = select('#modal');

function openPromo() {
  modal.classList.add('on');
  document.body.style.overflow = 'hidden';

  if (location.hash !== '#promocao') location.hash = 'promocao';
}

function closePromo() {
  modal.classList.remove('on');
  document.body.style.overflow = '';

  if (location.hash === '#promocao') {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

document.querySelectorAll('[data-promo]').forEach((button) => {
  button.addEventListener('click', openPromo);
});

select('#fechar').addEventListener('click', closePromo);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closePromo();
});

addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePromo();
});

addEventListener('hashchange', () => {
  if (location.hash === '#promocao') {
    openPromo();
  } else {
    closePromo();
  }
});

if (location.hash === '#promocao') openPromo();

// Menu ativo conforme a seção
const navigationLinks = [...document.querySelectorAll('nav a.l')];
const menuObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const sectionId =
        entry.target.id === 'bebidas' ? 'cardapio' : entry.target.id;

      navigationLinks.forEach((link) => {
        link.classList.toggle(
          'on',
          link.getAttribute('href') === `#${sectionId}`,
        );
      });
    });
  },
  { rootMargin: '-40% 0px -55% 0px' },
);

document
  .querySelectorAll('#inicio, #cardapio, #bebidas, #insta, #local')
  .forEach((section) => menuObserver.observe(section));

// Aberto/fechado (horário de Fortaleza)
const fortalezaTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Fortaleza',
  weekday: 'short',
  hour: 'numeric',
  minute: 'numeric',
  hour12: false,
}).formatToParts(new Date());

const getTimePart = (type) =>
  fortalezaTime.find((part) => part.type === type).value;
const weekdays = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};
const day = weekdays[getTimePart('weekday')];
const hour = Number(getTimePart('hour')) % 24;
const minute = Number(getTimePart('minute'));
const currentTime = hour * 60 + minute;
const closingTime = day === 0 || day === 6 ? 1380 : 1410;
const isOpen = day !== 1 && currentTime >= 1080 && currentTime < closingTime;
const status = select('#st');

status.textContent = isOpen
  ? 'Aberto agora'
  : day === 1
    ? 'Fechado hoje (segunda)'
    : 'Fechado agora · abre às 18h';
status.className = `st ${isOpen ? 'on' : 'off'}`;

document.querySelectorAll('[data-d]').forEach((element) => {
  if (element.dataset.d.split(',').includes(String(day))) {
    element.classList.add('hoje');
  }
});
