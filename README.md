# AWEBM

Sitio oficial de AWEBM (Área WEB Multimedia). Next.js (App Router), React, TypeScript, Tailwind CSS 4, Motion y Lucide.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Antes de publicar

- [ ] **Formulario:** completar `RESEND_API_KEY`, `CONTACT_TO` y `CONTACT_FROM`. Sin ellas responde con un error y ofrece WhatsApp; nunca simula un envío.
- [ ] **WhatsApp:** confirmar el número en `src/data/site.ts`.
- [ ] **Correo visible:** `NEXT_PUBLIC_CONTACT_EMAIL` (vacío = oculto).
- [ ] **Testimonios:** en `src/data/testimonials.ts`, cambiar `approved` a `true` cuando el cliente apruebe el texto exacto. La sección no se muestra sin aprobados. Para revisarla: `MOSTRAR_BORRADORES=true npm run dev`.
- [ ] **Proyectos:** completar `url`, `technologies` e `image` en `src/data/projects.ts`. `npm run capturas` genera las imágenes.
- [ ] **Logotipo:** reemplazar `src/components/layout/logo.tsx`, `src/app/icon.svg` y el dibujo de `src/app/opengraph-image.tsx`.

El formulario necesita un hosting con Node.js (Vercel u otro). Un hosting solo PHP no sirve para `/api/contacto`.

## Estructura

- `src/data`: todo el contenido, separado de la presentación.
- `src/components`: `layout`, `home`, `contact` y `ui` (reutilizables).
- `src/lib`: metadata, Schema.org y validación del formulario (compartida entre navegador y servidor).

## Sistema visual

**Concepto:** lo que hay debajo de una buena web. El hero separa una página en diseño, estructura y desarrollo; el scroll la arma. El proceso repite la idea con una página que se completa en cuatro pasos.

- **Color:** azul marino dominante (`navy`), `cyan` para acción, foco y un solo bloque por página. El cian no se usa como texto sobre blanco: no alcanza contraste.
- **Tipografía:** Manrope en títulos, Inter en texto.
- **Forma:** líneas finas, esquinas rectas (3 px en controles), sin sombras ni gradientes.
- **3D:** CSS en lugar de Three.js. La escena son planos con texto, que así quedan nítidos, cargan rápido y no dependen de WebGL.
- **Movimiento:** hero, línea del proceso y estados de interacción. Respeta `prefers-reduced-motion`.
