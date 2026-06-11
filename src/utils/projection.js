export function calcAhorroNetoPorMes(ahorros) {
  const byMonth = {}
  for (const { fecha, tipo, monto } of ahorros) {
    const mes = fecha.slice(0, 7) // YYYY-MM
    if (!byMonth[mes]) byMonth[mes] = 0
    byMonth[mes] += tipo === 'retiro' ? -monto : monto
  }
  return byMonth
}

export function calcPromedioMensual(ahorrosPorMes, nMeses = 6) {
  const meses = Object.keys(ahorrosPorMes).sort()
  const ultimos = meses.slice(-nMeses)
  if (ultimos.length === 0) return 0
  const suma = ultimos.reduce((acc, m) => acc + ahorrosPorMes[m], 0)
  return suma / ultimos.length
}

export function calcMesesRestantes(meta, ahorroActual, promedio) {
  if (ahorroActual >= meta) return 0
  if (promedio <= 0) return Infinity
  return Math.ceil((meta - ahorroActual) / promedio)
}

export function generarSerieTemporal(ahorroActual, promedio, meta) {
  if (promedio <= 0) return []
  const puntos = []
  let valor = ahorroActual
  let mes = 0
  while (valor < meta) {
    mes += 1
    valor += promedio
    puntos.push({ mes, valor: Math.round(valor * 100) / 100 })
  }
  return puntos
}
