import Axios from 'axios'

// Use Vite env (set in .env.local)
const BASE_URL = (import.meta.env?.VITE_API_BASE || 'http://localhost:8000').replace(/\/$/, '')

// Single Axios instance
const axios = Axios.create({
  withCredentials: false,
  headers: { 'Content-Type': 'application/json' },
})

// Centralized HTTP API
export const httpService = {
  get(endpoint, params) {
    return ajax(endpoint, 'GET', null, params)
  },
  post(endpoint, data) {
    return ajax(endpoint, 'POST', data)
  },
  put(endpoint, data) {
    return ajax(endpoint, 'PUT', data)
  },
  delete(endpoint, data) {
    return ajax(endpoint, 'DELETE', data)
  },
}
// Core request function
async function ajax(endpoint, method = 'GET', data = null, params = null) {
  // Normalize slashes and avoid double "//"
  const cleanEndpoint = String(endpoint || '').replace(/^\//, '')
  const url = `${BASE_URL}/${cleanEndpoint}`

  const options = { url, method, data, params }
console.log('HTTP GET', url, 'params:', params)
  try {
    const res = await axios(options)
    return res.data
  } catch (err) {
    const status = err?.response?.status
    const detail = err?.response?.data?.detail || err.message
    console.error(`[HTTP ${method}] ${url} → ${status || 'ERR'}:`, detail)

    // Optional: simple auth handling (keep for later when JWT is added)
    // if (status === 401) {
    //   sessionStorage.clear()
    //   window.location.assign('/login')
    // }

    throw err
  }
}