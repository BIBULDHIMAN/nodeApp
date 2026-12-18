import { Router } from 'express';
import {
  getAllUserDetails,
  getUserById,
  getUserDetailsById,
  getUsers,
} from '../controllers/user.controller.js';

const router = Router();

router.get('/', getUsers);
router.get('/details', getAllUserDetails);
router.get('/:id/details', getUserDetailsById);
router.get('/:id', getUserById);

export default router;
