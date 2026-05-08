export default function Header({ search, setSearch, sortBy, setSortBy, onMenuClick }) {
  const today = new Date().toLocaleDateString('es-CO', {
    weekday: 'long', day: 'numeric', month: 'long'
  })

  return (
    <header className="sticky top-0 z-10 glass border-b border-white/8 px-4 md:px-8 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          {/* Hamburger mobile */}
          <button
            onClick={onMenuClick}
            className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl glass"
          >
            <span className="block w-4 h-0.5 bg-white/60" />
            <span className="block w-4 h-0.5 bg-white/60" />
            <span className="block w-3 h-0.5 bg-white/60" />
          </button>

          <div className="flex-1">
            <h2 className="font-display text-xl font-semibold text-white leading-none">
              Mi espacio
            </h2>
            <p className="text-xs text-white/40 mt-0.5 capitalize">{today}</p>
          </div>
        </div>

        <div className="flex gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar tareas..."
              className="input-modern w-full pl-9 pr-4 py-2.5 text-sm"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="input-modern px-3 py-2.5 text-sm text-white/70 cursor-pointer"
          >
            <option value="recientes">Recientes</option>
            <option value="fecha">Por fecha</option>
            <option value="prioridad">Prioridad</option>
          </select>
        </div>
      </div>
    </header>
  )
}
