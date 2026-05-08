import { useState } from 'react'

const CAT_ICONS = {
  trabajo: '💼', personal: '🌸', salud: '💪',
  estudio: '📚', finanzas: '💰', otro: '✨'
}

const PRIORITY_LABEL = { alta: '🔴 Alta', media: '🟡 Media', baja: '🔵 Baja' }
const PRIORITY_COLOR = { alta: '#ff6b6b', media: '#feca57', baja: '#48dbfb' }

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const [showActions, setShowActions] = useState(false)

  const handleEdit = () => {
    if (editText.trim() && editText !== task.text) {
      onEdit(task.id, editText.trim())
    }
    setEditing(false)
  }

  const isOverdue = !task.done && task.date && new Date(task.date + 'T00:00:00') < new Date(new Date().toDateString())

  return (
    <div
      className={`task-item glass rounded-2xl p-4 mb-3 border transition-all duration-200 group
        ${task.done ? 'task-done border-white/5' : 'border-white/10 hover:border-white/20'}
      `}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <div className="mt-0.5">
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => onToggle(task.id)}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {editing ? (
            <input
              autoFocus
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onBlur={handleEdit}
              onKeyDown={e => { if (e.key === 'Enter') handleEdit(); if (e.key === 'Escape') setEditing(false) }}
              className="input-modern w-full px-2 py-1 text-sm"
            />
          ) : (
            <p
              className={`task-text text-sm leading-relaxed cursor-pointer ${task.done ? '' : 'text-white'}`}
              onDoubleClick={() => !task.done && setEditing(true)}
              title="Doble clic para editar"
            >
              {task.text}
            </p>
          )}

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {/* Category */}
            <span className={`tag-pill border cat-${task.category}`}>
              {CAT_ICONS[task.category]} {task.category}
            </span>

            {/* Priority dot */}
            <span
              className="flex items-center gap-1 text-xs font-medium"
              style={{ color: PRIORITY_COLOR[task.priority] }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: PRIORITY_COLOR[task.priority] }} />
              {task.priority}
            </span>

            {/* Date */}
            {task.date && (
              <span className={`text-xs flex items-center gap-1 ${isOverdue ? 'text-red-400' : 'text-white/30'}`}>
                {isOverdue ? '⚠️' : '📅'}
                {new Date(task.date + 'T00:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-1 transition-opacity duration-200 ${showActions ? 'opacity-100' : 'opacity-0'}`}>
          {!task.done && (
            <button
              onClick={() => setEditing(true)}
              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white/70 transition-all text-xs"
              title="Editar"
            >
              ✏️
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center text-white/40 hover:text-red-400 transition-all text-xs"
            title="Eliminar"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}

export default function TaskList({ tasks, onToggle, onDelete, onEdit, filter }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="text-5xl mb-4">
          {filter === 'completadas' ? '🎉' : '✨'}
        </div>
        <p className="font-display text-lg text-white/40 font-medium">
          {filter === 'completadas' ? '¡Sin tareas completadas aún!' : 'Sin tareas aquí'}
        </p>
        <p className="text-sm text-white/25 mt-1">
          {filter === 'completadas' ? 'Completa algunas tareas para verlas aquí' : 'Agrega una tarea arriba para empezar'}
        </p>
      </div>
    )
  }

  // Group by done/pending
  const pending = tasks.filter(t => !t.done)
  const done = tasks.filter(t => t.done)

  return (
    <div className="animate-fade-in">
      {pending.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Pendientes · {pending.length}
          </p>
          {pending.map(task => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </div>
      )}

      {done.length > 0 && (
        <div className="mt-6">
          <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Completadas · {done.length}
          </p>
          {done.map(task => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  )
}
