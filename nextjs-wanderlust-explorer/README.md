# Wanderlust Explorer

MVP travel-tech para descubrir experiencias, filtrarlas y guardarlas en favoritos.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS 4

## Funcionalidades

- Home (`/`) con hero-carrusel inspirado en TripAdvisor.
- Explorador (`/experiences`) con 100 experiencias en grid.
- Busqueda por titulo con regex case-insensitive.
- Filtros por categoria y destino sincronizados con query params.
- Detalle (`/experiences/[id]`) inspirado en GetYourGuide.
- Favoritos (`/favorites`) con toggle por tarjeta.
- Perfil (`/profile`) con resumen de favoritos.

## Ejecutar proyecto

```bash
npm install
npm run dev
```

## Design References

### TripAdvisor (Carrusel Home)

- Enlace: https://www.tripadvisor.com/
- Inspiracion aplicada: hero visual, titulo prominente y buscador centrado con CTA principal.

Captura de referencia:

![TripAdvisor carousel reference](../carrusel%20tripadvisor.png)

### GetYourGuide (Pagina Detalle)

- Enlace: https://www.getyourguide.com/
- Inspiracion aplicada: galeria arriba, informacion principal y card lateral de reserva.

Captura de referencia:

![GetYourGuide detail reference](../detalle%20getyourguide.png)

### Nota

Las capturas originales fueron compartidas en el enunciado del reto. En este README se muestran placeholders para dejar documentada la referencia visual.
