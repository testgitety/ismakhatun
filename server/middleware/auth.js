export const requireAdmin = (req, res, next) => {
    const key = req.headers["x-admin-key"];
    const adminKey = process.env.ADMIN_KEY || 'admin123';

    if (!key || key !== adminKey) {
        return res.status(401).json({ error: 'Unauthorized: Invalid Admin Key' });
    }
    next();
};
