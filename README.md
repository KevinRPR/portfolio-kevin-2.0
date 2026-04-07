# Portafolio Kevin - Base React + Vite + Firebase

## 1. Instalar dependencias
```bash
npm install
```

## 2. Ejecutar en desarrollo
```bash
npm run dev
```

## 3. Generar build
```bash
npm run build
```

## 4. Publicar en Firebase
Antes de publicar, reemplaza `TU_PROJECT_ID_AQUI` en `.firebaserc` por el id real de tu proyecto.

```bash
firebase use --add
firebase deploy
```

## Estructura principal
- `src/components`: secciones reutilizables del portafolio.
- `src/data`: datos editables de proyectos, habilidades y contactos.
- `src/effects`: hooks y helpers para scroll suave y parallax.
- `src/assets`: imágenes, íconos y recursos visuales.
