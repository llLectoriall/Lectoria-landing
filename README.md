# Lectoria-landing

Landing page de Lectoria, la app que ayuda a los padres a formar el hábito lector en niños de 5 a 12 años con libros, juegos y Tori, su guía con inteligencia artificial.

Hecha con React 19, TypeScript y Vite.

## Requisitos

- Node.js 22 LTS (o 20.19 o superior)

## Levantar en local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

### Lista de espera

El formulario guarda a las familias en la tabla `waitlist` de Supabase. Copia `.env.example` a `.env.local` y completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` (Project Settings > API Keys). Sin esas variables, en desarrollo el envío se simula para poder probar el formulario, y en producción muestra un aviso de que la lista aún no está disponible.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila para producción en `dist/` |
| `npm run typecheck` | Revisa los tipos de TypeScript |
| `npm run lint` | Revisa el código con oxlint |
| `npm test` | Ejecuta las pruebas con Vitest |

## Secciones

Hero con vista previa de la app, obstáculos de los padres, cómo funciona, funciones para niños (con ejemplo de trivia), Tori, panel de padres, biblioteca, hallazgos de la investigación, precios, preguntas frecuentes y lista de espera. Los textos están en `src/content/landing.ts`.

## Estado

La landing está completa y es responsive. Falta conectar la lista de espera a Supabase cuando se cree el proyecto en Lectoria-backend.
