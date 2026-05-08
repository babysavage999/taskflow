import { useState } from 'react'

const CATEGORIES = ['trabajo','personal','salud','estudio','finanzas','otro']
const PRIORITIES = ['alta','media','baja']

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('media')
  const [category, setCategory] = useState('personal')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd({ text: text.trim(), priority, category, date })
    setText('')
    setExpanded(false)
  }

  const priorityColors = { alta: '#ff6b6b', media: '#feca57', baja: '#48dbfb' }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="glass rounded-2xl overflow-hidden border border-white/10 transition-all duration-300">
        {/* Main input row */}
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-5 h-5 rounded-full border-2 border-dashed border-white/20 flex-shrink-0" />
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onFocus={() => setExpanded(true)}
            placeholder="Añadir nueva tarea..."
            className="flex-1 bg-transparent text-white placeholder-white/25 text-sm outline-none font-body"
          />
          {text && (
            <button
              type="submit"
              className="btn-gradient text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg"
            >
              Agregar ✦
            </button>
          )}
        </div>

        {/* Expanded options */}
        {expanded && (
          <div className="px-4 pb-4 border-t border-white/8 pt-3 animate-slide-in">
            <div className="flex flex-wrap gap-3">
              {/* Priority */}
              <div className="flex-1 min-w-32">
                <p className="text-xs text-white/40 mb-1.5 uppercase tracking-wider">Prioridad</p>
                <div className="flex gap-1.5">
                  {PRIORITIES.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className="flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 border"
                      style={priority === p
                        ? { background: priorityColors[p] + '30', color: priorityColors[p], borderColor: priorityColors[p] + '60' }
                        : { background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.35)', borderColor: 'rgba(255,255,255,0.08)' }
                      }
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div className="flex-1 min-w-36">
                <p className="text-xs text-white/40 mb-1.5 uppercase tracking-wider">Categoría</p>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="input-modern w-full px-3 py-1.5 text-xs capitalize"
                >
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="flex-1 min-w-36">
                <p className="text-xs text-white/40 mb-1.5 uppercase tracking-wider">Fecha límite</p>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="input-modern w-full px-3 py-1.5 text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end mt-3">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="text-xs text-white/30 hover:text-white/60 transition-colors px-3 py-1"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
