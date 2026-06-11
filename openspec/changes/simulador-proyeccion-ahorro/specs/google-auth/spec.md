## ADDED Requirements

### Requirement: Usuario puede autenticarse con Google
La app SHALL mostrar un botón "Conectar con Google" que inicia el flujo OAuth via Google Identity Services con scope `https://www.googleapis.com/auth/spreadsheets.readonly`.

#### Scenario: Login exitoso
- **WHEN** el usuario hace click en "Conectar con Google"
- **THEN** se abre el selector de cuenta de Google y al completarlo la app obtiene un access token válido

#### Scenario: Login fallido
- **WHEN** el usuario cierra el popup sin completar el login
- **THEN** la app permanece en la pantalla de login sin error bloqueante

### Requirement: Token expira y se detecta
La app SHALL detectar respuestas 401 de la Sheets API y volver al estado de login.

#### Scenario: Token expirado durante uso
- **WHEN** una llamada a la Sheets API devuelve HTTP 401
- **THEN** la app limpia el token en memoria, muestra la pantalla de login con mensaje "Sesión expirada, volvé a conectar"

### Requirement: Scope de solo lectura
La app SHALL solicitar únicamente el scope `spreadsheets.readonly` y nunca el scope de escritura.

#### Scenario: Verificación de scope
- **WHEN** se inicializa el token client
- **THEN** el scope configurado es exactamente `https://www.googleapis.com/auth/spreadsheets.readonly`
