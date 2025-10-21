const { DEV, VITE_LOCAL } = import.meta.env

import { makeLorem } from '../util.service.js'

// Keep filenames for now; each file exports `taskService`
import { taskService as remote } from './task.service.remote.js'
import { taskService as local } from './task.service.local.js'

console.log('Task service - VITE_LOCAL:', VITE_LOCAL, 'Type:', typeof VITE_LOCAL)

export function getEmptyTask() {
  return {
    _id: '',
    title: makeLorem(3),
    description: '',
    status: 'pending', // 'pending' | 'in-progress' | 'done'
    created_at: new Date().toISOString(),
  }
}

export function getDefaultFilter() {
  return {
    txt: '',
    status: '', // optional filter by status
  }
}

// Toggle local/remote via env (default: remote)
const service = (VITE_LOCAL === 'true') ? local : remote
console.log('Using task service:', service === local ? 'LOCAL' : 'REMOTE')

export const taskService = { getEmptyTask, getDefaultFilter, ...service }

if (DEV) window.taskService = taskService
