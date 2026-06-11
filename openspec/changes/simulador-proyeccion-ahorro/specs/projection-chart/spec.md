## ADDED Requirements

### Requirement: Gráfico de proyección con línea base y escenario
La app SHALL mostrar un LineChart de Recharts con dos líneas: proyección base (gris) y proyección del escenario activo (verde), más una línea horizontal de referencia en el monto de la meta.

#### Scenario: Renderizado con datos válidos
- **WHEN** hay proyección calculada con al menos 1 punto
- **THEN** se renderiza el gráfico con eje X de meses (formato "MMM YY") y eje Y de montos en pesos

#### Scenario: Línea de meta visible
- **WHEN** el monto de meta está dentro del rango del gráfico
- **THEN** se muestra una línea horizontal punteada de color con el label "Meta: $X"

### Requirement: Punto de cruce marcado
La app SHALL marcar visualmente el punto donde la proyección alcanza la meta (el mes en que se llega).

#### Scenario: Proyección alcanza la meta
- **WHEN** la serie temporal supera o iguala el monto de meta
- **THEN** ese punto está marcado con un dot destacado y un tooltip "¡Meta alcanzada!"

### Requirement: Tooltip con detalle
La app SHALL mostrar un tooltip al hacer hover sobre cualquier punto del gráfico con el mes, el monto acumulado base y el monto acumulado del escenario.

#### Scenario: Hover sobre punto del gráfico
- **WHEN** el usuario pasa el cursor sobre un punto
- **THEN** se muestra: mes, "Ritmo actual: $X", "Con simulación: $Y"

### Requirement: Gráfico responsivo
La app SHALL usar `ResponsiveContainer` de Recharts con `width="100%"` para que el gráfico se adapte al ancho del contenedor.

#### Scenario: Visualización en mobile
- **WHEN** el viewport es menor a 768px
- **THEN** el gráfico ocupa el 100% del ancho disponible sin overflow horizontal
