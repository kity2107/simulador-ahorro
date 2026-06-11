const DRIVE_SEARCH_URL =
  'https://www.googleapis.com/drive/v3/files?q=name%3D%22Mis%20Finanzas%22%20and%20mimeType%3D%22application%2Fvnd.google-apps.spreadsheet%22&fields=files(id,name)'

const SHEETS_BASE = 'https://sheets.googleapis.com/v4/spreadsheets'

function authHeaders(token) {
  return { Authorization: `Bearer ${token}` }
}

export async function findSheet(token) {
  const res = await fetch(DRIVE_SEARCH_URL, { headers: authHeaders(token) })
  if (res.status === 401) throw Object.assign(new Error('unauthorized'), { status: 401 })
  const data = await res.json()
  if (!data.files || data.files.length === 0) {
    throw new Error('No encontramos tu hoja de Mis Finanzas. Primero usá la app principal.')
  }
  return data.files[0].id
}

function parseRows(rows, columns) {
  if (!rows || rows.length <= 1) return []
  return rows
    .slice(1)
    .map((row) => {
      const obj = {}
      columns.forEach((col, i) => {
        obj[col] = row[i] ?? ''
      })
      const monto = Number(obj.monto)
      if (isNaN(monto) || obj.monto === '') return null
      obj.monto = monto
      return obj
    })
    .filter(Boolean)
}

async function loadRange(token, sheetId, range) {
  const url = `${SHEETS_BASE}/${sheetId}/values/${encodeURIComponent(range)}`
  const res = await fetch(url, { headers: authHeaders(token) })
  if (res.status === 401) throw Object.assign(new Error('unauthorized'), { status: 401 })
  const data = await res.json()
  return data.values ?? []
}

export async function loadGastos(token, sheetId) {
  const rows = await loadRange(token, sheetId, 'Gastos!A:E')
  return parseRows(rows, ['fecha', 'categoria', 'descripcion', 'monto', 'id'])
}

export async function loadIngresos(token, sheetId) {
  const rows = await loadRange(token, sheetId, 'Ingresos!A:E')
  return parseRows(rows, ['fecha', 'categoria', 'descripcion', 'monto', 'id'])
}

export async function loadAhorros(token, sheetId) {
  const rows = await loadRange(token, sheetId, 'Ahorros!A:F')
  return parseRows(rows, ['fecha', 'tipo', 'monto', 'descripcion', 'destino', 'id'])
}
