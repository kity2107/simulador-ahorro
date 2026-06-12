import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import ProjectionChart from './ProjectionChart'

describe('ProjectionChart', () => {
  it('renderiza sin errores con arrays vacíos', () => {
    expect(() =>
      render(<ProjectionChart serieBase={[]} serieEscenario={[]} meta={100000} />)
    ).not.toThrow()
  })

  it('retorna null cuando ambas series están vacías', () => {
    const { container } = render(
      <ProjectionChart serieBase={[]} serieEscenario={[]} meta={100000} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('renderiza con datos válidos sin errores', () => {
    const serie = [
      { mes: 1, valor: 5000 },
      { mes: 2, valor: 10000 },
    ]
    expect(() =>
      render(<ProjectionChart serieBase={serie} serieEscenario={serie} meta={10000} />)
    ).not.toThrow()
  })
})
