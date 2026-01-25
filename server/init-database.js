import pool from './config/database.js';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function initializeDatabase() {
    try {
        console.log('🔄 Connecting to database...');

        // Test connection
        const testResult = await pool.query('SELECT NOW()');
        console.log('✅ Database connection successful!');
        console.log('📅 Server time:', testResult.rows[0].now);

        // Read and execute schema
        console.log('\n🔄 Reading schema file...');
        const schemaPath = join(__dirname, 'models', 'init-render-db.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        console.log('🔄 Executing schema...');
        await pool.query(schema);

        console.log('\n✅ Database initialized successfully!');

        // Verify data
        console.log('\n📊 Verifying inserted data:');
        const projectsCount = await pool.query('SELECT COUNT(*) FROM professional_projects');
        const educationCount = await pool.query('SELECT COUNT(*) FROM education');
        const contentCount = await pool.query('SELECT COUNT(*) FROM content');

        console.log(`   - Professional Projects: ${projectsCount.rows[0].count}`);
        console.log(`   - Education Records: ${educationCount.rows[0].count}`);
        console.log(`   - Content Items: ${contentCount.rows[0].count}`);

        console.log('\n🎉 All done! Your database is ready.');

    } catch (error) {
        console.error('\n❌ Error initializing database:', error.message);
        console.error('Details:', error);
    } finally {
        await pool.end();
        process.exit(0);
    }
}

initializeDatabase();
