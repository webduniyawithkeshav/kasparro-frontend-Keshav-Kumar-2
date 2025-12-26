import brandsData from '../../data/brands.json';
import type { Brand } from '../../types/brand';

/**
 * Mocks an API call to fetch available workspaces/brands.
 * In a real application, this would fetch from an endpoint like /api/workspaces
 */
export function getBrands(): Brand[] {
    // Simulate API response
    // Note: Keeping synchronous to match current store initialization.
    // TODO: Refactor to returning Promise<Brand[]> when API is ready.
    return brandsData as Brand[];
}

export function getBrandById(id: string): Brand | undefined {
    return getBrands().find(b => b.id === id);
}
