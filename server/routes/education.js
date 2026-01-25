import express from 'express';
import { getAllEducation } from '../controllers/educationController.js';

const router = express.Router();

router.get('/', getAllEducation);

export default router;
