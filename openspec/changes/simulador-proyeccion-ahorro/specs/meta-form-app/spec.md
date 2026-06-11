## ADDED Requirements

### Requirement: Formulario de meta de ahorro
La app SHALL permitir al usuario ingresar un nombre de objetivo y un monto objetivo numérico.

#### Scenario: Formulario válido
- **WHEN** el usuario completa nombre y monto y confirma
- **THEN** la app calcula la proyección y muestra el gráfico

#### Scenario: Monto inválido
- **WHEN** el usuario ingresa un monto no numérico o negativo
- **THEN** se muestra un error inline y no se dispara el cálculo

### Requirement: Resumen comparativo de escenarios
La app SHALL mostrar un texto del tipo "A tu ritmo actual: N meses. Si ahorras 10% más: N-3 meses."

#### Scenario: Escenario mejora la proyección
- **WHEN** el simulador de escenarios cambia el ahorro mensual a un valor mayor
- **THEN** el resumen refleja la diferencia en meses entre el escenario base y el simulado

#### Scenario: Meta ya alcanzada
- **WHEN** el ahorro acumulado >= meta
- **THEN** la app muestra un mensaje de felicitación en lugar de la proyección

### Requirement: Flujo completo Login → Datos → Meta → Gráfico
La app SHALL guiar al usuario en secuencia: autenticarse, cargar datos, ingresar meta, visualizar resultado.

#### Scenario: Historial insuficiente
- **WHEN** hay menos de 3 meses de historial de ahorros
- **THEN** se muestra una advertencia de baja confiabilidad sin bloquear la proyección

### Requirement: Ensamblado en App.jsx
`App.jsx` SHALL orquestar el estado global (token, datos de sheet, meta, escenario) y renderizar los componentes en el orden correcto.
