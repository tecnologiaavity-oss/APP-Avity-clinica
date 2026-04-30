import axios from 'axios';

// Usando a porta 3335 (igual ao backend)
const API_URL = 'http://192.168.0.78:3335/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;