import { useEffect, useState } from 'react'
import { taskService } from '../services/tasks'

export function TaskIndex() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    try {
      const data = await taskService.query()
      setTasks(data)
    } catch (err) {
      console.error('Failed to load tasks', err)
    }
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