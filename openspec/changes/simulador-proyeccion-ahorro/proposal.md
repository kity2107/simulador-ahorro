## Why

La app Mis Finanzas registra gastos, ingresos y ahorros en Google Sheets, pero no ofrece visibilidad hacia el futuro. Este simulador usa esos datos reales para responder "¿cuándo llego a mi meta de ahorro?" y permite explorar escenarios sin modificar la app principal.

## What Changes

- Nueva app standalone (React + Vite) deployable en Vercel
- Autenticación con Google OAuth (solo lectura del Google Sheet existente)
- Lectura de datos reales desde las hojas `Gastos`, `Ingresos` y `Ahorros` del Sheet del usuario
- Formulario para definir una meta de ahorro (nombre + monto objetivo)
- Cálculo de proyección: meses hasta alcanzar la meta basado en promedio real de ahorro mensual
- Gráfico de línea temporal (Recharts) mostrando ahorro acumulado vs. meta
- Simulador de escenarios con sliders interactivos:
  - "Si ahorro X% más por mes"
  - "Si recorto gastos en categoría Y"
- Resumen textual comparando escenarios

## Capabilities

### New Capabilities

- `google-auth`: Login con Google OAuth via GIS, obtención de access token con scope de solo lectura de Sheets
- `sheet-reader`: Lectura y parseo de datos desde las hojas Gastos, Ingresos y Ahorros del Google Sheet
- `savings-projection`: Cálculo del promedio mensual de ahorro real y proyección de meses hasta la meta
- `scenario-simulator`: Simulación interactiva de escenarios alternativos via sliders
- `projection-chart`: Visualización con Recharts del ahorro acumulado vs línea de meta

### Modified Capabilities

## Impact

- Nuevo repo independiente, no modifica Mis Finanzas
- Requiere mismo `VITE_GOOGLE_CLIENT_ID` que Mis Finanzas
- El Google Sheet del usuario debe ser accesible con el token del usuario (no expone datos a terceros)
- Dependencias: `recharts`, `@tailwindcss/vite`, `vitest`, `@testing-library/react`
