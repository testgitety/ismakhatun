import pool from '../config/database.js';

export const getAllProjects = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM professional_projects ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching projects:', error);
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT * FROM professional_projects WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Project not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error fetching project:', error);
        res.status(500).json({ error: 'Failed to fetch project' });
    }
};

export const createProject = async (req, res) => {
    try {
        const { name, description, icon, tags } = req.body;

        // Basic validation
        if (!name || !description) {
            return res.status(400).json({ error: 'Name and description are required' });
        }

        const result = await pool.query(
            'INSERT INTO professional_projects (name, description, icon, tags) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, description, icon, tags]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error creating project:', error);
        res.status(500).json({ error: 'Failed to create project' });
    }
};
