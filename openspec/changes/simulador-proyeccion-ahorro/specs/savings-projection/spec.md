## ADDED Requirements

### Requirement: Calcular ahorro neto por mes
La app SHALL calcular el ahorro neto mensual como `suma(depositos) - suma(retiros)` agrupado por mes (YYYY-MM) usando los datos de la hoja Ahorros.

#### Scenario: Cálculo con depósitos y retiros
- **WHEN** hay depósitos y retiros en el mismo mes
- **THEN** el ahorro neto de ese mes es `totalDepositos - totalRetiros`

#### Scenario: Mes sin movimientos
- **WHEN** un mes no tiene filas en Ahorros
- **THEN** ese mes tiene ahorro neto 0 y se incluye en el rango solo si cae entre el primer y último mes con datos

### Requirement: Calcular promedio mensual de ahorro
La app SHALL calcular el promedio de ahorro mensual usando los últimos N meses con datos (máximo 6, mínimo 1).

#### Scenario: 6 o más meses de historial
- **WHEN** hay datos de 6 o más meses en Ahorros
- **THEN** el promedio se calcula sobre los 6 meses más recientes

#### Scenario: Menos de 3 meses de historial
- **WHEN** hay datos de menos de 3 meses
- **THEN** el promedio se calcula igual pero la app muestra una advertencia de baja confiabilidad

### Requirement: Calcular meses hasta la meta
La app SHALL calcular `ceil((metaMonto - ahorroActualTotal) / promedioMensual)` como estimación de meses restantes.

#### Scenario: Meta ya alcanzada
- **WHEN** el ahorro acumulado actual es mayor o igual a la meta
- **THEN** se retorna 0 meses restantes y se muestra mensaje de felicitación

#### Scenario: Promedio mensual es 0 o negativo
- **WHEN** el promedio de ahorro mensual es 0 o negativo
- **THEN** la proyección retorna `Infinity` y la app muestra "No es posible proyectar con el ritmo actual"

### Requirement: Generar serie temporal para gráfico
La app SHALL generar un array de puntos `{ mes: string, ahorroProyectado: number }` desde el mes actual hasta alcanzar la meta.

#### Scenario: Generación de serie con escenario base
- **WHEN** se calcula la proyección base
- **THEN** cada punto representa el ahorro acumulado al final de ese mes, sumando el promedio mensual
