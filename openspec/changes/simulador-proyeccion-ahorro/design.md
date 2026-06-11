## Context

App standalone que complementa Mis Finanzas. El usuario ya tiene un Google Sheet con sus datos financieros (creado por la app principal). Este simulador es de solo lectura: nunca escribe en el Sheet. La autenticación reutiliza el mismo Client ID de Google OAuth.

Stack elegido: React 19 + Vite 8 + Tailwind v4 + Recharts 3 + Google Identity Services. Tests con Vitest + Testing Library. Deploy en Vercel.

## Goals / Non-Goals

**Goals:**
- Leer datos reales del Google Sheet del usuario (Gastos, Ingresos, Ahorros)
- Calcular proyección de ahorro basada en promedios reales de los últimos meses
- Visualizar la proyección con un gráfico de línea temporal
- Permitir simular escenarios alternativos via sliders sin modificar datos
- Deploy en Vercel sin backend propio

**Non-Goals:**
- Escritura en Google Sheets
- Historial de simulaciones guardado
- Múltiples metas simultáneas
- Soporte offline / PWA

## Decisions

### Auth: GIS Token Client (popup)
Mismo flujo que Mis Finanzas: `google.accounts.oauth2.initTokenClient`. Solo se pide scope `spreadsheets.readonly`. El token vive en memoria (no localStorage) para esta sesión.

**Alternativa descartada**: OAuth redirect flow — más complejo para una app de solo lectura sin backend.

### Fuente de datos: Google Sheets API directa
Fetch directo a `https://sheets.googleapis.com/v4/spreadsheets/{id}/values/{range}` con el access token. El Spreadsheet ID se obtiene buscando el archivo por nombre ("Mis Finanzas") en Google Drive.

**Alternativa descartada**: pedir al usuario que pegue el ID — peor UX.

### Cálculo de proyección
Promedio de ahorro mensual = media de los últimos 6 meses de depósitos netos en la hoja Ahorros. Si el historial tiene menos de 6 meses, usar los disponibles.

`mesesRestantes = ceil((meta - ahorroActual) / promedioMensual)`

### Estado global: useState en App
App pequeña, sin necesidad de Redux/Zustand. Estado: `{ token, sheetId, gastos, ingresos, ahorros, meta, pctExtra, categoriaRecorte }`.

### Testing
- Lógica de cálculo (`savings-projection`, `sheet-reader` parsers): tests unitarios puros con Vitest
- Componentes interactivos (sliders, formulario meta): tests con Testing Library
- No mockear fetch en integración — usar datos ficticios pasados como props

## Risks / Trade-offs

- **Token expira en 1h** → Mostrar botón "Reconectar" si el fetch devuelve 401. Mitigación: detectar 401 y setear token a null.
- **Sheet no encontrada** → El usuario puede no tener la app Mis Finanzas. Mostrar error claro con link a la app.
- **CORS en Sheets API** → La Sheets API permite CORS desde browsers con token válido. Sin riesgo.
- **Promedio con pocos meses** → Con 1-2 meses de datos la proyección es poco confiable. Mostrar advertencia si hay menos de 3 meses de historial.
