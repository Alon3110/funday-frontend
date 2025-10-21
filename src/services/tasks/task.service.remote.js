import { httpService } from '../http.service.js'

export const taskService = {
    query,
    getById,
    save,
    remove,
}

const BASE = 'tasks'

async function query(filterBy) {
   return httpService.get(BASE, filterBy)
}

function getById(taskId) {
    return httpService.get(`${BASE}/${taskId}`)
}

async function remove(taskId) {
    return httpService.delete(`${BASE}/${taskId}`)
}
async function save(task) {
    var savedTask
    if (task._id) {
        savedTask = await httpService.put(`${BASE}/${task._id}`, task)
    } else {
        savedTask = await httpService.post(BASE, task)
    }
    return savedTask
}