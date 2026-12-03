// Portada del portafolio: proyectos con filtros, servicios con foto, contacto y las pocas animaciones de la página.
import { iniciarComun, gsap, ScrollTrigger, MENOS_MOVIMIENTO, $, $$, el } from './comun';
import { PROYECTOS, CATEGORIAS, SERVICIOS, HERRAMIENTAS, CONTACTO, type Categoria } from './datos';

iniciarComun();

// ---------- Trabajo ----------
// Cada proyecto tiene su lugar en una grilla de 12 columnas: piezas grandes, logos en fila y panorámicas a todo el ancho.
const LUGAR: Record<string, { col: number; forma: string; foto?: string }> = {
  'academia-punto-de-venta': { col: 8, forma: 'ancha', foto: 'proyectos/academia/tienda-aerea.jpg' },
  'phi-project': { col: 4, forma: 'alta logo-entero' },
  'nowaste-kitchen': { col: 4, forma: 'logo' },
  'the-hub-dev': { col: 4, forma: 'logo' },
  mamacuchi: { col: 4, forma: 'logo' },
  diabetter: { col: 4, forma: 'logo' },
  'serava-studio': { col: 4, forma: 'logo' },
  'escenarios-3d': { col: 4, forma: 'logo' },
  doby: { col: 12, forma: 'panorama' },
  'producto-3d': { col: 4, forma: 'alta' },
  'stands-3d': { col: 8, forma: 'ancha' },
  'capullito-capuralla': { col: 12, forma: 'panorama' },
  'app-domicilios': { col: 6, forma: 'media' },
  'target-investigations': { col: 6, forma: 'media' },
  'motion-graphics': { col: 6, forma: 'media' },
  'redes-sociales': { col: 6, forma: 'media' },
};

const grilla = $('[data-grilla]')!;
const filtros = $('[data-filtros]')!;
const nombreCat = (c: Categoria) => CATEGORIAS.find((x) => x.id === c)!.corto;
const orden = Object.keys(LUGAR);
const proyectos = [...PROYECTOS].sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));

for (const p of proyectos) {
  const l = LUGAR[p.id] ?? { col: 4, forma: 'logo' };
  const a = el('a', { class: `pieza pieza--${l.forma}`, href: `proyecto.html?id=${p.id}`, 'data-cats': p.categorias.join(' '), style: `--col:${l.col};--c:${p.color ?? '#E8EAFB'}` },
    `<div class="pieza__media"><img src="${l.foto ?? p.portada}" alt="${p.titulo}" loading="lazy" decoding="async" /></div>
     <div class="pieza__pie"><h3>${p.titulo}</h3><span>${p.categorias.map(nombreCat).join(' · ')}</span></div>`);
  grilla.append(a);
}

const opciones: { id: 'todo' | Categoria; nombre: string }[] = [{ id: 'todo', nombre: 'Todo' }, ...CATEGORIAS.map((c) => ({ id: c.id, nombre: c.corto }))];
for (const o of opciones) {
  const n = o.id === 'todo' ? PROYECTOS.length : PROYECTOS.filter((p) => p.categorias.includes(o.id as Categoria)).length;
  if (!n) continue;
  const b = el('button', { class: 'filtro', type: 'button', 'aria-pressed': String(o.id === 'todo'), 'data-filtro': o.id }, `${o.nombre} <small>${n}</small>`);
  b.addEventListener('click', () => filtrar(o.id));
  filtros.append(b);
}

function filtrar(id: string) {
  for (const b of $$('[data-filtro]', filtros)) b.setAttribute('aria-pressed', String(b.dataset.filtro === id));
  const piezas = $$('.pieza', grilla);
  grilla.classList.toggle('grilla--filtrada', id !== 'todo');
  for (const t of piezas) t.hidden = !(id === 'todo' || (t.dataset.cats ?? '').split(' ').includes(id));
  const visibles = piezas.filter((t) => !t.hidden);
  if (!MENOS_MOVIMIENTO) gsap.fromTo(visibles, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.03, ease: 'power3.out', overwrite: true, clearProps: 'transform' });
  ScrollTrigger.refresh();
}

// ---------- Servicios: la foto de la derecha muestra el trabajo del servicio que se señala ----------
const lista = $('[data-servicios]')!;
const marco = $('[data-servicio-foto]')!;
SERVICIOS.forEach((s, i) => {
  const fila = el('li', { class: 'servicio', 'data-i': String(i) },
    `<a href="proyecto.html?id=${s.proyecto}"><h3>${s.titulo}</h3><p>${s.texto}</p><span class="servicio__flecha" aria-hidden="true">→</span></a>`);
  lista.append(fila);
  marco.append(el('img', { src: s.foto, alt: `Trabajo de ${s.titulo.toLowerCase()}`, 'data-foto': String(i), ...(i ? { hidden: '' } : {}) }));
  const mostrar = () => {
    for (const f of $$('[data-foto]', marco)) f.hidden = f.dataset.foto !== String(i);
    for (const f of $$('.servicio', lista)) f.classList.toggle('servicio--activo', f === fila);
  };
  fila.addEventListener('pointerenter', mostrar);
  fila.addEventListener('focusin', mostrar);
});
$('.servicio', lista)!.classList.add('servicio--activo');

$('[data-herramientas]')!.append(...HERRAMIENTAS.map((h) => el('li', {}, `<img src="${h.icono}" alt="" width="28" height="28" />${h.nombre}`)));

// ---------- Contacto ----------
const correo = $<HTMLAnchorElement>('[data-correo]')!;
correo.href = `mailto:${CONTACTO.correo}`;
correo.textContent = CONTACTO.correo;
$('[data-contacto]')!.append(
  el('a', { class: 'boton boton--blanco', href: `mailto:${CONTACTO.correo}` }, 'Escribir un correo'),
  el('a', { class: 'boton boton--linea-blanca', href: CONTACTO.whatsapp, target: '_blank', rel: 'noopener' }, `WhatsApp ${CONTACTO.telefono}`),
);

// ---------- Video destacado: corre solo cuando se ve y se puede pausar ----------
const video = $<HTMLVideoElement>('[data-video]')!;
const pausa = $<HTMLButtonElement>('[data-pausa]')!;
let pausadoAMano = MENOS_MOVIMIENTO;
const marcarPausa = () => {
  pausa.setAttribute('aria-pressed', String(video.paused));
  pausa.querySelector('.visual-oculto')!.textContent = video.paused ? 'Reproducir el video' : 'Pausar el video';
};
pausa.addEventListener('click', () => { if (video.paused) { pausadoAMano = false; void video.play().catch(() => {}); } else { pausadoAMano = true; video.pause(); } });
video.addEventListener('play', marcarPausa);
video.addEventListener('pause', marcarPausa);
new IntersectionObserver(([e]) => (e.isIntersecting && !pausadoAMano ? void video.play().catch(() => {}) : video.pause()), { threshold: 0.25 }).observe(video);
marcarPausa();

// ---------- Movimiento: la portada entra una vez, el dado flota y el video crece al bajar ----------
if (!MENOS_MOVIMIENTO) {
  gsap.from('[data-titulo] .linea > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 0.15 });
  gsap.from('.hero [data-aparece]', { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.45 });
  gsap.from('[data-cubo]', { opacity: 0, scale: 0.7, rotate: -60, duration: 1.3, ease: 'back.out(1.6)', delay: 0.3, transformOrigin: '50% 50%' });
  // flota tres veces y se queda quieto
  gsap.to('[data-dado]', { y: -14, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 5, delay: 1.4 });
  if (matchMedia('(hover: hover)').matches) {
    const ladeoX = gsap.quickTo('[data-cubo]', 'x', { duration: 0.8, ease: 'power3.out' });
    const ladeoY = gsap.quickTo('[data-cubo]', 'y', { duration: 0.8, ease: 'power3.out' });
    $('.hero')!.addEventListener('pointermove', (e) => { ladeoX((e.clientX / innerWidth - 0.5) * 24); ladeoY((e.clientY / innerHeight - 0.5) * 18); });
  }
  gsap.matchMedia().add('(min-width: 761px)', () => {
    gsap.fromTo('[data-marco]', { scale: 0.78 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-destacado]', start: 'top 85%', end: 'top 10%', scrub: true } });
  });
}

window.addEventListener('load', () => ScrollTrigger.refresh());
