import pool from '../config/database.js';

export const getAllContent = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM content ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching content:', error);
        res.status(500).json({ error: 'Failed to fetch content' });
    }
};
