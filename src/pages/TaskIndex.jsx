import { useEffect, useState } from 'react'
import { taskService } from '../services/tasks/task.service.remote.js'
import { TaskFilter } from '../components/TaskFilter.jsx'
import { TaskPreview } from '../components/TaskPreview.jsx'

export function TaskIndex() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [filterBy, setFilterBy] = useState({ txt: '', status: '' })

  async function onSave(updated) {
    // PUT (has id) or POST (no id) via service
    await taskService.save(updated)
    await loadTasks(filterBy)
  }
  
  async function onDelete(id) {
    await taskService.remove(id)
    setTasks(prev => prev.filter(t => (t.id || t._id) !== id))
  }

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
      loadTasks(filterBy)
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

      <ul style={{ paddingLeft: 16 }}>
        {tasks.map((t) => (
          <TaskPreview
            key={t.id || t._id}
            task={t}
            onSave={onSave}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  )
}