import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

// Mock data as fallback
const MOCK_PETS = [
    {
        id: '1',
        name: 'Bella',
        species: 'DOG',
        breed: '金毛',
        age: '2岁',
        gender: 'FEMALE',
        distance: '1.2公里',
        location: '上海 · 静安',
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAmXhbHKAVyDD2Q2vWQeVXcrWHpxFfLcogr34aeoOGTU5H_iAhk2Rm3z5JWr6Zl9AzU3w4LHWLF-cm0K2qn6lMIrw4zCzOGtM-Y3yFbfERhy1BNn_KCfNtmQ9_5-C4eP3Mv9WHAhhMUmUqwufbQ4I1dCFy6coUA3Ni87BdePFP6cvvJe6w2YW9yC8c6d65XQo9FjS0VZ98mZq3_LzlIBL1Js-vwdma5o5RIfpee6KdUmMmlgEe8KZWz9NQ7iJUa5hmE4UB4oY42i0k'
        ],
        status: 'searching'
    },
    {
        id: '2',
        name: 'Max',
        species: 'DOG',
        breed: '柯基',
        age: '4岁',
        images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAkTuno2kMhlx1WfyV2rj3XaifBfeuZ_1RvfKR08EPd0_Tavv4kobOzce4pgdsqvi3TsIpOBHreKtqBV-Lt4GappTHL2MrR8-utMsUHopKOTeofdAHr2KQuORZaeZkkvcfAvJl5QfeWZlojhXG7F-ljlnmE2oXqExSF2LkOdmc6h11e15bTbeq0TQ48b8HKWc5rarXjFC336m4gqIbSQPx2lu2CUajgoyAkRGzltc55sQrcgsz7WBj8R5MYhdvTGb7GtOjsdnnWryU'],
        status: 'searching'
    }
];

export const getPets = async (req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from('pets')
            .select(`
                *,
                rescuer:rescuer_id(*)
            `);

        if (error) {
            console.error('Fetching from Supabase failed:', error.message);
            return res.status(500).json({ error: error.message });
        }

        // Map database result to frontend structure if necessary (Supabase JSON join returns nested object)
        // Frontend expects 'rescuer' object, which Supabase returns correctly with the alias.
        // However, we might need to conform 'posted_at' to 'postedAt' or 'rescuer.created_at' to 'postedAt'
        const formattedData = data?.map(pet => ({
            ...pet,
            rescuer: pet.rescuer ? {
                ...pet.rescuer,
                avatar: pet.rescuer.avatar_url, // map avatar_url to avatar
                postedAt: new Date(pet.created_at).toLocaleDateString() // simpler date
            } : null
        }));

        res.json(formattedData);
    } catch (err) {
        console.error('Error fetching pets:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const getPetById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const { data, error } = await supabase
            .from('pets')
            .select(`
                *,
                rescuer:rescuer_id(*)
            `)
            .eq('id', id)
            .single();

        if (error || !data) {
            console.error('Pet not found or error:', error?.message);
            return res.status(404).json({ message: 'Pet not found' });
        }

        // Transform data to match frontend Type
        const formattedPet = {
            ...data,
            rescuer: data.rescuer ? {
                ...data.rescuer,
                avatar: data.rescuer.avatar_url,
                postedAt: new Date(data.created_at).toLocaleDateString()
            } : {
                name: 'Unknown Rescuer',
                avatar: '',
                postedAt: ''
            }
        };

        res.json(formattedPet);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const createPet = async (req: Request, res: Response) => {
    const petData = req.body;

    // TODO: Add validation

    const { data, error } = await supabase
        .from('pets')
        .insert([petData])
        .select();

    if (error) {
        return res.status(400).json({ error: error.message });
    }

    res.status(201).json(data);
};
