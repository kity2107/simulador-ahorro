import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ReferenceDot,
  CartesianGrid,
} from 'recharts'

function formatPesos(value) {
  return `$${value.toLocaleString('es-AR')}`
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border rounded shadow p-2 text-sm">
      <p className="font-medium mb-1">Mes {label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }}>
          {entry.name}: {formatPesos(entry.value)}
        </p>
      ))}
    </div>
  )
}

export default function ProjectionChart({ serieBase, serieEscenario, meta }) {
  if (!serieBase?.length && !serieEscenario?.length) {
    return null
  }

  const data = (serieBase.length >= serieEscenario.length ? serieBase : serieEscenario).map(
    (punto) => ({
      mes: punto.mes,
      base: serieBase.find((p) => p.mes === punto.mes)?.valor ?? null,
      escenario: serieEscenario.find((p) => p.mes === punto.mes)?.valor ?? null,
    })
  )

  const cruceMeta = serieBase.find((p) => p.valor >= meta)
  const cruceEscenario = serieEscenario.find((p) => p.valor >= meta)

  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 16, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="mes" label={{ value: 'Meses', position: 'insideBottom', offset: -4 }} />
        <YAxis tickFormatter={formatPesos} width={90} />
        <Tooltip content={<CustomTooltip />} />

        {meta != null && (
          <ReferenceLine
            y={meta}
            stroke="#f59e0b"
            strokeDasharray="6 3"
            label={{ value: `Meta: ${formatPesos(meta)}`, position: 'insideTopRight', fontSize: 12 }}
          />
        )}

        <Line
          type="monotone"
          dataKey="base"
          name="Ritmo actual"
          stroke="#9ca3af"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="escenario"
          name="Con simulación"
          stroke="#10b981"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />

        {cruceMeta && (
          <ReferenceDot
            x={cruceMeta.mes}
            y={cruceMeta.valor}
            r={6}
            fill="#9ca3af"
            stroke="white"
            strokeWidth={2}
            label={{ value: '¡Meta!', position: 'top', fontSize: 11 }}
          />
        )}
        {cruceEscenario && cruceEscenario.mes !== cruceMeta?.mes && (
          <ReferenceDot
            x={cruceEscenario.mes}
            y={cruceEscenario.valor}
            r={6}
            fill="#10b981"
            stroke="white"
            strokeWidth={2}
            label={{ value: '¡Meta!', position: 'top', fontSize: 11 }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  )
}
