import { create } from 'zustand';
import { RouterItem } from '../types';
import { api } from '../api/client';

interface RouterState {
  routers: RouterItem[];
  selectedRouterId?: string;
  fetchRouters: () => Promise<void>;
  selectRouter: (id: string) => void;
}

export const useRouterStore = create<RouterState>((set) => ({
  routers: [],
  selectedRouterId: undefined,
  fetchRouters: async () => {
    const { data } = await api.get('/routers');
    set({ routers: data, selectedRouterId: data?.[0]?._id });
  },
  selectRouter: (id) => set({ selectedRouterId: id }),
}));
