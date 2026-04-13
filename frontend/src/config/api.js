const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API = {
  chat: `${BASE_URL}/api/chat`,
  leads: `${BASE_URL}/api/leads`,
  auth: {
    login: `${BASE_URL}/api/auth/login`,
    verify: `${BASE_URL}/api/auth/verify`,
  },
};
