import express from 'express';
import { createDonation } from '../controllers/donationController.js';

const router = express.Router();

router.post('/donate', createDonation);

export default router;
