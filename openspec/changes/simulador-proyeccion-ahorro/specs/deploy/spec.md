## ADDED Requirements

### Requirement: Repo público en GitHub
El código SHALL estar en un repositorio GitHub con rama `main` como rama principal.

#### Scenario: Primer push
- **WHEN** se hace `git push origin main`
- **THEN** el repo en GitHub refleja el historial completo de commits

### Requirement: Deploy automático en Vercel
La app SHALL estar deployada en Vercel con la variable `VITE_GOOGLE_CLIENT_ID` configurada.

#### Scenario: Push a main dispara deploy
- **WHEN** se hace merge de una PR a `main`
- **THEN** Vercel detecta el push y hace deploy automático sin intervención manual

### Requirement: URL de Vercel autorizada en Google Cloud
La URL de producción SHALL estar en la lista de "Orígenes de JavaScript autorizados" del OAuth Client ID en Google Cloud Console.

#### Scenario: Login en producción
- **WHEN** el usuario hace click en "Conectar con Google" en la URL de Vercel
- **THEN** el popup de Google no muestra error de origen no autorizado

### Requirement: Smoke test en producción
Antes de considerar el deploy completo, SHALL verificarse manualmente el flujo: login → carga de datos → gráfico de proyección.
