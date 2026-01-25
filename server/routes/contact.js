import express from 'express';
import { body } from 'express-validator';
import { submitContact } from '../controllers/contactController.js';

const router = express.Router();

router.post('/',
    [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('message').trim().notEmpty().withMessage('Message is required')
    ],
    submitContact
);

export default router;
