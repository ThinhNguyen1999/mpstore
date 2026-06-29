import api from './api';
import { demoProducts, isDemoMode } from './demoData';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  rating?: number;
}

export interface PaginationData {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface ProductResponse {
  products: Product[];
  pagination: PaginationData;
}

const getDemoProducts = (page: number, limit: number, category: string, search: string): ProductResponse => {
  const query = search.trim().toLocaleLowerCase('vi-VN');
  const filtered = demoProducts.filter((product) =>
    (!category || product.category === category) &&
    (!query || `${product.name} ${product.description}`.toLocaleLowerCase('vi-VN').includes(query))
  );
  const start = (page - 1) * limit;

  return {
    products: filtered.slice(start, start + limit),
    pagination: { page, limit, total: filtered.length, pages: Math.max(1, Math.ceil(filtered.length / limit)) }
  };
};

export const productService = {
  // Get all products
  getProducts: async (page = 1, limit = 12, category = '', search = '') => {
    if (isDemoMode) {
      return getDemoProducts(page, limit, category, search);
    }

    try {
      const response = await api.get<ProductResponse>('/products', {
        params: { page, limit, category, search }
      });
      return response.data;
    } catch {
      return getDemoProducts(page, limit, category, search);
    }
  },

  // Get product by ID
  getProductById: async (id: string) => {
    if (isDemoMode) {
      const product = demoProducts.find((item) => item._id === id);
      if (!product) throw new Error('Product not found');
      return product;
    }

    try {
      const response = await api.get<Product>(`/products/${id}`);
      return response.data;
    } catch {
      const product = demoProducts.find((item) => item._id === id);
      if (!product) throw new Error('Product not found');
      return product;
    }
  },

  // Get categories
  getCategories: async () => {
    if (isDemoMode) {
      return Array.from(new Set(demoProducts.map((product) => product.category)));
    }

    try {
      const response = await api.get<{ categories: string[] }>('/products/categories/list');
      return response.data.categories;
    } catch {
      return Array.from(new Set(demoProducts.map((product) => product.category)));
    }
  }
};
