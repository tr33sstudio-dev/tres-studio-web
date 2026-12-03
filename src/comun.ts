// Lo que comparten la portada y las páginas de proyecto: scroll suave, cabecera, menú y animaciones de entrada.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './estilos.css';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const MENOS_MOVIMIENTO = matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis: Lenis | null = null;

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as T[];
export const el = (tag: string, attrs: Record<string, string> = {}, html = '') => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (html) e.innerHTML = html;
  return e;
};

export function iniciarComun() {
  // scroll suave (Lenis) sincronizado con las animaciones de GSAP
  if (!MENOS_MOVIMIENTO) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    gsap.ticker.add((t) => lenis?.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    // los enlaces internos (#trabajo…) también se deslizan
    for (const a of $$<HTMLAnchorElement>('a[href^="#"]')) {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href')!;
        const destino = id === '#' ? null : $(id);
        if (!destino) return;
        e.preventDefault();
        cerrarMenu();
        lenis?.scrollTo(destino as HTMLElement, { offset: id === '#inicio' ? 0 : -60, duration: 1.3 });
        history.replaceState(null, '', id);
      });
    }
  }

  // cabecera: sólida al bajar, se esconde al seguir bajando y vuelve al subir
  const cab = $('[data-cabecera]')!;
  const logo = $<HTMLImageElement>('.cabecera__logo img')!;
  let ultimo = 0;
  const alScroll = () => {
    const y = window.scrollY;
    const solida = y > 40 || document.body.dataset.pagina === 'proyecto' && y > 10 || document.body.classList.contains('menu-abierto');
    cab.classList.toggle('cabecera--solida', solida);
    // logo azul sobre la cabecera blanca, blanco sobre el azul
    const src = solida ? 'logo-tr3s-azul.svg' : 'logo-tr3s-blanco.svg';
    if (!logo.src.endsWith(src)) logo.src = src;
    cab.classList.toggle('cabecera--oculta', y > 400 && y > ultimo && !document.body.classList.contains('menu-abierto'));
    ultimo = y;
  };
  window.addEventListener('scroll', alScroll, { passive: true });
  alScroll();

  // menú del celular
  const boton = $<HTMLButtonElement>('[data-menu]')!;
  const menu = $('[data-menu-movil]')!;
  boton.addEventListener('click', () => (menu.hidden ? abrirMenu() : cerrarMenu()));
  function abrirMenu() { menu.hidden = false; boton.setAttribute('aria-expanded', 'true'); document.body.classList.add('menu-abierto'); alScroll(); lenis?.stop(); gsap.from(menu.children, { y: 30, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' }); }
  function cerrarMenu() { if (menu.hidden) return; menu.hidden = true; boton.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-abierto'); lenis?.start(); alScroll(); }
  for (const a of $$('a', menu)) a.addEventListener('click', cerrarMenu);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });

  const anio = $('[data-anio]'); if (anio) anio.textContent = String(new Date().getFullYear());
}

/** Títulos y bloques que aparecen al entrar en pantalla. */
export function animarEntradas(raiz: ParentNode = document) {
  if (MENOS_MOVIMIENTO) return;
  const elementos = $$('[data-revela], .revelar', raiz);
  for (const e of elementos) e.classList.add('revelar');
  ScrollTrigger.batch(elementos, {
    start: 'top 88%',
    once: true,
    onEnter: (lote) => gsap.to(lote, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: true }),
  });
}
