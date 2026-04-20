import { create } from 'zustand';
import axios from 'axios';

interface AppState {
  menuItems: any[];
  categories: any[];
  cmsContent: Record<string, string>;
  offers: any[];
  isLoading: boolean;
  fetchMenuItems: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchCMSContent: () => Promise<void>;
  fetchOffers: () => Promise<void>;
  fetchAllData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  menuItems: [],
  categories: [],
  cmsContent: {},
  offers: [],
  isLoading: false,

  fetchMenuItems: async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/menu');
      set({ menuItems: data });
    } catch (error) {
      console.error('Failed to fetch menu items', error);
    }
  },

  fetchCategories: async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/categories');
      set({ categories: data });
    } catch (error) {
      console.error('Failed to fetch categories', error);
    }
  },

  fetchCMSContent: async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/content');
      set({ cmsContent: data });
    } catch (error) {
      console.error('Failed to fetch CMS content', error);
    }
  },

  fetchOffers: async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/offers');
      set({ offers: data });
    } catch (error) {
      console.error('Failed to fetch offers', error);
    }
  },

  fetchAllData: async () => {
    set({ isLoading: true });
    await Promise.all([
      get().fetchCategories(),
      get().fetchMenuItems(),
      get().fetchCMSContent(),
      get().fetchOffers()
    ]);
    set({ isLoading: false });
  }
}));
