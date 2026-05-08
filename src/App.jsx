import { useState, useMemo } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import TaskInput from './components/TaskInput.jsx'
import TaskList from './components/TaskList.jsx'
import StatsBar from './components/StatsBar.jsx'

const INITIAL_TASKS = [
  { id: 1, text: 'Revisar propuesta del cliente', priority: 'alta', category: 'trabajo', done: false, date: '2026-05-09', createdAt: Date.now() - 3600000 },
  { id: 2, text: 'Ir al gimnasio — cardio 30 min', priority: 'media', category: 'salud', done: true, date: '2026-05-08', createdAt: Date.now() - 7200000 },
  { id: 3, text: 'Estudiar React hooks avanzados', priority: 'alta', category: 'estudio', done: false, date: '2026-05-10', createdAt: Date.now() - 1800000 },
  { id: 4, text: 'Pagar factura del internet', priority: 'baja', category: 'finanzas', done: false, date: '2026-05-15', createdAt: Date.now() - 900000 },
  { id: 5, text: 'Llamar a mamá', priority: 'media', category: 'personal', done: false, date: '2026-05-08', createdAt: Date.now() - 600000 },
]

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [filter, setFilter] = useState('todas')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('fecha')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const addTask = (task) => {
    setTasks(prev => [{ ...task, id: Date.now(), done: false, createdAt: Date.now() }, ...prev])
  }

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const editTask = (id, newText) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t))
  }

  const filteredTasks = useMemo(() => {
    let result = [...tasks]

    // Filter by category/status
    if (filter === 'pendientes') result = result.filter(t => !t.done)
    else if (filter === 'completadas') result = result.filter(t => t.done)
    else if (['trabajo','personal','salud','estudio','finanzas','otro'].includes(filter))
      result = result.filter(t => t.category === filter)

    // Search
    if (search.trim())
      result = result.filter(t => t.text.toLowerCase().includes(search.toLowerCase()))

    // Sort
    if (sortBy === 'prioridad') {
      const order = { alta: 0, media: 1, baja: 2 }
      result.sort((a, b) => order[a.priority] - order[b.priority])
    } else if (sortBy === 'fecha') {
      result.sort((a, b) => new Date(a.date) - new Date(b.date))
    } else if (sortBy === 'recientes') {
      result.sort((a, b) => b.createdAt - a.createdAt)
    }

    return result
  }, [tasks, filter, search, sortBy])

  const stats = useMemo(() => ({
    total: tasks.length,
    done: tasks.filter(t => t.done).length,
    pending: tasks.filter(t => !t.done).length,
    alta: tasks.filter(t => t.priority === 'alta' && !t.done).length,
  }), [tasks])

  return (
    <div className="bg-mesh min-h-screen flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        filter={filter}
        setFilter={(f) => { setFilter(f); setSidebarOpen(false) }}
        tasks={tasks}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-h-screen lg:ml-64">
        <Header
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="flex-1 px-4 md:px-8 pb-8 max-w-3xl w-full mx-auto">
          <StatsBar stats={stats} />
          <TaskInput onAdd={addTask} />
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
            filter={filter}
          />
        </div>
      </main>
    </div>
  )
}
