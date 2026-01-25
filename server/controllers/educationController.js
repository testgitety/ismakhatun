import pool from '../config/database.js';

export const getAllEducation = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM education ORDER BY created_at ASC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching education:', error);
        res.status(500).json({ error: 'Failed to fetch education data' });
    }
};
