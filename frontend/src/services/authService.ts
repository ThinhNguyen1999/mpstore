import api from './api';
import { isDemoMode } from './demoData';

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

const saveDemoUser = (name: string, email: string): AuthResponse => {
  const data: AuthResponse = {
    token: 'demo-token',
    user: { id: 'demo-user', name, email, role: 'user' }
  };
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
};

const loginDemoUser = (email: string, password: string): AuthResponse => {
  if (email !== 'user@mpstore.com' || password !== 'user123') {
    throw new Error('Email hoac mat khau khong dung');
  }
  return saveDemoUser('Demo User', email);
};

export const authService = {
  register: async (name: string, email: string, password: string, phone: string, address: string) => {
    if (isDemoMode) {
      return saveDemoUser(name, email);
    }

    let response;
    try {
      response = await api.post<AuthResponse>('/auth/register', {
        name,
        email,
        password,
        phone,
        address
      });
    } catch (error: any) {
      if (!error.response) return saveDemoUser(name, email);
      throw error;
    }
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  },

  login: async (email: string, password: string) => {
    if (isDemoMode) {
      return loginDemoUser(email, password);
    }

    let response;
    try {
      response = await api.post<AuthResponse>('/auth/login', { email, password });
    } catch (error: any) {
      if (!error.response) return loginDemoUser(email, password);
      throw error;
    }
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};
