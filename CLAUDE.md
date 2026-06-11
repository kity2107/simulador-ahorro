# Claude Code — Instrucciones del proyecto

## Workflow: una rama por tarea

Cada tarea de OpenSpec se implementa en su propia rama:

```
feature/<slug-de-la-tarea>
```

Cuando el usuario dice **"tarea N"** o **"empezar tarea N"**, Claude debe:

1. Leer `openspec/changes/simulador-proyeccion-ahorro/tasks.md` → obtener slug de rama y path al spec
2. `git checkout -b feature/<slug>` desde `main`
3. Leer el spec correspondiente en `openspec/changes/simulador-proyeccion-ahorro/specs/<slug>/spec.md`
4. Implementar todas las subtareas de ese grupo
5. Correr tests y confirmar que pasan

El usuario hace el commit y el PR. Claude NO hace `git commit` ni `git push`.

Nunca implementar directo en `main`.

## Testing

- Framework: **Vitest** + **@testing-library/react**
- Un archivo de test por componente: `src/components/Foo.test.jsx`
- Cada tarea incluye tests para la lógica nueva
- Correr tests: `npm test`
- Los tests deben pasar antes de hacer merge

### Qué testear
- Lógica de cálculo (proyección, meses, escenarios) → tests unitarios
- Componentes con interacción (sliders, formularios) → tests de integración ligeros
- No testear estilos ni clases de Tailwind

## Estructura de archivos

```
src/
  components/    # Componentes React
  utils/         # Lógica pura (cálculos, API de Google)
  hooks/         # Custom hooks
```

## Variables de entorno

```
VITE_GOOGLE_CLIENT_ID=...
```

Copiar `.env.example` → `.env` y completar.

## Relación con Mis Finanzas

Este proyecto lee el mismo Google Sheet que https://github.com/kity2107/finanzas.  
La hoja tiene columnas: `fecha`, `categoria`, `descripcion`, `monto`, `id`.
