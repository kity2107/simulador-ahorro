# Simulador de Proyección de Ahorro

## Concepto

App web complementaria a [Mis Finanzas](https://github.com/kity2107/finanzas).  
Permite visualizar cuánto tiempo falta para alcanzar una meta de ahorro, y simular distintos escenarios.

## Fuente de datos

Lee directamente desde el Google Sheet del usuario (el mismo que usa Mis Finanzas):
- Hoja `Gastos` → gastos mensuales reales
- Hoja `Ingresos` → ingresos reales
- Hoja `Ahorros` → ahorro acumulado real

Auth con Google OAuth (mismo Client ID que Mis Finanzas). Solo lectura.

## Funcionalidad principal

1. **Ingreso de meta**: monto objetivo + nombre del objetivo (ej. "Viaje a Europa $500.000")
2. **Datos reales**: promedio de ingresos y gastos de los últimos 3/6 meses desde la sheet
3. **Gráfico de proyección**: línea de tiempo hasta alcanzar la meta
4. **Simulador de escenarios**:
   - Slider "ahorro mensual" → cuántos meses faltan
   - ¿Qué pasa si gano X% más?
   - ¿Qué pasa si recorto X categoría?
5. **Resumen**: "A tu ritmo actual: N meses. Si ahorras 10% más: N-3 meses."

## Stack

- React + Vite
- Tailwind CSS
- Recharts (gráficos)
- Google Identity Services (auth, solo lectura de sheet)

## Deploy

Vercel. Variable de entorno: `VITE_GOOGLE_CLIENT_ID`.
