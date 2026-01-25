import pool from '../config/database.js';
import { validationResult } from 'express-validator';

export const submitContact = async (req, res) => {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { name, email, message } = req.body;
        const ip_address = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].slice(0, 64);
        const user_agent = (req.headers['user-agent'] || '').slice(0, 512);

        const result = await pool.query(
            'INSERT INTO contact_messages (name, email, message, ip_address, user_agent) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, email, message, ip_address, user_agent]
        );

        res.status(201).json({
            success: true,
            message: 'Message received successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error saving contact message:', error);
        res.status(500).json({ error: 'Failed to save message' });
    }
};

export const getMessages = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM contact_messages ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
};
