import { httpService } from '../http.service.js'

export const taskService = {
    query,
    getById,
    save,
    remove,
}

const BASE = 'tasks'

async function query(filterBy = {}) {
    
    const res = await httpService.get('tasks', filterBy)
    console.log(filterBy);
    
    console.log('from service',res);
    
    return Array.isArray(res) ? res : (res?.tasks ?? [])
    // return httpService.get(BASE, filterBy)
}

function getById(taskId) {
    return httpService.get(`${BASE}/${taskId}`)
}

async function remove(taskId) {
    return httpService.delete(`${BASE}/${taskId}`)
}
async function save(task) {

  const id = task.id || task._id
  const res = id
    ? await httpService.put(`tasks/${id}`, task)
    : await httpService.post('tasks', task)
  // backend may return raw task or {task}
  return res?.task ?? res
    // var savedTask
    // if (task._id) {
    //     savedTask = await httpService.put(`${BASE}/${task._id}`, task)
    // } else {
    //     savedTask = await httpService.post(BASE, task)
    // }
    // return savedTask
}