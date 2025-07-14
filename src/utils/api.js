import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

// Type definitions
/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {Object} rating
 * @property {number} rating.rate
 * @property {number} rating.count
 */

// Cache for product data
const productCache = {
  /** @type {Product[] | null} */
  data: null,
  /** @type {number | null} */
  timestamp: null,
  cacheDuration: 15 * 60 * 1000, // 15 minutes in milliseconds
};

/**
 * Fetch products from API or cache
 * @returns {Promise<Product[]>}
 */
export const fetchProducts = async () => {
  // Return cached data if it exists and isn't stale
  if (productCache.data &&
      productCache.timestamp &&
      Date.now() - productCache.timestamp < productCache.cacheDuration) {
    return productCache.data;
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/products/category/women's clothing`);

    // Validate response data
    if (!Array.isArray(response.data)) {
      throw new Error('Invalid products data received');
    }

    // Update cache
    productCache.data = response.data;
    productCache.timestamp = Date.now();

    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error(error.response?.data?.message || error.message || 'Failed to fetch products');
  }
};

/**
 * Fetch a single product by ID
 * @param {number} id - Product ID
 * @returns {Promise<Product>}
 */
export const fetchProductById = async (id) => {
  if (!id || typeof id !== 'number') {
    throw new Error('Invalid product ID');
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`);

    // Validate response data
    if (!response.data || typeof response.data !== 'object') {
      throw new Error('Invalid product data received');
    }

    return response.data;
  } catch (error) {
    console.error(`Error fetching product with ID ${id}:`, error);
    throw new Error(error.response?.data?.message || error.message || `Failed to fetch product ${id}`);
  }
};

// For future API expansion
export const api = {
  products: {
    list: fetchProducts,
    get: fetchProductById,
  },
};
