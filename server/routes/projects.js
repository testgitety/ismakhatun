import express from 'express';
import { getAllProjects, getProjectById, createProject } from '../controllers/projectsController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', requireAdmin, createProject);
router.get('/', getAllProjects);
router.get('/:id', getProjectById);

export default router;
