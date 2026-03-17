import axios from 'axios';

const API_BASE_URL = 'http://localhost:9000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Lost & Found API calls
export const lostFoundApi = {
  // Get all items
  getAllItems: async () => {
    try {
      const response = await api.get('/lostfound');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get single item
  getItemById: async (id) => {
    try {
      const response = await api.get(`/lostfound/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new item
  createItem: async (itemData) => {
    try {
      const response = await api.post('/lostfound', itemData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update item
  updateItem: async (id, itemData) => {
    try {
      const response = await api.put(`/lostfound/${id}`, itemData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete item
  deleteItem: async (id) => {
    try {
      const response = await api.delete(`/lostfound/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default api;
