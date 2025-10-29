import { useState } from 'react'
import { Draggable } from '@hello-pangea/dnd'

export function TaskPreview({ task, index, onSave, onDelete }) {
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

  const id = String(task.id || task._id)

  return (
    <Draggable draggableId={id} index={index} isDragDisabled={isEdit}>
      {(provided, snapshot) => {
        const draggableProps = isEdit ? {} : { ...provided.draggableProps, ...provided.dragHandleProps }
        return (
          <li
            ref={provided.innerRef}
            {...draggableProps}
          >
            {isEdit ? (
              <>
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
                <button className="preview-btn" onClick={handleSave}>Save</button>
                <button className="preview-btn" onClick={() => setIsEdit(false)}>Cancel</button>
              </>
            ) : (
              <>
                <span>
                  {task.title} — {task.status}
                </span>
                <button className="preview-btn" onClick={() => setIsEdit(true)}>Edit</button>
                <button className="preview-btn" onClick={() => onDelete(id)}>Delete</button>
              </>
            )}
          </li>
        )
      }}
    </Draggable>
  )
}