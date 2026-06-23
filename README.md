# Post It Simulator

Evaluación Sumativa 3 — Programación Front End (INACAP)

## Funcionalidades

- Agregar notas con título, descripción e indicador de importancia
- Notas importantes destacadas en **rojo**, normales en **amarillo**
- Eliminar notas con el botón ×
- Almacenamiento persistente en **Local Storage** (sobrevive al refresco)
- Validación: la descripción es obligatoria
- Diseño **responsive**: 4 columnas en pantallas grandes, 1 columna en móvil (Bootstrap Grid)

## Componentes

```
src/
├── main.jsx                    # Punto de entrada
└── components/
    ├── PostItApp.jsx           # Componente raíz: estado global + Local Storage
    ├── NoteForm.jsx            # Formulario con useRef + validación
    ├── NoteGrid.jsx            # Grilla responsive con Bootstrap
    └── NoteCard.jsx            # Tarjeta individual de nota
```

## Instalación

```bash
npm install
npm run dev
```

## Tecnologías

- React 19
- Vite
- Bootstrap 5 (CDN)
- uuid (generación de IDs únicos)
- Local Storage (persistencia CRUD)
