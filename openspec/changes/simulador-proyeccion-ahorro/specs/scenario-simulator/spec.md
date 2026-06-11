## ADDED Requirements

### Requirement: Slider de porcentaje de ahorro extra
La app SHALL mostrar un slider que permite al usuario simular qué pasaría si ahorra un X% adicional de sus ingresos mensuales promedio.

#### Scenario: Usuario mueve el slider a +10%
- **WHEN** el usuario ajusta el slider a +10%
- **THEN** la proyección se recalcula sumando `ingresoPromedio * 0.10` al ahorro mensual base y se actualiza el gráfico en tiempo real

#### Scenario: Slider en 0%
- **WHEN** el slider está en 0%
- **THEN** la proyección mostrada es idéntica a la proyección base

### Requirement: Selector de categoría a recortar
La app SHALL mostrar un selector de categoría de gasto y un input de porcentaje de recorte.

#### Scenario: Usuario selecciona recortar "Entretenimiento" en 50%
- **WHEN** el usuario elige la categoría "Entretenimiento" y establece recorte en 50%
- **THEN** se calcula el gasto promedio mensual de esa categoría, se toma el 50% como ahorro adicional y se recalcula la proyección

#### Scenario: Categoría sin gastos registrados
- **WHEN** el usuario selecciona una categoría que no tiene gastos en el historial
- **THEN** el recorte no modifica la proyección y se muestra "Sin gastos registrados en esta categoría"

### Requirement: Resumen comparativo de escenarios
La app SHALL mostrar un resumen textual comparando el escenario base con el escenario simulado.

#### Scenario: Escenario mejora la proyección
- **WHEN** el escenario simulado resulta en menos meses que el base
- **THEN** se muestra "A tu ritmo actual: N meses. Con estos cambios: M meses (X meses menos)"

#### Scenario: Escenario no cambia la proyección
- **WHEN** el escenario simulado da el mismo resultado que el base
- **THEN** se muestra "Este cambio no impacta tu proyección actual"
