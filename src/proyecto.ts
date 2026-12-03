// Página de un proyecto (proyecto.html?id=…): se arma con los datos de datos.ts.
import { iniciarComun, animarEntradas, gsap, ScrollTrigger, MENOS_MOVIMIENTO, $ } from './comun';
import { PROYECTOS, CATEGORIAS, type Imagen, type Proyecto } from './datos';

const id = new URLSearchParams(location.search).get('id');
const i = Math.max(0, PROYECTOS.findIndex((p) => p.id === id));
const p: Proyecto = PROYECTOS[i];
const siguiente = PROYECTOS[(i + 1) % PROYECTOS.length];
document.title = `${p.titulo} · TR3S Studio`;
document.querySelector('meta[name="description"]')?.setAttribute('content', p.bajada);

const raiz = $('[data-caso]')!;
const nombreCat = (c: string) => CATEGORIAS.find((x) => x.id === c)?.nombre ?? c;
const figura = (im: Imagen) => `<figure class="revelar ${im.ancho === 'completo' ? 'completo' : ''}"><img src="${im.src}" alt="${im.alt}" loading="lazy" decoding="async" /></figure>`;
const galeria = (ims: Imagen[]) => {
  if (!ims.length) return '';
  const celulares = ims.every((x) => x.ancho === 'celular');
  // una sola imagen ocupa todo el ancho (no queda a media fila)
  const lista = ims.length === 1 ? [{ ...ims[0], ancho: 'completo' as const }] : ims;
  return `<div class="galeria ${celulares ? 'galeria--celulares' : ''}">${lista.map(figura).join('')}</div>`;
};
const externo = (u: string) => /^https?:/.test(u);

raiz.innerHTML = `
  <section class="caso__hero">
    <div class="caso__hero-in">
      <a class="caso__volver" href="./#trabajo"><span aria-hidden="true">←</span> Todos los proyectos</a>
      <div class="etiquetas">${p.categorias.map((c) => `<span class="etiqueta">${nombreCat(c)}</span>`).join('')}</div>
      <h1 class="caso__titulo" data-titulo>${p.titulo}</h1>
      <p class="caso__bajada">${p.bajada}</p>
    </div>
  </section>
  <div class="caso__portada">
    <div class="caso__portada-in" style="--c:${p.color ?? '#0D0F1F'}" data-portada>
      ${p.adelanto
        ? `<video src="${p.adelanto}" poster="${p.portada}" autoplay muted loop playsinline aria-label="Adelanto en video de ${p.titulo}"></video>`
        : `<img src="${p.portada}" alt="${p.titulo}" />`}
    </div>
  </div>
  <section class="caso__info">
    <div class="revelar">
      <p class="caso__resumen">${p.resumen}</p>
      ${p.enlaces?.length ? `<div class="caso__enlaces" style="margin-top:28px">${p.enlaces.map((e, k) => `<a class="boton ${k ? 'boton--linea' : ''}" href="${e.url}" ${externo(e.url) ? 'target="_blank" rel="noopener"' : ''}>${e.texto}${externo(e.url) ? ' ↗' : ''}</a>`).join('')}</div>` : ''}
    </div>
    <aside class="caso__ficha revelar">
      <div><h3>Servicios</h3><ul>${p.servicios.map((s) => `<li>${s}</li>`).join('')}</ul></div>
      ${p.herramientas?.length ? `<div><h3>Herramientas</h3><ul>${p.herramientas.map((s) => `<li>${s}</li>`).join('')}</ul></div>` : ''}
    </aside>
  </section>
  <div class="caso__bloques">
    ${(p.bloques ?? []).map((b) => `<section class="bloque"><div class="bloque__texto revelar"><h2>${b.titulo}</h2><p>${b.texto}</p></div>${galeria(b.imagenes ?? [])}</section>`).join('')}
    ${p.bloques ? '' : galeria(p.galeria.filter((g) => g.src !== p.portada))}
  </div>
  <a class="caso__siguiente" href="proyecto.html?id=${siguiente.id}"><span>Siguiente proyecto</span><strong>${siguiente.titulo} →</strong></a>
`;

iniciarComun();
animarEntradas(raiz);

if (!MENOS_MOVIMIENTO) {
  gsap.from('[data-titulo]', { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out' });
  gsap.from('.caso__hero .etiquetas, .caso__bajada, .caso__volver', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.2 });
  // la portada sube y se asienta sobre el azul al empezar a bajar
  gsap.to('[data-portada]', { y: 0, ease: 'none', scrollTrigger: { trigger: '.caso__portada', start: 'top 90%', end: 'top 30%', scrub: true } });
  // leve parallax de las imágenes
  for (const f of document.querySelectorAll<HTMLImageElement>('.galeria figure img')) {
    gsap.fromTo(f, { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
} else {
  ($('[data-portada]') as HTMLElement).style.transform = 'none';
}
window.addEventListener('load', () => ScrollTrigger.refresh());
