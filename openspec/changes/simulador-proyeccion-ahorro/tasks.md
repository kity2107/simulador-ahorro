# Tasks

## 1. Infraestructura base

**Rama:** `feature/base-infra` · **Spec:** `specs/base-infra/spec.md`

- [ ] 1.1 Limpiar el scaffold de Vite (borrar App.css, contenido de App.jsx, assets de ejemplo)
- [ ] 1.2 Crear `.env.example` con `VITE_GOOGLE_CLIENT_ID=`
- [ ] 1.3 Agregar el script GIS en `index.html`: `<script src="https://accounts.google.com/gsi/client" async defer></script>`
- [ ] 1.4 Crear estructura de carpetas: `src/utils/`, `src/hooks/`, `src/components/`

## 2. Google Auth

**Rama:** `feature/google-auth` · **Spec:** `specs/google-auth/spec.md`

- [ ] 2.1 Crear `src/utils/googleAuth.js` con `getAccessToken(clientId)` usando GIS Token Client y scope `spreadsheets.readonly`
- [ ] 2.2 Crear `src/components/Login.jsx` con botón "Conectar con Google" y manejo de error
- [ ] 2.3 Manejar token expirado: detectar 401 en fetch y resetear token a null en App
- [ ] 2.4 Test: verificar que el scope configurado es `spreadsheets.readonly`

## 3. Sheet Reader

**Rama:** `feature/sheet-reader` · **Spec:** `specs/sheet-reader/spec.md`

- [ ] 3.1 Crear `src/utils/sheetsApi.js` con `findSheet(token)` que busca "Mis Finanzas" en Drive API
- [ ] 3.2 Implementar `loadGastos(token, sheetId)`, `loadIngresos(token, sheetId)`, `loadAhorros(token, sheetId)`
- [ ] 3.3 Implementar parser de filas: ignorar filas con monto no numérico, convertir monto a Number
- [ ] 3.4 Test unitario: parser descarta filas inválidas y convierte montos correctamente
- [ ] 3.5 Test unitario: `loadAhorros` retorna array vacío si la hoja no tiene datos

## 4. Savings Projection

**Rama:** `feature/savings-projection` · **Spec:** `specs/savings-projection/spec.md`

- [ ] 4.1 Crear `src/utils/projection.js` con `calcAhorroNetoPorMes(ahorros)` que agrupa por YYYY-MM
- [ ] 4.2 Implementar `calcPromedioMensual(ahorrosPorMes, nMeses = 6)`
- [ ] 4.3 Implementar `calcMesesRestantes(meta, ahorroActual, promedio)` — manejar promedio ≤ 0
- [ ] 4.4 Implementar `generarSerieTemporal(ahorroActual, promedio, meta)` que retorna array de puntos `{ mes, valor }`
- [ ] 4.5 Test: `calcMesesRestantes` retorna 0 cuando meta ya está alcanzada
- [ ] 4.6 Test: `calcMesesRestantes` retorna Infinity cuando promedio es 0
- [ ] 4.7 Test: `generarSerieTemporal` termina cuando valor >= meta
- [ ] 4.8 Test: `calcPromedioMensual` usa los últimos 6 meses si hay más de 6

## 5. Scenario Simulator

**Rama:** `feature/scenario-simulator` · **Spec:** `specs/scenario-simulator/spec.md`

- [ ] 5.1 Crear `src/utils/scenarios.js` con `calcAhorroConSlider(promedioIngreso, pctExtra)` que suma el ahorro adicional
- [ ] 5.2 Implementar `calcAhorroConRecorte(gastosPorCategoria, categoria, pct)` que calcula el ahorro de recortar
- [ ] 5.3 Crear `src/components/ScenarioControls.jsx` con slider de % extra y selector de categoría + % de recorte
- [ ] 5.4 Test: `calcAhorroConSlider` con pctExtra=0 retorna el promedio base sin cambios
- [ ] 5.5 Test: `calcAhorroConRecorte` con categoría sin gastos retorna 0

## 6. Projection Chart

**Rama:** `feature/projection-chart` · **Spec:** `specs/projection-chart/spec.md`

- [ ] 6.1 Crear `src/components/ProjectionChart.jsx` con `<ResponsiveContainer width="100%">` y `<LineChart>`
- [ ] 6.2 Agregar dos líneas: base (gris) y escenario (verde emeralda)
- [ ] 6.3 Agregar línea horizontal de referencia (`<ReferenceLine>`) para la meta con label
- [ ] 6.4 Agregar `<Tooltip>` con formato de pesos y etiquetas "Ritmo actual" / "Con simulación"
- [ ] 6.5 Marcar punto de cruce con `<ReferenceDot>` en el mes donde se alcanza la meta
- [ ] 6.6 Test: componente renderiza sin errores con datos vacíos (array vacío de puntos)

## 7. Meta Form y App principal

**Rama:** `feature/meta-form-app` · **Spec:** `specs/meta-form-app/spec.md`

- [ ] 7.1 Crear `src/components/MetaForm.jsx` con inputs: nombre del objetivo y monto objetivo
- [ ] 7.2 Crear `src/components/SummaryCard.jsx` que muestra el resumen comparativo de escenarios
- [ ] 7.3 Ensamblar `App.jsx`: Login → carga de datos → formulario meta → gráfico + controles
- [ ] 7.4 Mostrar advertencia si hay menos de 3 meses de historial de ahorros
- [ ] 7.5 Mostrar mensaje de felicitación si la meta ya está alcanzada

## 8. Deploy

**Rama:** `feature/deploy` · **Spec:** `specs/deploy/spec.md`

- [ ] 8.1 Crear repo en GitHub y hacer push de main
- [ ] 8.2 Conectar repo a Vercel y configurar variable de entorno `VITE_GOOGLE_CLIENT_ID`
- [ ] 8.3 Agregar la URL de Vercel a los "Orígenes de JavaScript autorizados" en Google Cloud Console
- [ ] 8.4 Smoke test en producción: login, carga de datos, visualización del gráfico
