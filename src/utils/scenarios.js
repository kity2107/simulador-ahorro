export function calcAhorroConSlider(promedioAhorro, promedioIngreso, pctExtra) {
  return promedioAhorro + promedioIngreso * (pctExtra / 100)
}

export function calcAhorroConRecorte(gastos, categoria, pct) {
  const gastosCategoria = gastos.filter((g) => g.categoria === categoria)
  if (gastosCategoria.length === 0) return 0

  const byMonth = {}
  for (const { fecha, monto } of gastosCategoria) {
    const mes = fecha.slice(0, 7)
    if (!byMonth[mes]) byMonth[mes] = 0
    byMonth[mes] += monto
  }
  const meses = Object.keys(byMonth)
  const promedioMensual = meses.reduce((acc, m) => acc + byMonth[m], 0) / meses.length
  return promedioMensual * (pct / 100)
}
