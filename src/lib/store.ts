import { create } from 'zustand';

interface JourneyState {
  currentChapter: number;
  progress: number;
  interactionData: Record<string, unknown>;
  setChapter: (chapter: number) => void;
  setProgress: (progress: number) => void;
  updateInteraction: (key: string, value: unknown) => void;
}

export const useJourneyStore = create<JourneyState>((set) => ({
  currentChapter: 1,
  progress: 0,
  interactionData: {},
  setChapter: (chapter) => set({ currentChapter: chapter }),
  setProgress: (progress) => set({ progress }),
  updateInteraction: (key, value) => 
    set((state) => ({ 
      interactionData: { ...state.interactionData, [key]: value } 
    })),
}));
