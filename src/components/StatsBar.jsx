export default function StatsBar({ stats }) {
  const percent = stats.total ? Math.round((stats.done / stats.total) * 100) : 0

  return (
    <div className="mt-6 mb-5">
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-white/40 uppercase tracking-widest font-semibold">Progreso del día</p>
            <p className="font-display text-2xl font-semibold text-white mt-0.5">
              {stats.done}<span className="text-white/30 text-lg font-normal">/{stats.total}</span>
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-display font-bold"
              style={{ background: 'linear-gradient(135deg,#ff6b6b,#feca57)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {percent}%
            </div>
            <p className="text-xs text-white/30">completado</p>
          </div>
        </div>

        <div className="progress-bar mb-4">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <p className="text-lg font-display font-semibold text-white">{stats.pending}</p>
            <p className="text-xs text-white/40 mt-0.5">Pendientes</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <p className="text-lg font-display font-semibold" style={{color:'#48dbfb'}}>{stats.done}</p>
            <p className="text-xs text-white/40 mt-0.5">Listas</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <p className="text-lg font-display font-semibold" style={{color:'#ff6b6b'}}>{stats.alta}</p>
            <p className="text-xs text-white/40 mt-0.5">Alta prioridad</p>
          </div>
        </div>
      </div>
    </div>
  )
}
