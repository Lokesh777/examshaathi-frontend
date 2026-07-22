import axios from 'axios';
import { authStorage } from './tokenStorage';

const BASE_URL = 'https://examshaathi-backend.onrender.com/api';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});


api.interceptors.request.use(async config => {
  const token = await authStorage.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


// AUTH APIs
export const authApi = {
  login: (data: {
    email: string;
    password: string;
  }) => {
    return api.post('/user/login', data);
  },


  register: (data: {
    name: string;
    email: string;
    password: string;
  }) => {
    return api.post('/user/register', data);
  },
};