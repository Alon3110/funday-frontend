
import { storageService } from '../async-storage.service.js'
import { makeId } from '../util.service.js'

const STORAGE_KEY = 'task'
seed()

export const taskService = {
  query,
  getById,
  save,
  remove
}

// List with optional filters: { txt, status }
async function query(filterBy = {}) {
  let tasks = await storageService.query(STORAGE_KEY)
  const { txt = '', status = '' } = filterBy

  if (txt) {
    const rgx = new RegExp(txt, 'i')
    tasks = tasks.filter(t => rgx.test(t.title) || rgx.test(t.description))
  }
  if (status) {
    tasks = tasks.filter(t => t.status === status)
  }

  return tasks
}

function getById(taskId) {
  return storageService.get(STORAGE_KEY, taskId)
}

async function save(task) {
  if (task._id) {
    // update
    return storageService.put(STORAGE_KEY, {
      ...task,
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'pending',
      created_at: task.created_at || new Date().toISOString()
    })
  }
  // create
  const newTask = {
    _id: makeId(),
    title: task.title || '',
    description: task.description || '',
    status: task.status || 'pending', // 'pending' | 'in-progress' | 'done'
    created_at: task.created_at || new Date().toISOString()
  }
  return storageService.post(STORAGE_KEY, newTask)
}

async function remove(taskId) {
  return storageService.remove(STORAGE_KEY, taskId)
}

// Seed a few demo tasks for local development
function seed() {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY))
  if (existing?.length) return

  const demo = [
    { _id: makeId(), title: 'Set up FastAPI', description: 'Project bootstrap', status: 'done',        created_at: new Date().toISOString() },
    { _id: makeId(), title: 'Wire React services', description: 'http + task service', status: 'in-progress', created_at: new Date().toISOString() },
    { _id: makeId(), title: 'Connect Mongo', description: 'Motor + Pydantic', status: 'pending',  created_at: new Date().toISOString() }
  ]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(demo))
}