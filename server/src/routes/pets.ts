import { Router } from 'express';
import { getPets, getPetById, createPet } from '../controllers/petsController';

const router = Router();

router.get('/', getPets);
router.get('/:id', getPetById);
router.post('/', createPet);

export default router;
