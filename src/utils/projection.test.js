import { describe, it, expect } from 'vitest'
import {
  calcAhorroNetoPorMes,
  calcPromedioMensual,
  calcMesesRestantes,
  generarSerieTemporal,
} from './projection'

describe('calcAhorroNetoPorMes', () => {
  it('agrupa por YYYY-MM sumando depósitos', () => {
    const ahorros = [
      { fecha: '2024-01-05', tipo: 'deposito', monto: 3000 },
      { fecha: '2024-01-20', tipo: 'deposito', monto: 2000 },
    ]
    expect(calcAhorroNetoPorMes(ahorros)).toEqual({ '2024-01': 5000 })
  })

  it('resta retiros del neto mensual', () => {
    const ahorros = [
      { fecha: '2024-02-01', tipo: 'deposito', monto: 4000 },
      { fecha: '2024-02-15', tipo: 'retiro', monto: 1000 },
    ]
    expect(calcAhorroNetoPorMes(ahorros)).toEqual({ '2024-02': 3000 })
  })
})

describe('calcPromedioMensual', () => {
  it('usa los últimos 6 meses si hay más de 6', () => {
    const meses = {
      '2023-07': 1000,
      '2023-08': 1000,
      '2023-09': 1000,
      '2023-10': 1000,
      '2023-11': 1000,
      '2023-12': 1000,
      '2024-01': 9000,
    }
    // los últimos 6: ago-ene → promedio = (1000*5 + 9000) / 6 = 14000/6
    expect(calcPromedioMensual(meses)).toBeCloseTo(14000 / 6)
  })

  it('retorna 0 si no hay meses', () => {
    expect(calcPromedioMensual({})).toBe(0)
  })

  it('acepta nMeses personalizado', () => {
    const meses = { '2024-01': 2000, '2024-02': 4000 }
    expect(calcPromedioMensual(meses, 2)).toBe(3000)
  })
})

describe('calcMesesRestantes', () => {
  it('retorna 0 cuando meta ya está alcanzada', () => {
    expect(calcMesesRestantes(10000, 10000, 1000)).toBe(0)
    expect(calcMesesRestantes(10000, 12000, 1000)).toBe(0)
  })

  it('retorna Infinity cuando promedio es 0', () => {
    expect(calcMesesRestantes(10000, 0, 0)).toBe(Infinity)
  })

  it('retorna Infinity cuando promedio es negativo', () => {
    expect(calcMesesRestantes(10000, 0, -500)).toBe(Infinity)
  })

  it('calcula meses correctamente', () => {
    expect(calcMesesRestantes(10000, 4000, 2000)).toBe(3)
  })

  it('redondea hacia arriba (ceil)', () => {
    expect(calcMesesRestantes(10000, 0, 3000)).toBe(4) // 10000/3000 = 3.33 → 4
  })
})

describe('generarSerieTemporal', () => {
  it('termina cuando valor >= meta', () => {
    const serie = generarSerieTemporal(0, 5000, 10000)
    const ultimo = serie[serie.length - 1]
    expect(ultimo.valor).toBeGreaterThanOrEqual(10000)
  })

  it('primer punto es ahorroActual + promedio', () => {
    const serie = generarSerieTemporal(3000, 2000, 10000)
    expect(serie[0]).toEqual({ mes: 1, valor: 5000 })
  })

  it('retorna array vacío si promedio <= 0', () => {
    expect(generarSerieTemporal(0, 0, 10000)).toEqual([])
    expect(generarSerieTemporal(0, -100, 10000)).toEqual([])
  })

  it('mes se incrementa en 1 por punto', () => {
    const serie = generarSerieTemporal(0, 5000, 10000)
    expect(serie.map((p) => p.mes)).toEqual([1, 2])
  })
})
