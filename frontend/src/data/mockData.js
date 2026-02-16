// Mock Data for E-Commerce App

// Default products (visible before admin adds products)
export const defaultProducts = [
  {
    _id: 'd1',
    name: 'Sample Product - Electronics',
    slug: 'sample-electronics',
    description: 'This is a sample product placeholder.',
    price: 99.99,
    originalPrice: 129.99,
    category: 'electronics',
    subcategory: 'gadgets',
    brand: 'SampleBrand',
    sku: 'SAMPLE-001',
    stock: 10,
    images: [{ url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500' }],
    rating: { average: 4.0, count: 50 },
    isActive: true,
    isFeatured: false,
    addedBy: null,
    isDefault: true
  },
  {
    _id: 'd2',
    name: 'Sample Product - Clothing',
    slug: 'sample-clothing',
    description: 'This is a sample product placeholder.',
    price: 49.99,
    originalPrice: 69.99,
    category: 'clothing',
    subcategory: 'shirts',
    brand: 'SampleBrand',
    sku: 'SAMPLE-002',
    stock: 20,
    images: [{ url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500' }],
    rating: { average: 4.2, count: 30 },
    isActive: true,
    isFeatured: false,
    addedBy: null,
    isDefault: true
  }
];

// Admin-added products (these are the products customers see)
export let mockProducts = [
  {
    _id: '1',
    name: 'Apple iPhone 15 Pro Max',
    slug: 'apple-iphone-15-pro-max',
    description: 'The iPhone 15 Pro Max features a titanium design, A17 Pro chip, and an advanced camera system with 5x optical zoom.',
    price: 1199,
    originalPrice: 1299,
    category: 'electronics',
    subcategory: 'smartphones',
    brand: 'Apple',
    sku: 'IPH-001',
    stock: 50,
    images: [{ url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500' }],
    rating: { average: 4.8, count: 1250 },
    isActive: true,
    isFeatured: true,
    addedBy: 'admin',
    createdAt: '2024-01-15T00:00:00Z'
  },
  {
    _id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    description: 'Experience the Galaxy S24 Ultra with its stunning display, powerful processor, and revolutionary AI features.',
    price: 1299,
    originalPrice: 1399,
    category: 'electronics',
    subcategory: 'smartphones',
    brand: 'Samsung',
    sku: 'SGS-001',
    stock: 45,
    images: [{ url: 'https://images.unsplash.com/photo-1701191036707-11d2728f5d2c?w=500' }],
    rating: { average: 4.7, count: 980 },
    isActive: true,
    isFeatured: true,
    addedBy: 'admin',
    createdAt: '2024-01-16T00:00:00Z'
  },
  {
    _id: '3',
    name: 'MacBook Pro 14" M3 Max',
    slug: 'macbook-pro-14-m3-max',
    description: 'The most powerful MacBook Pro ever with M3 Max chip, stunning Liquid Retina XDR display.',
    price: 3199,
    originalPrice: 3499,
    category: 'electronics',
    subcategory: 'laptops',
    brand: 'Apple',
    sku: 'MBP-001',
    stock: 25,
    images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=500' }],
    rating: { average: 4.9, count: 650 },
    isActive: true,
    isFeatured: true,
    addedBy: 'admin',
    createdAt: '2024-01-17T00:00:00Z'
  }
];

// Get all products that are added by admin (visible in store)
export const getAdminProducts = () => mockProducts.filter(p => p.addedBy === 'admin');

// Add a new product (called by admin)
export const addProduct = (product) => {
  const newProduct = {
    ...product,
    _id: Date.now().toString(),
    addedBy: 'admin',
    createdAt: new Date().toISOString()
  };
  mockProducts = [newProduct, ...mockProducts];
  return newProduct;
};

// Update a product
export const updateProduct = (id, data) => {
  const index = mockProducts.findIndex(p => p._id === id);
  if (index !== -1) {
    mockProducts[index] = { ...mockProducts[index], ...data };
    return mockProducts[index];
  }
  return null;
};

// Delete a product
export const deleteProduct = (id) => {
  mockProducts = mockProducts.filter(p => p._id !== id);
  return true;
};

export const mockUsers = [
  {
    _id: '1',
    name: 'Admin User',
    email: 'admin@ecommerce.com',
    password: 'admin123',
    role: 'admin',
    avatar: '',
    phone: '123-456-7890',
    addresses: [],
    wishlist: [],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    _id: '2',
    name: 'Demo User',
    email: 'user@demo.com',
    password: 'user123',
    role: 'user',
    avatar: '',
    phone: '098-765-4321',
    addresses: [],
    wishlist: [],
    isActive: true,
    createdAt: '2024-01-15T00:00:00Z'
  }
];

export const mockOrders = [];

export const categories = [
  { id: 'all', name: 'All', count: 3 },
  { id: 'electronics', name: 'Electronics', count: 3 },
  { id: 'clothing', name: 'Clothing', count: 0 },
  { id: 'home-garden', name: 'Home & Garden', count: 0 },
  { id: 'sports-outdoors', name: 'Sports & Outdoors', count: 0 },
  { id: 'books', name: 'Books', count: 0 }
];
