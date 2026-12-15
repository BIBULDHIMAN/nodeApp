import { Router } from 'express';
import { getEveningPage, getSakshiPage, getSurprisePage } from '../controllers/sakshi.controller.js';

const router = Router();

router.get('/', getSakshiPage);
router.get('/surprise', getSurprisePage);
router.get('/evening', getEveningPage);

export default router;
