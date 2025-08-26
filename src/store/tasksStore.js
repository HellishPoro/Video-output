import { create } from 'zustand';
import { mockTasks } from '../data/mockTasks';

export const useTasksStore = create((set) => ({
  tasks: [],
  loading: false,
  error: null,
  
  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set({ tasks: mockTasks, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));