# Reto: Wanderlust Explorer (MVP)

## 1) Contexto

Wanderlust Labs es una startup travel-tech que quiere lanzar un MVP para descubrir y guardar experiencias alrededor del mundo.

Se necesita una aplicacion multipagina con React + Next.js (App Router) donde el usuario pueda:

- Explorar experiencias en tarjetas.
- Buscar por titulo.
- Filtrar por categoria y destino.
- Compartir un enlace con filtros aplicados por URL.
- Ver detalle de cada experiencia.
- Marcar y desmarcar favoritos.

La idea visual esperada es una UI limpia de descubrimiento: tarjetas, barra de busqueda y sistema de filtros.

## 2) Objetivo del MVP

Construir un explorador funcional y responsive con 100 experiencias locales (dataset generado con IA), estado de favoritos en cliente y filtros sincronizados con query params.

## 3) Requisitos funcionales

### Rutas obligatorias

- `/` Home con hero + boton que navega a `/experiences`.
- `/experiences` listado completo con:
  - grid de tarjetas (100 items)
  - buscador por titulo
  - minimo 2 filtros: categoria y destino
  - estado de filtros reflejado en la URL
- `/experiences/[id]` detalle completo de una experiencia por ID.
- `/favorites` listado de experiencias marcadas como favoritas.
- `/profile` pagina estatica con perfil simulado + contador de favoritos.

### Busqueda y filtros

- La busqueda debe filtrar por coincidencia en titulo.
- Comparacion case-insensitive usando regex (ejemplo: `new RegExp(term, 'i').test(experience.title)`).
- Filtro por categoria y destino independientes.
- Combinacion de busqueda + filtros simultaneamente.
- Persistencia en URL de busqueda y filtros (query params).
- Al entrar con query params existentes, inputs y resultados deben venir pre-rellenados.

### Dataset

Generar `100` experiencias en un archivo TypeScript local con este minimo de campos:

- `id`
- `title`
- `description`
- `category` (ej: Adventure, Culture, Food, Wellness, Nature)
- `destination` (formato ciudad + pais)
- `price`
- `rating`
- `imageUrl` (placeholder valido)

### Favoritos

- Corazon toggle por tarjeta para agregar/quitar favoritos.
- Estado de favoritos en `useState` compartido por props o custom hooks.
- Sin persistencia externa (no DB, no localStorage requerido por el reto).
- El icono debe reflejar claramente activo/inactivo.

## 4) Restricciones tecnicas

- No usar librerias externas de estado global (Redux, Zustand, etc.).
- Todo el estado debe vivir en React (`useState`) y composicion de componentes.
- Usar `useSearchParams`, `usePathname` y/o `useRouter` para manejar query params en Next.js.
- App responsive (movil + escritorio).
- Navbar visible en todas las paginas con enlace activo destacado.

## 5) Componentes y hooks minimos

### Componentes

- `Navbar`
- `ExperienceCard`
- `SearchBar`
- `FilterBar`

### Hooks sugeridos (minimo 1)

- `useExperiences` para encapsular logica de filtro y busqueda.
- o `useFilters` para manejar lectura/escritura de query params.

## 6) Estructura sugerida del proyecto

```text
src/
  app/
    page.tsx
    experiences/
      page.tsx
      [id]/
        page.tsx
    favorites/
      page.tsx
    profile/
      page.tsx
    globals.css
    layout.tsx
  components/
    Navbar.tsx
    ExperienceCard.tsx
    SearchBar.tsx
    FilterBar.tsx
  hooks/
    useExperiences.ts
  data/
    experiences.ts
  types/
    experience.ts
```

## 7) Contrato de datos recomendado

```ts
export interface Experience {
  id: string;
  title: string;
  description: string;
  category: 'Adventure' | 'Culture' | 'Food' | 'Wellness' | 'Nature';
  destination: string; // "Ciudad, Pais"
  price: number;
  rating: number; // 0-5
  imageUrl: string;
}
```

## 8) Forma de implementacion (paso a paso)

1. Crear interfaz `Experience` en `src/types/experience.ts`.
2. Generar dataset local de 100 items en `src/data/experiences.ts`.
3. Construir layout base con `Navbar` para todas las rutas.
4. Implementar Home (`/`) con hero y CTA a `/experiences`.
5. Implementar vista `/experiences`:
   - estado de `search`, `category`, `destination`
   - sincronizacion bidireccional con URL (leer y escribir query params)
   - render de tarjetas con resultados filtrados
6. Implementar `useExperiences` (o `useFilters`) para centralizar logica.
7. Implementar detalle `/experiences/[id]` leyendo `id` desde params.
8. Elevar estado de favoritos a un nivel compartido (layout cliente o provider propio sin librerias externas).
9. Implementar `/favorites` consumiendo estado compartido.
10. Implementar `/profile` con datos mock + contador de favoritos.
11. Añadir estados de UI:
    - vacio: "No se encontraron resultados"
    - loading simple si aplica
12. Verificar responsive en breakpoints movil/escritorio.
13. Actualizar `README.md` con seccion "Design References" + 2-3 capturas reales de inspiracion.

## 9) Logica de filtros en URL (referencia)

- Query keys sugeridas:
  - `search`
  - `category`
  - `destination`

- Ejemplo de URL valida:

```text
/experiences?search=vela&category=Adventure&destination=Croatia
```

- Reglas:
  - Si un filtro esta vacio, quitarlo de la URL.
  - Mantener combinacion de filtros al modificar solo uno.
  - Al cargar la pagina, inicializar inputs desde `searchParams`.

## 10) Criterios de aceptacion

- Existen las 5 rutas y navegan correctamente.
- Se visualizan 100 experiencias.
- Busqueda por titulo funciona case-insensitive.
- Filtros por categoria y destino funcionan por separado y combinados.
- Estado de filtros vive en la URL y se restituye al recargar.
- Favoritos se pueden marcar/desmarcar y se reflejan en `/favorites` y `/profile`.
- Navbar con enlace activo visible en todas las paginas.
- UI responsive sin romperse en movil.
- Mensaje vacio cuando no hay resultados.

## 11) Entrega minima esperada

- Codigo funcional en Next.js.
- Dataset local tipado con 100 experiencias.
- README actualizado con Design References.
- UX consistente y lista para demo de MVP.

## 12) Design References

### 12.1 TripAdvisor (inspiracion para Home + carrusel)

- URL: https://www.tripadvisor.com/
- Elementos a replicar en estilo propio:
  - Hero con imagen impactante y titular de alto contraste.
  - Buscador centrado dentro del hero.
  - Sensacion de descubrimiento inmediata.

Captura de referencia (adjunta en el reto):

![TripAdvisor carousel reference](../carrusel%20tripadvisor.png)

### 12.2 GetYourGuide (inspiracion para pagina detalle)

- URL: https://www.getyourguide.com/
- Elementos a replicar en estilo propio:
  - Galeria superior de imagenes.
  - Informacion principal clara (titulo, rating, descripcion).
  - Card lateral de reserva con precio y CTA.

Captura de referencia (adjunta en el reto):

![GetYourGuide detail reference](../detalle%20getyourguide.png)

---

Si quieres, el siguiente paso es convertir este documento en implementacion real dentro del proyecto (rutas, componentes, hooks y dataset) en una sola iteracion.