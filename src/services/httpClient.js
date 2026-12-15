import axios from 'axios'

// Every future API call (products, auth, orders) goes through this one client.
// While VITE_API_BASE_URL is empty the app uses mock data instead (see Phase 2/3 services).
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export const isMockMode = !import.meta.env.VITE_API_BASE_URL
