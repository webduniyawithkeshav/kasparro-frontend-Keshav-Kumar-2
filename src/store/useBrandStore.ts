import { create } from 'zustand';
import brandsData from '../data/brands.json';
import type { Brand } from '../types/brand';

type BrandState = {
  brands: Brand[];
  selectedBrandId: string | null;
  setSelectedBrand: (id: string | null) => void;
  selectedBrand: () => Brand | null;
};

const useBrandStore = create<BrandState>((set, get) => ({
  brands: brandsData as Brand[],
  selectedBrandId: (brandsData as Brand[])[0]?.id ?? null,
  setSelectedBrand: (id: string | null) => set({ selectedBrandId: id }),
  selectedBrand: () => {
    const id = get().selectedBrandId;
    return (get().brands.find(b => b.id === id) ?? null);
  }
}));

export default useBrandStore;
