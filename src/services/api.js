import axios from 'axios';
import { products, categories, users, orders, cartItems } from '../data/mockData';

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Mock API responses (will be replaced with actual Spring Boot endpoints)
const mockApiCall = (data, delay = 500) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data }), delay);
  });
};

// Product API endpoints
export const productAPI = {
  // GET /api/products - Fetch all products
  getAllProducts: async (params = {}) => {
    try {
      // In production: return api.get('/api/products', { params });
      let filteredProducts = [...products];
      
      if (params.category) {
        filteredProducts = filteredProducts.filter(p => p.categoryId === parseInt(params.category));
      }
      
      if (params.search) {
        filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(params.search.toLowerCase()) ||
          p.description.toLowerCase().includes(params.search.toLowerCase())
        );
      }
      
      if (params.sortBy) {
        filteredProducts.sort((a, b) => {
          switch (params.sortBy) {
            case 'price_asc':
              return a.price - b.price;
            case 'price_desc':
              return b.price - a.price;
            case 'rating':
              return b.rating - a.rating;
            case 'name':
              return a.name.localeCompare(b.name);
            default:
              return 0;
          }
        });
      }
      
      return mockApiCall(filteredProducts);
    } catch (error) {
      throw new Error('Failed to fetch products');
    }
  },

  // GET /api/products/{id} - Fetch product by ID
  getProductById: async (id) => {
    try {
      // In production: return api.get(`/api/products/${id}`);
      const product = products.find(p => p.id === parseInt(id));
      if (!product) throw new Error('Product not found');
      return mockApiCall(product);
    } catch (error) {
      throw new Error('Failed to fetch product');
    }
  },

  // GET /api/products/featured - Fetch featured products
  getFeaturedProducts: async () => {
    try {
      // In production: return api.get('/api/products/featured');
      const featuredProducts = products.filter(p => p.featured);
      return mockApiCall(featuredProducts);
    } catch (error) {
      throw new Error('Failed to fetch featured products');
    }
  },

  // POST /api/products - Create new product (Admin only)
  createProduct: async (productData) => {
    try {
      // In production: return api.post('/api/products', productData);
      const newProduct = { ...productData, id: Date.now() };
      return mockApiCall(newProduct);
    } catch (error) {
      throw new Error('Failed to create product');
    }
  },

  // PUT /api/products/{id} - Update product (Admin only)
  updateProduct: async (id, productData) => {
    try {
      // In production: return api.put(`/api/products/${id}`, productData);
      const updatedProduct = { ...productData, id: parseInt(id) };
      return mockApiCall(updatedProduct);
    } catch (error) {
      throw new Error('Failed to update product');
    }
  },

  // DELETE /api/products/{id} - Delete product (Admin only)
  deleteProduct: async (id) => {
    try {
      // In production: return api.delete(`/api/products/${id}`);
      return mockApiCall({ message: 'Product deleted successfully' });
    } catch (error) {
      throw new Error('Failed to delete product');
    }
  }
};

// Category API endpoints
export const categoryAPI = {
  // GET /api/categories - Fetch all categories
  getAllCategories: async () => {
    try {
      // In production: return api.get('/api/categories');
      return mockApiCall(categories);
    } catch (error) {
      throw new Error('Failed to fetch categories');
    }
  },

  // GET /api/categories/{id} - Fetch category by ID
  getCategoryById: async (id) => {
    try {
      // In production: return api.get(`/api/categories/${id}`);
      const category = categories.find(c => c.id === parseInt(id));
      if (!category) throw new Error('Category not found');
      return mockApiCall(category);
    } catch (error) {
      throw new Error('Failed to fetch category');
    }
  }
};

// Cart API endpoints
export const cartAPI = {
  // GET /api/cart - Fetch user's cart
  getCart: async () => {
    try {
      // In production: return api.get('/api/cart');
      const cartWithProducts = cartItems.map(item => ({
        ...item,
        product: products.find(p => p.id === item.productId)
      }));
      return mockApiCall(cartWithProducts);
    } catch (error) {
      throw new Error('Failed to fetch cart');
    }
  },

  // POST /api/cart/add - Add item to cart
  addToCart: async (productId, quantity = 1) => {
    try {
      // In production: return api.post('/api/cart/add', { productId, quantity });
      const cartItem = { productId, quantity };
      return mockApiCall(cartItem);
    } catch (error) {
      throw new Error('Failed to add item to cart');
    }
  },

  // PUT /api/cart/update - Update cart item quantity
  updateCartItem: async (productId, quantity) => {
    try {
      // In production: return api.put('/api/cart/update', { productId, quantity });
      const cartItem = { productId, quantity };
      return mockApiCall(cartItem);
    } catch (error) {
      throw new Error('Failed to update cart item');
    }
  },

  // DELETE /api/cart/remove/{productId} - Remove item from cart
  removeFromCart: async (productId) => {
    try {
      // In production: return api.delete(`/api/cart/remove/${productId}`);
      return mockApiCall({ message: 'Item removed from cart' });
    } catch (error) {
      throw new Error('Failed to remove item from cart');
    }
  },

  // DELETE /api/cart/clear - Clear entire cart
  clearCart: async () => {
    try {
      // In production: return api.delete('/api/cart/clear');
      return mockApiCall({ message: 'Cart cleared' });
    } catch (error) {
      throw new Error('Failed to clear cart');
    }
  }
};

// Order API endpoints
export const orderAPI = {
  // GET /api/orders - Fetch user's orders
  getUserOrders: async () => {
    try {
      // In production: return api.get('/api/orders');
      const userOrders = orders.map(order => ({
        ...order,
        items: order.items.map(item => ({
          ...item,
          product: products.find(p => p.id === item.productId)
        }))
      }));
      return mockApiCall(userOrders);
    } catch (error) {
      throw new Error('Failed to fetch orders');
    }
  },

  // GET /api/orders/{id} - Fetch order by ID
  getOrderById: async (id) => {
    try {
      // In production: return api.get(`/api/orders/${id}`);
      const order = orders.find(o => o.id === id);
      if (!order) throw new Error('Order not found');
      
      const orderWithProducts = {
        ...order,
        items: order.items.map(item => ({
          ...item,
          product: products.find(p => p.id === item.productId)
        }))
      };
      return mockApiCall(orderWithProducts);
    } catch (error) {
      throw new Error('Failed to fetch order');
    }
  },

  // POST /api/orders - Create new order
  createOrder: async (orderData) => {
    try {
      // In production: return api.post('/api/orders', orderData);
      const newOrder = {
        ...orderData,
        id: `ORD-${Date.now()}`,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      return mockApiCall(newOrder);
    } catch (error) {
      throw new Error('Failed to create order');
    }
  },

  // GET /api/orders/admin - Fetch all orders (Admin only)
  getAllOrders: async () => {
    try {
      // In production: return api.get('/api/orders/admin');
      const allOrders = orders.map(order => ({
        ...order,
        items: order.items.map(item => ({
          ...item,
          product: products.find(p => p.id === item.productId)
        }))
      }));
      return mockApiCall(allOrders);
    } catch (error) {
      throw new Error('Failed to fetch all orders');
    }
  },

  // PUT /api/orders/{id}/status - Update order status (Admin only)
  updateOrderStatus: async (id, status) => {
    try {
      // In production: return api.put(`/api/orders/${id}/status`, { status });
      return mockApiCall({ id, status, updatedAt: new Date().toISOString() });
    } catch (error) {
      throw new Error('Failed to update order status');
    }
  }
};

// Authentication API endpoints
export const authAPI = {
  // POST /api/auth/login - User login
  login: async (email, password) => {
    try {
      // In production: return api.post('/api/auth/login', { email, password });
      const user = users.find(u => u.email === email);
      if (!user) throw new Error('Invalid credentials');
      
      const token = 'mock-jwt-token-' + Date.now();
      const response = {
        token,
        user: { ...user, password: undefined },
        expiresIn: 3600
      };
      return mockApiCall(response);
    } catch (error) {
      throw new Error('Login failed');
    }
  },

  // POST /api/auth/register - User registration
  register: async (userData) => {
    try {
      // In production: return api.post('/api/auth/register', userData);
      const newUser = {
        ...userData,
        id: Date.now(),
        role: 'user',
        createdAt: new Date().toISOString()
      };
      const token = 'mock-jwt-token-' + Date.now();
      const response = {
        token,
        user: { ...newUser, password: undefined },
        expiresIn: 3600
      };
      return mockApiCall(response);
    } catch (error) {
      throw new Error('Registration failed');
    }
  },

  // POST /api/auth/logout - User logout
  logout: async () => {
    try {
      // In production: return api.post('/api/auth/logout');
      return mockApiCall({ message: 'Logged out successfully' });
    } catch (error) {
      throw new Error('Logout failed');
    }
  },

  // GET /api/auth/me - Get current user
  getCurrentUser: async () => {
    try {
      // In production: return api.get('/api/auth/me');
      const user = users[0]; // Mock current user
      return mockApiCall({ ...user, password: undefined });
    } catch (error) {
      throw new Error('Failed to fetch user data');
    }
  },

  // PUT /api/auth/profile - Update user profile
  updateProfile: async (userData) => {
    try {
      // In production: return api.put('/api/auth/profile', userData);
      const updatedUser = { ...userData, updatedAt: new Date().toISOString() };
      return mockApiCall({ ...updatedUser, password: undefined });
    } catch (error) {
      throw new Error('Failed to update profile');
    }
  }
};

// Combined API service export
export const apiService = {
  // Product methods
  getProducts: productAPI.getAllProducts,
  getProductById: productAPI.getProductById,
  getFeaturedProducts: productAPI.getFeaturedProducts,
  createProduct: productAPI.createProduct,
  updateProduct: productAPI.updateProduct,
  deleteProduct: productAPI.deleteProduct,
  
  // Category methods
  getCategories: categoryAPI.getAllCategories,
  getCategoryById: categoryAPI.getCategoryById,
  
  // Cart methods
  getCart: cartAPI.getCart,
  addToCart: cartAPI.addToCart,
  updateCartItem: cartAPI.updateCartItem,
  removeFromCart: cartAPI.removeFromCart,
  clearCart: cartAPI.clearCart,
  
  // Order methods
  getOrders: orderAPI.getUserOrders,
  getOrderById: orderAPI.getOrderById,
  createOrder: orderAPI.createOrder,
  getAllOrders: orderAPI.getAllOrders,
  updateOrderStatus: orderAPI.updateOrderStatus,
  
  // Auth methods
  login: authAPI.login,
  register: authAPI.register,
  logout: authAPI.logout,
  getCurrentUser: authAPI.getCurrentUser,
  updateProfile: authAPI.updateProfile
};

export default api;