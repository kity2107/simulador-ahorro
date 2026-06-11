export default function ScenarioControls({ categorias, onChange }) {
  function handleSlider(e) {
    onChange({ tipo: 'slider', pctExtra: Number(e.target.value) })
  }

  function handleCategoria(e) {
    onChange((prev) => ({ ...prev, tipo: 'recorte', categoria: e.target.value }))
  }

  function handleRecorte(e) {
    onChange((prev) => ({ ...prev, tipo: 'recorte', pctRecorte: Number(e.target.value) }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">
          ¿Qué pasa si ahorro un % extra de mis ingresos?
        </label>
        <input
          type="range"
          min={0}
          max={50}
          step={1}
          defaultValue={0}
          onChange={handleSlider}
          className="w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">¿Qué pasa si recorto una categoría?</label>
        <div className="flex gap-3">
          <select
            onChange={handleCategoria}
            className="flex-1 border rounded px-2 py-1 text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              Categoría
            </option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            max={100}
            defaultValue={0}
            onChange={handleRecorte}
            className="w-20 border rounded px-2 py-1 text-sm"
            placeholder="%"
          />
        </div>
      </div>
    </div>
  )
}
