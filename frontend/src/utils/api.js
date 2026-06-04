import axios from 'axios'

// In dev, empty baseURL uses the Vite proxy (see vite.config.js). Set VITE_API_URL for production or a remote API.
const fromEnv = (import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '')
const baseURL = fromEnv || (import.meta.env.DEV ? '' : 'http://127.0.0.1:8000')

const API = axios.create({
  baseURL,
  timeout: 120000,
  headers: { 'Content-Type': 'application/json' },
})

export const generateBlog = (data) => API.post('/api/generate/blog', data)
export const generateSocial = (data) => API.post('/api/generate/social', data)
export const generateProduct = (data) => API.post('/api/generate/product', data)
export const generateImage = (data) => API.post('/api/generate/image', data)
export const generateIdeas = (data) => API.post('/api/generate/ideas', data)
export const checkHealth = () => API.get('/health')

export default API
