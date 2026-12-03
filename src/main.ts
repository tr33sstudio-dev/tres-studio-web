// Portada del portafolio: animaciones de scroll, filtros del trabajo, muro de logos y servicios.
import { iniciarComun, animarEntradas, gsap, ScrollTrigger, MENOS_MOVIMIENTO, $, $$, el } from './comun';
import { PROYECTOS, CATEGORIAS, SERVICIOS, CONTACTO, type Categoria } from './datos';

iniciarComun();

// ---------- Trabajo: filtros y tarjetas ----------
const grilla = $('[data-grilla]')!;
const filtros = $('[data-filtros]')!;
const nombreCat = (c: Categoria) => CATEGORIAS.find((x) => x.id === c)!.corto;

for (const p of PROYECTOS) {
  const media = p.adelanto
    ? `<video src="${p.adelanto}" poster="${p.portada}" muted loop playsinline preload="none" aria-hidden="true"></video>`
    : `<img src="${p.portada}" alt="" loading="lazy" decoding="async" />`;
  const a = el('a', { class: `tarjeta revelar${p.destacado ? ' tarjeta--grande' : ''}`, href: `proyecto.html?id=${p.id}`, 'data-cats': p.categorias.join(' '), style: `--c:${p.color ?? '#E8EAFB'}` },
    `<div class="tarjeta__media">${media}<span class="tarjeta__ver" aria-hidden="true">↗</span></div>
     <div class="tarjeta__cuerpo">
       <div class="etiquetas">${p.categorias.map((c) => `<span class="etiqueta">${nombreCat(c)}</span>`).join('')}</div>
       <h3 class="tarjeta__titulo">${p.titulo}</h3>
       <p class="tarjeta__bajada">${p.bajada}</p>
     </div>`);
  // el video de la tarjeta solo corre cuando el mouse está encima (y en celular, cuando se ve)
  const v = a.querySelector('video');
  if (v) {
    a.addEventListener('mouseenter', () => void v.play().catch(() => {}));
    a.addEventListener('mouseleave', () => v.pause());
    if (matchMedia('(hover: none)').matches) new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()), { threshold: 0.5 }).observe(v);
  }
  grilla.append(a);
}

const opciones: { id: 'todo' | Categoria; nombre: string }[] = [{ id: 'todo', nombre: 'Todo' }, ...CATEGORIAS.map((c) => ({ id: c.id, nombre: c.corto }))];
for (const o of opciones) {
  const n = o.id === 'todo' ? PROYECTOS.length : PROYECTOS.filter((p) => p.categorias.includes(o.id as Categoria)).length;
  if (!n) continue;
  const b = el('button', { class: 'filtro', type: 'button', role: 'tab', 'aria-selected': String(o.id === 'todo'), 'data-filtro': o.id }, `${o.nombre} <small>${n}</small>`);
  b.addEventListener('click', () => filtrar(o.id));
  filtros.append(b);
}

function filtrar(id: string) {
  for (const b of $$('[data-filtro]', filtros)) b.setAttribute('aria-selected', String(b.dataset.filtro === id));
  const tarjetas = $$('.tarjeta', grilla);
  const mostrar = (t: HTMLElement) => id === 'todo' || (t.dataset.cats ?? '').split(' ').includes(id);
  const salir = tarjetas.filter((t) => !t.hidden && !mostrar(t));
  const fin = () => {
    for (const t of tarjetas) { t.hidden = !mostrar(t); t.classList.toggle('tarjeta--grande', id === 'todo' && !!PROYECTOS.find((p) => `proyecto.html?id=${p.id}` === t.getAttribute('href'))?.destacado); }
    const entran = tarjetas.filter((t) => !t.hidden);
    if (!MENOS_MOVIMIENTO) gsap.fromTo(entran, { opacity: 0, y: 26, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out', overwrite: true });
    else for (const t of entran) { t.style.opacity = '1'; t.style.transform = 'none'; }
    ScrollTrigger.refresh();
  };
  if (MENOS_MOVIMIENTO || !salir.length) return fin();
  gsap.to(salir, { opacity: 0, y: -12, duration: 0.22, stagger: 0.02, onComplete: fin });
}

// ---------- Muro de logos ----------
const muro = $('[data-logos]')!;
for (const p of PROYECTOS.filter((x) => x.logo)) {
  muro.append(el('a', { class: 'logo-celda revelar', href: `proyecto.html?id=${p.id}`, style: `--c:${p.color}`, 'aria-label': `${p.titulo}: ver proyecto` },
    `<img src="${p.logo}" alt="Logo de ${p.titulo}" loading="lazy" decoding="async" /><span>${p.titulo}</span>`));
}

// ---------- Servicios ----------
const lista = $('[data-servicios]')!;
for (const s of SERVICIOS) lista.append(el('li', { class: 'servicio revelar' }, `<h3>${s.titulo}</h3><p>${s.texto}</p><div class="servicio__dado" aria-hidden="true"><img src="dado-azul.svg" alt="" /></div>`));

// ---------- Contacto ----------
$('[data-contacto]')!.append(
  el('a', { class: 'boton boton--blanco', href: `mailto:${CONTACTO.correo}` }, `Escríbenos <span aria-hidden="true">→</span>`),
  el('a', { class: 'boton boton--linea-blanca', href: CONTACTO.whatsapp, target: '_blank', rel: 'noopener' }, 'WhatsApp ↗'),
);
$('.contacto')!.append(el('p', { class: 'contacto__dato' }, `${CONTACTO.correo} · ${CONTACTO.telefono}`));

// ---------- Animaciones ----------
animarEntradas();

if (!MENOS_MOVIMIENTO) {
  // portada: el título sube línea por línea
  gsap.from('[data-titulo] .linea > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 0.15 });
  gsap.from('.hero [data-aparece]', { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.45 });
  gsap.from('[data-cubo]', { opacity: 0, scale: 0.7, rotate: -60, duration: 1.3, ease: 'back.out(1.6)', delay: 0.3, transformOrigin: '50% 50%' });

  // el dado flota en reposo, sigue un poco al mouse y se ladea un poco al bajar
  gsap.to('[data-dado]', { y: -14, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.dado__sombra', { scaleX: 0.82, opacity: 0.7, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('[data-dado]', { rotate: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
  if (matchMedia('(hover: hover)').matches) {
    const ladeoX = gsap.quickTo('[data-cubo]', 'x', { duration: 0.8, ease: 'power3.out' });
    const ladeoY = gsap.quickTo('[data-cubo]', 'y', { duration: 0.8, ease: 'power3.out' });
    $('.hero')!.addEventListener('pointermove', (e) => { ladeoX((e.clientX / innerWidth - 0.5) * 24); ladeoY((e.clientY / innerHeight - 0.5) * 18); });
  }
  gsap.to('.hero__contenido', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // cinta infinita que acelera con la velocidad del scroll
  const pista = $('[data-cinta]')!;
  pista.innerHTML += pista.innerHTML;
  const cinta = gsap.to(pista, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
  ScrollTrigger.create({ onUpdate: (st) => { const v = Math.min(4, 1 + Math.abs(st.getVelocity()) / 900); gsap.to(cinta, { timeScale: st.direction < 0 ? -v : v, duration: 0.3, overwrite: true }); } });

  // destacado: el video crece hasta ocupar el marco mientras se baja
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    gsap.fromTo('[data-marco]', { scale: 0.72, borderRadius: 48 }, { scale: 1, borderRadius: 28, ease: 'none', scrollTrigger: { trigger: '[data-destacado]', start: 'top 85%', end: 'top 10%', scrub: true } });
    // proceso: los pasos se deslizan de lado con la sección fija
    const pistaProceso = $('[data-pista]')!;
    gsap.to(pistaProceso, {
      x: () => -(pistaProceso.scrollWidth - window.innerWidth + 80),
      ease: 'none',
      scrollTrigger: { trigger: '[data-proceso]', start: 'top top', end: () => `+=${pistaProceso.scrollWidth}`, pin: '.proceso__fijo', scrub: 1, invalidateOnRefresh: true },
    });
  });
  gsap.from('[data-datos] > div', { y: 30, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'back.out(1.6)', scrollTrigger: { trigger: '[data-marco]', start: 'top 60%' } });
  gsap.from('.paso', { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '[data-proceso]', start: 'top 70%' } });
}

// el video destacado solo corre cuando se ve (ahorra batería y datos)
const video = $<HTMLVideoElement>('[data-video]')!;
new IntersectionObserver(([e]) => (e.isIntersecting ? void video.play().catch(() => {}) : video.pause()), { threshold: 0.25 }).observe(video);

// las imágenes perezosas cambian alturas: recalcular las animaciones cuando cargan
window.addEventListener('load', () => ScrollTrigger.refresh());
