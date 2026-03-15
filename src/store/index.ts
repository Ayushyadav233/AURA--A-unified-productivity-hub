import { create } from 'zustand';

interface AppState {
  pendingTaskFromNews: string | null;
  setPendingTaskFromNews: (headline: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  pendingTaskFromNews: null,
  setPendingTaskFromNews: (headline) => set({ pendingTaskFromNews: headline }),
}));
