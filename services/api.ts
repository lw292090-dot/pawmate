import { Pet } from '../types';
import { MOCK_PETS } from '../constants';

const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Fetch all pets from the backend
 */
export const fetchPets = async (): Promise<Pet[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/pets`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.warn('Failed to fetch pets from API, falling back to mock data:', error);
        return MOCK_PETS;
    }
};

/**
 * Fetch a single pet by ID
 */
export const fetchPetById = async (id: string): Promise<Pet | undefined> => {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/${id}`);
        if (!response.ok) {
            if (response.status === 404) return undefined;
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.warn(`Failed to fetch pet ${id} from API, falling back to mock data`, error);
        return MOCK_PETS.find(p => p.id === id);
    }
};
