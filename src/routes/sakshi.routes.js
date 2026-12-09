import { Router } from 'express';
import { getSakshiPage, getSurprisePage } from '../controllers/sakshi.controller.js';

const router = Router();

router.get('/', getSakshiPage);
router.get('/surprise', getSurprisePage);

export default router;
