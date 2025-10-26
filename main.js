// Datos del sitio (puedes editar libremente)
const SITE = {
  site_title: "Ariana — viajes, doramas y café",
  tagline: "Pasaporte listo, playlist encendida ☕✈️",
  nav: [
    { text: "Inicio", href: "#inicio" },
    { text: "Favoritos", href: "#favoritos" },
    { text: "Viajes", href: "#viajes" },
    { text: "Contacto", href: "#contacto" }
  ],
  hero: {
    id: "inicio",
    title: "Hola, soy Ariana",
    subtitle: "Turismo, doramas y partidas casuales. Si hay yogurt de mora, mejor.",
    cta_primary: { text: "Ver mis viajes", href: "#viajes" },
    cta_secondary: { text: "Favoritos", href: "#favoritos" },
    background: "assets/illustrations/abstract-bg.svg"
  },
  sections: [
    {
      id: "sobre-mi",
      title: "Sobre mí",
      layout: "text+icon",
      body_md: "Estudio Turismo. Me encantan los doramas (recomiendo **Belleza verdadera**), el café americano y los juegos casuales con amigos. A veces estoy en la playa recargando energías.",
      icon: "assets/icons/heart.svg"
    },
    {
      id: "favoritos",
      title: "Mis favoritos",
      type: "cards",
      items: [
        { icon: "🎬", label: "Doramas", value: "Belleza verdadera (True Beauty)" },
        { icon: "🕹️", label: "Juegos", value: "Clash Royale, Brawl Stars, Piano Tiles" },
        { icon: "🥐", label: "Snacks", value: "Pancitos de yuca, tortillas de maíz con queso" },
        { icon: "🥤", label: "Bebida", value: "Yogurt de mora (Naturísimo)" },
        { icon: "☕", label: "Café", value: "Americano (Caramel)" }
      ],
      note: "Usar íconos/ilustraciones; evitar fotos personales."
    },
    {
      id: "viajes",
      title: "Mi pasaporte",
      type: "travel-stamps",
      intro_md: "Quiero llenarlo con sellos de todo el mundo. Lugares visitados hasta ahora:",
      stamps: [
        { country: "Colombia", cities: ["Cartagena", "San Andrés"], img: "assets/illustrations/colombia.svg" },
        { country: "Cuba", cities: ["La Habana"], img: "assets/illustrations/cuba.svg" },
        { country: "Estados Unidos", cities: ["Boston", "Nueva York", "Miami", "Orlando"], img: "assets/illustrations/usa.svg" }
      ],
      card_style: "tarjetas con sello/visa estilo pasaporte, ilustraciones minimalistas"
    },
    {
      id: "recomendacion",
      title: "Recomendación dorama",
      type: "feature",
      feature_md: "**Belleza verdadera (True Beauty)** — comedia romántica ligera, ideal para maratón con snacks dulces.",
      illustration: "assets/illustrations/popcorn.svg"
    },
    {
      id: "playlist",
      title: "Mood relajado",
      type: "list",
      items: [
        "Café americano y playlist suave",
        "Paseo por la playa al atardecer",
        "Planear el próximo viaje y sellos del pasaporte"
      ],
      illustration: "assets/illustrations/headphones.svg"
    }
  ]
};

// Utils
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(tag, attrs={}, children=[]) {
  const node = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) node.setAttribute(k, v);
  }
  for (const c of (Array.isArray(children)? children : [children])) {
    if (c == null) continue;
    node.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return node;
}

function mdInline(str) {
  // Mini parser: **negrita** -> <strong>
  return String(str).replace(/\*\*(.*?)\*\*/g, '<strong>$1<\/strong>');
}

function setupNav() {
  const nav = $('.site-nav');
  const list = $('#nav-list');
  const toggle = $('.nav-toggle');

  // Blur y fondo al hacer scroll
  const onScroll = () => {
    if (window.scrollY > 8) nav.classList.add('nav--scrolled');
    else nav.classList.remove('nav--scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Smooth scroll
  $$('#nav-list a').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          const behavior = prefersReducedMotion()? 'auto' : 'smooth';
          target.scrollIntoView({ behavior, block: 'start' });
          history.pushState(null, '', href);
          list?.classList.remove('is-open');
          toggle?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Toggle móvil
  toggle?.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function setupReveal() {
  if (prefersReducedMotion()) return; // sin animaciones
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window) || items.length === 0) return;
  const io = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    }
  }, { threshold: 0.15 });
  items.forEach(i => io.observe(i));
}

function renderSections(site) {
  const root = $('#sections-root');
  if (!root) return;

  for (const section of site.sections) {
    const wrapper = el('section', { id: section.id, class: 'section reveal', 'aria-labelledby': `${section.id}-title` });

    // Cabecera
    const header = el('div', { class: 'section-header container' }, [
      el('div', { class: 'section-title' }, [
        section.icon ? el('img', { src: section.icon, alt: '', width: 24, height: 24, loading: 'lazy' }) : null,
        el('h2', { id: `${section.id}-title`, text: section.title })
      ])
    ]);

    wrapper.append(header);

    // Contenido según tipo
    let content;
    if (section.layout === 'text+icon') {
      content = el('div', { class: 'container' }, [
        el('div', { class: 'card' }, [
          el('div', { class: 'row' }, [
            el('p', { html: mdInline(section.body_md) })
          ])
        ])
      ]);
    } else if (section.type === 'cards') {
      const grid = el('div', { class: 'container grid cards' });
      for (const it of section.items) {
        const card = el('div', { class: 'card' }, [
          el('div', { class: 'emoji' }, it.icon),
          el('div', { class: 'label' }, it.label),
          el('div', { class: 'value' }, it.value)
        ]);
        grid.append(card);
      }
      content = grid;
    } else if (section.type === 'travel-stamps') {
      const wrap = el('div', { class: 'container' });
      if (section.intro_md) wrap.append(el('p', { class: 'section-lead', html: mdInline(section.intro_md) }));
      const grid = el('div', { class: 'grid stamps' });
      for (const st of section.stamps) {
        const stamp = el('div', { class: 'stamp card' });
        stamp.append(el('img', { class: 'illus', src: st.img, alt: `Ilustración de ${st.country}`, loading: 'lazy', decoding: 'async' }));
        stamp.append(el('div', { class: 'country' }, st.country));
        stamp.append(el('div', { class: 'cities' }, st.cities.join(', ')));
        grid.append(stamp);
      }
      wrap.append(grid);
      content = wrap;
    } else if (section.type === 'feature') {
      content = el('div', { class: 'container' }, [
        el('div', { class: 'feature' }, [
          el('img', { src: section.illustration, alt: '', width: 64, height: 64, loading: 'lazy' }),
          el('p', { html: mdInline(section.feature_md) })
        ])
      ]);
    } else if (section.type === 'list') {
      content = el('div', { class: 'container card' }, [
        el('div', { class: 'section-title', style: 'margin-bottom:.5rem' }, [
          el('img', { src: section.illustration, alt: '', width: 24, height: 24, loading: 'lazy' }),
          el('strong', { text: section.title })
        ]),
        el('ul', { class: 'simple-list' }, section.items.map(i => el('li', { text: i })))
      ]);
    } else if (section.type === 'links') {
      content = el('div', { class: 'container' }, [
        el('div', { class: 'link-list' }, section.links.map(l => {
          const a = el('a', { class: 'link-chip', href: l.href, target: l.href.startsWith('http') ? '_blank' : null, rel: l.href.startsWith('http') ? 'noreferrer' : null });
          a.append(el('img', { src: l.icon, alt: '', loading: 'lazy' }));
          a.append(el('span', { text: l.label }));
          return a;
        }))
      ]);
    }

    if (content) wrapper.append(content);
    root.append(wrapper);
  }
}

function setYear() {
  const y = new Date().getFullYear();
  const span = document.getElementById('year');
  if (span) span.textContent = String(y);
}

function hydrateHero() {
  // Si necesitáramos sincronizar hero con datos del objeto (ya está en HTML)
}

function init(){
  setupNav();
  renderSections(SITE);
  setYear();
  // Marcar reveals creados ahora
  // Añade la clase reveal a los elementos recién inyectados si no la tienen ya
  $$('.section').forEach(s => s.classList.add('reveal'));
  setupReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
