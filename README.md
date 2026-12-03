# TR3S Studio · Portafolio web

Portafolio de TR3S Studio: experiencias interactivas, modelado 3D, branding, logos, UX/UI y motion.

## Agregar un proyecto

1. Copiar sus imágenes en `public/proyectos/` (JPG de 1600 px de ancho como máximo).
2. Agregar una entrada en `src/datos.ts` (título, categorías, bajada, resumen, portada y galería).
   Para un caso con más historia, usar `bloques` (ver «Academia del Punto de Venta»).
3. Subir el cambio a `main`: GitHub Pages lo publica solo.

## Trabajar en local

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # versión final en dist/
```

Hecho con Vite, TypeScript, Lenis (scroll suave) y GSAP ScrollTrigger (animaciones de scroll).
Respeta «reducir movimiento» del sistema y es usable con teclado.
