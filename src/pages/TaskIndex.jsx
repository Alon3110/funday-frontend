import { useEffect, useState } from 'react'
import { taskService } from '../services/tasks/task.service.remote.js'
import { TaskFilter } from '../components/TaskFilter.jsx'
import { DragDropContext } from '@hello-pangea/dnd'
import { TaskList } from '../components/TaskList.jsx'

const STATUSES = ['pending', 'in-progress', 'done']
const titlesByStatus = {
  'pending': 'Pending',
  'in-progress': 'In-progress',
  'done': 'Done',
}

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

  async function handleDragEnd(result) {
    const { destination, source, draggableId } = result
    if (!destination) return
    if (destination.droppableId === source.droppableId && destination.index === source.index) return

    const id = String(draggableId)
    const task = tasks.find(t => String(t.id || t._id) === id)
    if (!task) return

    if (source.droppableId !== destination.droppableId) {
      await onSave({ ...task, status: destination.droppableId })
    }

    await loadTasks(filterBy)
  }

  return (
    <section className="index-container">

      <header className="index-header">
        
        <h2 >Tasks</h2>
        
        <TaskFilter
          filterBy={filterBy}
          onChange={onFilterChange}
          onClear={onFilterClear}
        />
      </header>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="list-container">
          {STATUSES.map(st => (
            <TaskList
              key={st}
              columnId={st}
              title={titlesByStatus[st]}
              tasks={tasks.filter(t => (t.status || 'pending') === st)}
              onSave={onSave}
              onDelete={onDelete}
            />
          ))}
          <form className="add-task-line" onSubmit={onAdd}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="New task title"
              style={{ flex: 1 }}
            />
            <button className="add-btn">Add</button>
          </form>
        </div>
      </DragDropContext>
    </section>
  )
}