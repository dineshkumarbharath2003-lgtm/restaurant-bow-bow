import { create } from 'zustand';

interface AdminState {
  adminInfo: { _id: string; email: string; token: string } | null;
  setAdminInfo: (info: { _id: string; email: string; token: string }) => void;
  logout: () => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  adminInfo: localStorage.getItem('adminInfo') 
    ? JSON.parse(localStorage.getItem('adminInfo') as string) 
    : null,
  setAdminInfo: (info) => {
    localStorage.setItem('adminInfo', JSON.stringify(info));
    set({ adminInfo: info });
  },
  logout: () => {
    localStorage.removeItem('adminInfo');
    set({ adminInfo: null });
  }
}));
