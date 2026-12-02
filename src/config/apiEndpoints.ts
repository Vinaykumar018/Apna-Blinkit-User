export const API_ENDPOINTS = {
  health: '/health',
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    me: '/auth/me',
  },
  categories: '/categories',
  vendors: '/vendors',
  products: '/products',
  cart: '/cart',
  orders: '/orders',
} as const;
