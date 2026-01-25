import express from 'express';
import { body } from 'express-validator';
import { submitContact, getMessages } from '../controllers/contactController.js';
import { requireAdmin } from '../middleware/auth.js';
import rateLimit from 'express-rate-limit';

const contactLimiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 20, // limit each IP to 20 requests per windowMs
    message: { error: 'Too many messages from this IP, please try again after 5 minutes' }
});

const router = express.Router();

router.get('/', requireAdmin, getMessages);

router.post('/',
    contactLimiter,
    [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('message').trim().notEmpty().withMessage('Message is required')
    ],
    submitContact
);

export default router;
