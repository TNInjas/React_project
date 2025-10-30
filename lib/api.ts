import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem('user_id')
  if (userId) {
    config.headers['X-User-ID'] = userId
  }
  return config
})

export const chatAPI = {
  getSessions: () => api.get('/chat/sessions'),
  
  createSession: (title: string) => 
    api.post('/chat/sessions', { title }),
  
  getMessages: (sessionId: string) => 
    api.get(`/chat/messages/${sessionId}`),
  
  sendMessage: (sessionId: string, message: string) =>
    api.post('/chat/send', { session_id: sessionId, message }),
}

export default api
