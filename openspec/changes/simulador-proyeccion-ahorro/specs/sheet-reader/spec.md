## ADDED Requirements

### Requirement: Encontrar el Google Sheet por nombre
La app SHALL buscar el archivo "Mis Finanzas" en Google Drive del usuario usando la API de Drive con el access token.

#### Scenario: Sheet encontrada
- **WHEN** el usuario se autentica y la app busca el archivo
- **THEN** se obtiene el spreadsheetId del primer archivo llamado "Mis Finanzas"

#### Scenario: Sheet no encontrada
- **WHEN** no existe ningún archivo llamado "Mis Finanzas" en el Drive del usuario
- **THEN** la app muestra un error: "No encontramos tu hoja de Mis Finanzas. Primero usá la app principal."

### Requirement: Leer hoja Gastos
La app SHALL leer la hoja `Gastos` del spreadsheet y parsear columnas: `fecha`, `categoria`, `descripcion`, `monto`, `id`.

#### Scenario: Lectura exitosa
- **WHEN** se obtiene el spreadsheetId y se llama a la Sheets API para el rango `Gastos!A:E`
- **THEN** se retorna un array de objetos `{ fecha, categoria, descripcion, monto: Number, id }`

#### Scenario: Hoja vacía
- **WHEN** la hoja Gastos existe pero no tiene filas de datos (solo encabezado o vacía)
- **THEN** se retorna un array vacío sin error

### Requirement: Leer hoja Ingresos
La app SHALL leer la hoja `Ingresos` con columnas: `fecha`, `categoria`, `descripcion`, `monto`, `id`.

#### Scenario: Lectura exitosa
- **WHEN** se llama a la Sheets API para el rango `Ingresos!A:E`
- **THEN** se retorna un array de objetos con `monto` convertido a Number

### Requirement: Leer hoja Ahorros
La app SHALL leer la hoja `Ahorros` con columnas: `fecha`, `tipo` (deposito/retiro), `monto`, `descripcion`, `destino`, `id`.

#### Scenario: Lectura exitosa
- **WHEN** se llama a la Sheets API para el rango `Ahorros!A:F`
- **THEN** se retorna un array de objetos con `monto` convertido a Number

### Requirement: Parseo robusto de montos
El parser SHALL convertir strings de monto a Number, ignorando filas con monto no numérico.

#### Scenario: Fila con monto inválido
- **WHEN** una fila tiene un valor no numérico en la columna monto
- **THEN** esa fila se descarta del resultado sin lanzar excepción
