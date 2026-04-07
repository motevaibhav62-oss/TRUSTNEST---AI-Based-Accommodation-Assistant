import { create } from 'zustand';

const usePropertyStore = create((set) => ({
  properties: [],
  compareList: [],
  savedProperties: [],
  
  setProperties: (properties) => set({ properties }),
  
  addToCompare: (property) => set((state) => {
    if (state.compareList.length >= 3) {
      return state;
    }
    if (state.compareList.find(p => p.id === property.id)) {
      return state;
    }
    return { compareList: [...state.compareList, property] };
  }),
  
  removeFromCompare: (propertyId) => set((state) => ({
    compareList: state.compareList.filter(p => p.id !== propertyId)
  })),
  
  clearCompare: () => set({ compareList: [] }),
  
  toggleSaved: (property) => set((state) => {
    const exists = state.savedProperties.find(p => p.id === property.id);
    if (exists) {
      return {
        savedProperties: state.savedProperties.filter(p => p.id !== property.id)
      };
    }
    return {
      savedProperties: [...state.savedProperties, property]
    };
  }),
}));

export default usePropertyStore;