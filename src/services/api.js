import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 15000,
})

export function fetchProducts() {
  return api.get('/products')
}

export function sendOrder(payload) {
  return axios.post('https://httpbin.org/post', payload)
}
