import { describe, it, expect } from 'vitest'
import { calcAhorroConSlider, calcAhorroConRecorte } from './scenarios'

describe('calcAhorroConSlider', () => {
  it('con pctExtra=0 retorna el promedio base sin cambios', () => {
    expect(calcAhorroConSlider(5000, 50000, 0)).toBe(5000)
  })

  it('suma el porcentaje de ingresos al ahorro base', () => {
    expect(calcAhorroConSlider(5000, 50000, 10)).toBe(10000)
  })

  it('funciona con decimales', () => {
    expect(calcAhorroConSlider(3000, 40000, 5)).toBe(5000)
  })
})

describe('calcAhorroConRecorte', () => {
  it('con categoría sin gastos retorna 0', () => {
    const gastos = [{ fecha: '2024-01-01', categoria: 'Comida', monto: 3000 }]
    expect(calcAhorroConRecorte(gastos, 'Entretenimiento', 50)).toBe(0)
  })

  it('con gastos vacíos retorna 0', () => {
    expect(calcAhorroConRecorte([], 'Comida', 50)).toBe(0)
  })

  it('calcula el ahorro como promedio mensual * pct/100', () => {
    const gastos = [
      { fecha: '2024-01-01', categoria: 'Entretenimiento', monto: 4000 },
      { fecha: '2024-02-01', categoria: 'Entretenimiento', monto: 2000 },
    ]
    // promedio = (4000 + 2000) / 2 = 3000, recorte 50% = 1500
    expect(calcAhorroConRecorte(gastos, 'Entretenimiento', 50)).toBe(1500)
  })

  it('ignora gastos de otras categorías', () => {
    const gastos = [
      { fecha: '2024-01-01', categoria: 'Comida', monto: 10000 },
      { fecha: '2024-01-01', categoria: 'Ropa', monto: 2000 },
    ]
    expect(calcAhorroConRecorte(gastos, 'Ropa', 100)).toBe(2000)
  })
})
