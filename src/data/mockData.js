// Mock data for the e-commerce store

export const categories = [
  { id: 1, name: 'Electronics', slug: 'electronics', image: '/api/placeholder/300/200' },
  { id: 2, name: 'Clothing', slug: 'clothing', image: '/api/placeholder/300/200' },
  { id: 3, name: 'Home & Garden', slug: 'home-garden', image: '/api/placeholder/300/200' },
  { id: 4, name: 'Sports', slug: 'sports', image: '/api/placeholder/300/200' },
  { id: 5, name: 'Books', slug: 'books', image: '/api/placeholder/300/200' },
  { id: 6, name: 'Beauty', slug: 'beauty', image: '/api/placeholder/300/200' }
];

export const products = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    originalPrice: 249.99,
    category: 'Electronics',
    categoryId: 1,
    image: '/images/headphones.svg',
    images: ['/images/headphones.svg', '/images/headphones.svg', '/images/headphones.svg'],
    rating: 4.5,
    reviews: 128,
    inStock: true,
    stock: 25,
    featured: true,
    tags: ['wireless', 'bluetooth', 'headphones', 'audio']
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with heart rate monitor, GPS, and 7-day battery life.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    categoryId: 1,
    image: '/images/smartwatch.svg',
    images: ['/images/smartwatch.svg', '/images/smartwatch.svg'],
    rating: 4.7,
    reviews: 89,
    inStock: true,
    stock: 15,
    featured: true,
    tags: ['smartwatch', 'fitness', 'health', 'gps']
  },
  {
    id: 3,
    name: 'Premium Cotton T-Shirt',
    description: 'Soft, comfortable 100% organic cotton t-shirt available in multiple colors.',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Clothing',
    categoryId: 2,
    image: '/images/tshirt.svg',
    images: ['/images/tshirt.svg', '/images/tshirt.svg'],
    rating: 4.3,
    reviews: 256,
    inStock: true,
    stock: 50,
    featured: false,
    tags: ['cotton', 'tshirt', 'organic', 'comfortable']
  },
  {
    id: 4,
    name: 'Ergonomic Office Chair',
    description: 'Professional ergonomic office chair with lumbar support and adjustable height.',
    price: 449.99,
    originalPrice: 599.99,
    category: 'Home & Garden',
    categoryId: 3,
    image: '/images/office-chair.svg',
    images: ['/images/office-chair.svg', '/images/office-chair.svg'],
    rating: 4.6,
    reviews: 67,
    inStock: true,
    stock: 8,
    featured: true,
    tags: ['office', 'chair', 'ergonomic', 'furniture']
  },
  {
    id: 5,
    name: 'Yoga Mat Pro',
    description: 'Non-slip premium yoga mat with extra cushioning and carrying strap.',
    price: 79.99,
    originalPrice: 99.99,
    category: 'Sports',
    categoryId: 4,
    image: '/images/yoga-mat.svg',
    images: ['/images/yoga-mat.svg'],
    rating: 4.4,
    reviews: 143,
    inStock: true,
    stock: 30,
    featured: false,
    tags: ['yoga', 'fitness', 'mat', 'exercise']
  },
  {
    id: 6,
    name: 'JavaScript: The Complete Guide',
    description: 'Comprehensive guide to modern JavaScript programming with practical examples.',
    price: 49.99,
    originalPrice: 69.99,
    category: 'Books',
    categoryId: 5,
    image: '/images/javascript-book.svg',
    images: ['/images/javascript-book.svg'],
    rating: 4.8,
    reviews: 312,
    inStock: true,
    stock: 100,
    featured: false,
    tags: ['javascript', 'programming', 'web development', 'coding']
  },
  {
    id: 7,
    name: 'Organic Face Moisturizer',
    description: 'Natural organic face moisturizer with SPF 30 protection and anti-aging properties.',
    price: 34.99,
    originalPrice: 44.99,
    category: 'Beauty',
    categoryId: 6,
    image: '/images/moisturizer.svg',
    images: ['/images/moisturizer.svg', '/images/moisturizer.svg'],
    rating: 4.2,
    reviews: 89,
    inStock: true,
    stock: 45,
    featured: false,
    tags: ['skincare', 'organic', 'moisturizer', 'spf']
  },
  {
    id: 8,
    name: 'Wireless Gaming Mouse',
    description: 'High-precision wireless gaming mouse with RGB lighting and programmable buttons.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Electronics',
    categoryId: 1,
    image: '/images/gaming-mouse.svg',
    images: ['/images/gaming-mouse.svg', '/images/gaming-mouse.svg'],
    rating: 4.5,
    reviews: 178,
    inStock: true,
    stock: 22,
    featured: true,
    tags: ['gaming', 'mouse', 'wireless', 'rgb']
  }
];

export const users = [
  {
    id: 1,
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    avatar: '/api/placeholder/100/100',
    phone: '+1 (555) 123-4567',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    email: 'admin@minecom.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    avatar: '/api/placeholder/100/100',
    phone: '+1 (555) 987-6543',
    address: {
      street: '456 Admin Ave',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA'
    },
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const orders = [
  {
    id: 'ORD-001',
    userId: 1,
    items: [
      { productId: 1, quantity: 1, price: 199.99 },
      { productId: 3, quantity: 2, price: 29.99 }
    ],
    total: 259.97,
    status: 'delivered',
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'credit_card',
    createdAt: '2024-01-20T14:30:00Z',
    deliveredAt: '2024-01-25T16:45:00Z'
  },
  {
    id: 'ORD-002',
    userId: 1,
    items: [
      { productId: 2, quantity: 1, price: 299.99 },
      { productId: 5, quantity: 1, price: 79.99 }
    ],
    total: 379.98,
    status: 'pending',
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'paypal',
    createdAt: '2024-01-28T09:15:00Z'
  },
  {
    id: 'ORD-003',
    userId: 1,
    items: [
      { productId: 4, quantity: 1, price: 449.99 }
    ],
    total: 449.99,
    status: 'shipped',
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'credit_card',
    createdAt: '2024-01-30T11:20:00Z',
    shippedAt: '2024-02-01T08:30:00Z'
  }
];

export const cartItems = [
  { productId: 1, quantity: 1 },
  { productId: 3, quantity: 2 }
];

// Helper functions
export const getProductById = (id) => products.find(product => product.id === parseInt(id));
export const getProductsByCategory = (categoryId) => products.filter(product => product.categoryId === parseInt(categoryId));
export const getFeaturedProducts = () => products.filter(product => product.featured);
export const getCategoryById = (id) => categories.find(category => category.id === parseInt(id));
export const getUserById = (id) => users.find(user => user.id === parseInt(id));
export const getOrdersByUserId = (userId) => orders.filter(order => order.userId === parseInt(userId));