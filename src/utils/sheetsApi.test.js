import { describe, it, expect, vi, beforeEach } from 'vitest'
import { findSheet, loadGastos, loadIngresos, loadAhorros } from './sheetsApi'

function mockFetch(body, status = 200) {
  return vi.fn().mockResolvedValue({
    status,
    json: () => Promise.resolve(body),
  })
}

describe('parseRows via loadGastos', () => {
  it('descarta filas con monto no numérico', async () => {
    global.fetch = mockFetch({
      values: [
        ['fecha', 'categoria', 'descripcion', 'monto', 'id'],
        ['2024-01', 'Comida', 'Almuerzo', 'no-es-numero', '1'],
        ['2024-01', 'Comida', 'Cena', '1500', '2'],
      ],
    })
    const result = await loadGastos('tok', 'sheet1')
    expect(result).toHaveLength(1)
    expect(result[0].monto).toBe(1500)
  })

  it('convierte monto a Number', async () => {
    global.fetch = mockFetch({
      values: [
        ['fecha', 'categoria', 'descripcion', 'monto', 'id'],
        ['2024-01', 'Ropa', 'Zapatillas', '3200.50', '3'],
      ],
    })
    const result = await loadGastos('tok', 'sheet1')
    expect(typeof result[0].monto).toBe('number')
    expect(result[0].monto).toBe(3200.5)
  })

  it('descarta filas con monto vacío', async () => {
    global.fetch = mockFetch({
      values: [
        ['fecha', 'categoria', 'descripcion', 'monto', 'id'],
        ['2024-01', 'Comida', 'Algo', '', '4'],
      ],
    })
    const result = await loadGastos('tok', 'sheet1')
    expect(result).toHaveLength(0)
  })
})

describe('loadAhorros', () => {
  it('retorna array vacío si la hoja no tiene datos', async () => {
    global.fetch = mockFetch({ values: [] })
    const result = await loadAhorros('tok', 'sheet1')
    expect(result).toEqual([])
  })

  it('retorna array vacío si values es undefined (hoja vacía)', async () => {
    global.fetch = mockFetch({})
    const result = await loadAhorros('tok', 'sheet1')
    expect(result).toEqual([])
  })

  it('retorna array vacío si solo hay encabezado', async () => {
    global.fetch = mockFetch({
      values: [['fecha', 'tipo', 'monto', 'descripcion', 'destino', 'id']],
    })
    const result = await loadAhorros('tok', 'sheet1')
    expect(result).toEqual([])
  })

  it('parsea filas válidas correctamente', async () => {
    global.fetch = mockFetch({
      values: [
        ['fecha', 'tipo', 'monto', 'descripcion', 'destino', 'id'],
        ['2024-03', 'deposito', '5000', 'Sueldo', 'Plazo fijo', '10'],
      ],
    })
    const result = await loadAhorros('tok', 'sheet1')
    expect(result).toHaveLength(1)
    expect(result[0]).toEqual({
      fecha: '2024-03',
      tipo: 'deposito',
      monto: 5000,
      descripcion: 'Sueldo',
      destino: 'Plazo fijo',
      id: '10',
    })
  })
})

describe('findSheet', () => {
  it('retorna el id del primer archivo encontrado', async () => {
    global.fetch = mockFetch({ files: [{ id: 'abc123', name: 'Mis Finanzas' }] })
    const id = await findSheet('tok')
    expect(id).toBe('abc123')
  })

  it('lanza error si no se encuentra la hoja', async () => {
    global.fetch = mockFetch({ files: [] })
    await expect(findSheet('tok')).rejects.toThrow('No encontramos')
  })

  it('lanza error con status 401 si el token expiró', async () => {
    global.fetch = mockFetch({}, 401)
    await expect(findSheet('tok')).rejects.toMatchObject({ status: 401 })
  })
})
