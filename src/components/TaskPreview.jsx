import { useState } from 'react'

export function TaskPreview({ task, onSave, onDelete }) {
  const [isEdit, setIsEdit] = useState(false)
  const [form, setForm] = useState({
    title: task.title || '',
    status: task.status || 'pending',
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSave() {
    await onSave({ ...task, ...form })
    setIsEdit(false)
  }

  const id = task.id || task._id

  if (isEdit) {
    return (
      <li style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          style={{ flex: 1 }}
        />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In-progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={handleSave}>Save</button>
        <button onClick={() => setIsEdit(false)}>Cancel</button>
      </li>
    )
  }

  return (
    <li style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
      <span style={{ flex: 1 }}>
        {task.title} — {task.status}
      </span>
      <button onClick={() => setIsEdit(true)}>Edit</button>
      <button onClick={() => onDelete(id)}>Delete</button>
    </li>
  )
}