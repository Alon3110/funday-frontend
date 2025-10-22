import { useEffect, useState } from 'react'
import { taskService } from '../services/tasks'
import { TaskFilter } from '../components/TaskFilter'

export function TaskIndex() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [filterBy, setFilterBy] = useState({ txt: '', status: '' })

  useEffect(() => {
    loadTasks(filterBy)
  }, [filterBy])

  async function loadTasks(currFilter) {
    console.log('TaskIndex → calling service with:', currFilter)
    const data = await taskService.query(currFilter)
    setTasks(data)
  }

  function onFilterChange(partial) {
    setFilterBy(prev => ({ ...prev, ...partial }))
  }
  function onFilterClear() {
    setFilterBy({ txt: '', status: '' })
  }

  async function onAdd(ev) {
    ev.preventDefault()
    if (!title.trim()) return
    try {
      await taskService.save({
        title,
        description: '',
        status: 'pending',
        created_at: new Date().toISOString(),
      })
      setTitle('')
      loadTasks()
    } catch (err) {
      console.error('Failed to add task', err)
    }
  }


  return (
    <section style={{ maxWidth: 480, margin: '2rem auto' }}>
      <h2>Tasks</h2>

      <TaskFilter
        filterBy={filterBy}
        onChange={onFilterChange}
        onClear={onFilterClear}
      />
      <form onSubmit={onAdd} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task title"
          style={{ flex: 1 }}
        />
        <button>Add</button>
      </form>

      <ul>
        {tasks.map((t) => (
          <li key={t._id || t.id}>{t.title} — {t.status}</li>
        ))}
      </ul>
    </section>
  )
}