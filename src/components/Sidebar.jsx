const CATEGORIES = [
  { id: 'trabajo',   label: 'Trabajo',   icon: '💼', color: '#54a0ff' },
  { id: 'personal',  label: 'Personal',  icon: '🌸', color: '#ff9ff3' },
  { id: 'salud',     label: 'Salud',     icon: '💪', color: '#48dbfb' },
  { id: 'estudio',   label: 'Estudio',   icon: '📚', color: '#feca57' },
  { id: 'finanzas',  label: 'Finanzas',  icon: '💰', color: '#1dd3b0' },
  { id: 'otro',      label: 'Otro',      icon: '✨', color: '#ccc' },
]

const FILTERS = [
  { id: 'todas',      label: 'Todas',      icon: '⚡' },
  { id: 'pendientes', label: 'Pendientes', icon: '🔥' },
  { id: 'completadas',label: 'Completadas',icon: '✅' },
]

export default function Sidebar({ filter, setFilter, tasks, open, onClose }) {
  const countByCategory = (cat) => tasks.filter(t => t.category === cat && !t.done).length

  return (
    <aside className={`
      fixed top-0 left-0 h-full w-64 z-30 flex flex-col
      glass border-r border-white/8
      transition-transform duration-300 ease-in-out
      ${open ? 'translate-x-0' : '-translate-x-full'}
      lg:translate-x-0
    `}>
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center text-white font-bold text-lg shadow-lg">
            T
          </div>
          <div>
            <h1 className="font-display text-lg font-semibold text-white leading-none">TaskFlow</h1>
            <p className="text-xs text-white/40 mt-0.5 font-body">Gestor de tareas</p>
          </div>
        </div>
      </div>

      {/* Main filters */}
      <div className="px-3 pt-4">
        <p className="text-xs font-semibold text-white/30 uppercase tracking-widest px-3 mb-2">Vistas</p>
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
              transition-all duration-200 mb-1
              ${filter === f.id
                ? 'bg-white/10 text-white border-l-2 border-[#ff6b6b]'
                : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }
            `}
          >
            <span className="text-base">{f.icon}</span>
            {f.label}
            <span className="ml-auto text-xs bg-white/8 px-2 py-0.5 rounded-full text-white/40">
              {f.id === 'todas' ? tasks.length
               : f.id === 'pendientes' ? tasks.filter(t => !t.done).length
               : tasks.filter(t => t.done).length}
            </span>
          </button>
        ))}
      </div>

      {/* Categories */}
      <div className="px-3 pt-4 flex-1">
        <p className="text-xs font-semibold text-white/30 uppercase tracking-widest px-3 mb-2">Categorías</p>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
              transition-all duration-200 mb-1
              ${filter === cat.id
                ? 'bg-white/10 text-white'
                : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }
            `}
          >
            <span className="text-base">{cat.icon}</span>
            {cat.label}
            {countByCategory(cat.id) > 0 && (
              <span
                className="ml-auto text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: cat.color + '25', color: cat.color }}
              >
                {countByCategory(cat.id)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/8">
        <div className="text-xs text-white/25 text-center">
          Hecho con <span className="text-[#ff6b6b]">♥</span> en React
        </div>
      </div>
    </aside>
  )
}
