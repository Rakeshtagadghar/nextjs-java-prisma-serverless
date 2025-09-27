import { CreateProductRequest, Product, UpdateProductRequest } from '@/types/product';
import axios from 'axios';

// Since we're using Next.js API routes, we don't need a separate API base URL
const api = axios.create({
  baseURL: '', // API routes are relative to the Next.js app
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productApi = {
  // Get all products with optional search query
  getAll: async (query?: string): Promise<Product[]> => {
    const response = await api.get('/api/products', {
      params: query ? { q: query } : undefined,
    });
    return response.data;
  },

  // Get a single product by ID
  getById: async (id: number): Promise<Product> => {
    const response = await api.get(`/api/products/${id}`);
    return response.data;
  },

  // Create a new product
  create: async (product: CreateProductRequest): Promise<Product> => {
    const response = await api.post('/api/products', product);
    return response.data;
  },

  // Update an existing product
  update: async (id: number, product: UpdateProductRequest): Promise<Product> => {
    const response = await api.put(`/api/products/${id}`, product);
    return response.data;
  },

  // Delete a product
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/products/${id}`);
  },
};