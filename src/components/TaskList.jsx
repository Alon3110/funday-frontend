import { Droppable } from '@hello-pangea/dnd'
import { TaskPreview } from './TaskPreview'

export function TaskList({ columnId, title, tasks, onSave, onDelete }) {
  return (
    <div className="taskList">
      <h3 >{title}</h3>
      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <ul
            ref={provided.innerRef}
            {...provided.droppableProps}
            
          >
            {tasks.map((t, idx) => (
              <TaskPreview
                key={t.id || t._id}
                task={t}
                index={idx}      
                onSave={onSave}
                onDelete={onDelete}
              />
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </div>
  )
}