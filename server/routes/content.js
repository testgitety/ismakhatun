import express from 'express';
import { getAllContent } from '../controllers/contentController.js';

const router = express.Router();

router.get('/', getAllContent);

export default router;
