# Manual de Sintaxis · TypeScript, Node.js, Express y Clean Architecture

Manual interactivo en español, construido como proyecto de React (Vite + TypeScript), con buscador, modo claro/oscuro y dos secciones:

- **Diccionario**: palabras reservadas y conceptos de TypeScript, Node.js, Express y Clean Architecture (traducción, explicación y ejemplo de código).
- **Guía: Clean Architecture**: tutorial paso a paso para construir una API REST de tareas con login (JWT) y CRUD, organizada en capas (dominio, aplicación, infraestructura, presentación).

## Requisitos

- Node.js 18 o superior
- [pnpm](https://pnpm.io/) como gestor de paquetes

Si no tenés pnpm instalado:

```bash
npm install -g pnpm
```

## Uso

```bash
pnpm install     # instala las dependencias
pnpm dev         # levanta el servidor de desarrollo (http://localhost:5173)
pnpm build       # genera la build de producción en dist/
pnpm preview     # sirve la build de producción localmente
```

## Estructura

```
src/
  components/   componentes de React (Header, Card, CodeBlock, páginas, etc.)
  data/         contenido del manual (glossary.ts y guide.ts)
  hooks/        hook de tema claro/oscuro
  styles/       hoja de estilos global (variables de tema, layout, responsive)
```

Todo el contenido (términos y pasos de la guía) vive en `src/data/glossary.ts` y `src/data/guide.ts` — para agregar un término o un paso nuevo, sólo hay que sumar una entrada al arreglo correspondiente.
