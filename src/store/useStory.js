import { create } from 'zustand';
// phase: loading -> entrance -> museum -> corridor -> proposal -> celebration
export const useStory = create((set, get) => ({
  phase: 'loading',
  fading: false,
  entering: false,
  galleryIndex: 0,
  active: null, // { g, i } the photo/card currently opened
  noCount: 0,
  corridorStep: -1,
  doorsOpen: false,
  webglError: false,
  setGallery: (galleryIndex) => set({ galleryIndex, active: null }),
  setActive: (active) => set({ active }),
  bumpNo: () => set((s) => ({ noCount: s.noCount + 1 })),
  // Cinematic scene change: fade out -> swap phase -> fade in
  go: (phase, ms = 900) => {
    if (get().fading) return;
    set({ fading: true });
    setTimeout(() => {
      const reset = phase === 'entrance' ? { noCount: 0, galleryIndex: 0 } : {};
      set({ phase, fading: false, active: null, entering: false, corridorStep: -1, doorsOpen: false, ...reset });
    }, ms);
  },
}));
