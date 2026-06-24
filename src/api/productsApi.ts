import { Product, Review } from '../types';
import { INITIAL_PRODUCTS } from '../data/mockProducts';

// Helper to get products from local storage, or initialize
const getStoredProducts = (): Product[] => {
  const stored = localStorage.getItem('sole_style_db_products');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // If the stored products list is outdated (has fewer products than INITIAL_PRODUCTS),
      // we reset it to ensure all 30 products are loaded correctly.
      if (Array.isArray(parsed) && parsed.length >= INITIAL_PRODUCTS.length) {
        return parsed;
      }
    } catch (e) {
      // fallback
    }
  }
  localStorage.setItem('sole_style_db_products', JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
};

const saveStoredProducts = (products: Product[]) => {
  localStorage.setItem('sole_style_db_products', JSON.stringify(products));
};

// Simulate network latency (e.g. 500ms) to let React Query show beautiful skeletons
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const productsApi = {
  getProducts: async (filters?: {
    brand?: string;
    category?: string;
    search?: string;
    size?: number;
    priceRange?: [number, number];
  }): Promise<Product[]> => {
    await delay(400); // simulated latency
    let list = getStoredProducts();

    if (filters) {
      if (filters.brand && filters.brand !== 'Todos') {
        list = list.filter(p => p.brand.toLowerCase() === filters.brand?.toLowerCase());
      }
      if (filters.category && filters.category !== 'Todos') {
        list = list.filter(p => p.category.toLowerCase() === filters.category?.toLowerCase());
      }
      if (filters.search) {
        const query = filters.search.toLowerCase().trim();
        list = list.filter(
          p =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
      }
      if (filters.size) {
        list = list.filter(p => p.sizes.includes(filters.size as number));
      }
      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        list = list.filter(p => p.price >= min && p.price <= max);
      }
    }
    return list;
  },

  getProductById: async (id: string): Promise<Product | null> => {
    await delay(300);
    const list = getStoredProducts();
    const prod = list.find(p => p.id === id);
    return prod || null;
  },

  addReview: async (productId: string, review: Omit<Review, 'id' | 'date'>, token: string | null): Promise<Product> => {
    await delay(500);
    if (!token) {
      throw new Error('No autorizado. Debes iniciar sesión con un token JWT válido para dejar una reseña.');
    }

    const list = getStoredProducts();
    const prodIndex = list.findIndex(p => p.id === productId);
    if (prodIndex === -1) {
      throw new Error('Producto no encontrado');
    }

    const prod = list[prodIndex];
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    const updatedReviews = [newReview, ...prod.reviews];
    const avgRating = Number(
      (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
    );

    const updatedProduct: Product = {
      ...prod,
      reviews: updatedReviews,
      reviewsCount: updatedReviews.length,
      rating: avgRating,
    };

    list[prodIndex] = updatedProduct;
    saveStoredProducts(list);
    return updatedProduct;
  },

  purchaseProducts: async (items: { productId: string; quantity: number }[]): Promise<void> => {
    await delay(1000); // high processing delay for checkout feel!
    const list = getStoredProducts();

    for (const item of items) {
      const prodIndex = list.findIndex(p => p.id === item.productId);
      if (prodIndex > -1) {
        const currentStock = list[prodIndex].stock;
        list[prodIndex].stock = Math.max(0, currentStock - item.quantity);
      }
    }

    saveStoredProducts(list);
  },
};
