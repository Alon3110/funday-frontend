const { DEV, VITE_LOCAL } = import.meta.env

import { makeLorem } from '../util.service.js'

export function getEmptyTask() {
  return {
    _id: '',
    title: makeLorem(3),
    description: '',
    status: 'pending',
    created_at: new Date().toISOString(),
  }
}

export function getDefaultFilter() {
  return {
    txt: '',
    status: '',
  }
}

// ⚠️ Dynamic import so Vite loads ONLY the selected service
let taskService
if (VITE_LOCAL === 'true') {
  taskService = (await import('./task.service.local.js')).taskService
  console.log('Using task service: LOCAL')
} else {
  taskService = (await import('./task.service.remote.js')).taskService
  console.log('Using task service: REMOTE')
}

export { taskService }

if (DEV) window.taskService = taskService