import { create } from 'zustand';
import { getBrands } from '../lib/data/brands';
import type { Brand } from '../types/brand';

type BrandState = {
  brands: Brand[];
  selectedBrandId: string | null;
  setSelectedBrand: (id: string | null) => void;
  selectedBrand: () => Brand | null;
};

const useBrandStore = create<BrandState>((set, get) => {
  // API Readiness: Fetch brands from service layer
  const initialBrands = getBrands();

  return {
    brands: initialBrands,
    selectedBrandId: initialBrands[0]?.id ?? null,
    setSelectedBrand: (id: string | null) => set({ selectedBrandId: id }),
    selectedBrand: () => {
      const id = get().selectedBrandId;
      return (get().brands.find(b => b.id === id) ?? null);
    }
  };
});

export default useBrandStore;
