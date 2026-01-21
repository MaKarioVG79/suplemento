
# Landing multipropósito con React + TypeScript (Vite)

Proyecto base para una **landing page dinámica** con **3 páginas** (Inicio, Productos/Servicios, Contacto/Sobre nosotros),
pensada para un **negocio de suplementos deportivos con 15 años de experiencia**, pero **fácil de adaptar** a
otros rubros (panaderías, restaurantes, etc.) simplemente editando el archivo `src/content.ts`.

## Características clave
- ⚡️ Vite + React + TypeScript.
- 🧭 React Router para múltiples páginas.
- 🧱 Arquitectura por **componentes reutilizables**.
- 🧩 Sistema de **contenido y estilo configurable** en `content.ts`.
- 🧰 Código **ampliable** a más páginas con mínima fricción.
- 💬 Comentarios en español, claros y abundantes.

## Estructura
```
.
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ src
│  ├─ content.ts           # Configuración editable (marca, textos, paleta, secciones)
│  ├─ styles.css           # Estilos base con variables CSS
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ components
│  │  ├─ Header.tsx
│  │  ├─ Footer.tsx
│  │  ├─ Hero.tsx
│  │  ├─ FeatureGrid.tsx
│  │  ├─ TestimonialCard.tsx
│  │  └─ CTA.tsx
│  └─ pages
│     ├─ Home.tsx
│     ├─ Products.tsx
│     └─ Contact.tsx
└─ ...
```

## Requisitos
- Node.js 18+ y npm

## Instalación y ejecución
```bash
npm install
npm run dev
```
Abrí el enlace local que imprime Vite.

## Build para producción
```bash
npm run build
npm run preview
```

## Cómo adaptarlo a otro negocio (panadería, restaurante, etc.)
1) Abrí `src/content.ts`.
2) Cambiá `business.type` por `"panaderia"` o `"restaurante"` o definí tu propio tipo.
3) Ajustá `business.name`, `business.tagline`, `copy`, `palette` y las secciones según el rubro.
4) Guardá y el proyecto tomará esos cambios de forma inmediata.

## Cómo agregar una nueva página
1) Creá un archivo en `src/pages`, por ejemplo `Gallery.tsx`.
2) Registrá la ruta en `App.tsx` (componente `<Route>`).
3) (Opcional) Agregá el enlace en `src/components/Header.tsx`.
4) Usá `content.ts` para textos/imagenes dinámicas si lo necesitás.

¡Listo! Tenés una base profesional, opinada y simple de mantener.
