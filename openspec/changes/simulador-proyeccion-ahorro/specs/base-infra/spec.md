## ADDED Requirements

### Requirement: Scaffold limpio sin contenido de ejemplo
La app SHALL partir de un proyecto Vite vacío, sin estilos, assets ni componentes de ejemplo.

#### Scenario: App arranca sin errores
- **WHEN** se corre `npm run dev`
- **THEN** la app renderiza sin errores en consola y sin contenido de ejemplo de Vite/React

### Requirement: Variable de entorno documentada
El repo SHALL incluir un `.env.example` con `VITE_GOOGLE_CLIENT_ID=` para que nuevos colaboradores sepan qué configurar.

#### Scenario: Nuevo clon del repo
- **WHEN** se clona el repo y se copia `.env.example` → `.env` con un Client ID válido
- **THEN** la app funciona sin ajustes adicionales

### Requirement: Script GIS cargado en HTML
La app SHALL cargar el SDK de Google Identity Services desde el HTML para que esté disponible globalmente antes que cualquier módulo JS.

#### Scenario: GIS disponible al iniciar
- **WHEN** se carga la página
- **THEN** `window.google.accounts` está definido antes del primer render de React

### Requirement: Estructura de carpetas definida
El código fuente SHALL organizarse en `src/components/`, `src/utils/`, `src/hooks/` desde el inicio del proyecto.
