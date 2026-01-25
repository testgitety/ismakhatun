-- Portfolio Database Schema for Render PostgreSQL

-- Professional Projects Table
CREATE TABLE IF NOT EXISTS professional_projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Education Table
CREATE TABLE IF NOT EXISTS education (
    id SERIAL PRIMARY KEY,
    degree VARCHAR(255) NOT NULL,
    institution VARCHAR(255) NOT NULL,
    description TEXT,
    start_date VARCHAR(50),
    end_date VARCHAR(50),
    in_progress BOOLEAN DEFAULT FALSE,
    location VARCHAR(255),
    icon VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Content/Documents Table
CREATE TABLE IF NOT EXISTS content (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    file_path VARCHAR(255),
    content_type VARCHAR(50),
    created_date VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(64),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE
);

-- Clear existing data (optional - remove if you want to keep data)
TRUNCATE TABLE professional_projects, education, content RESTART IDENTITY CASCADE;

-- Insert sample professional projects data
INSERT INTO professional_projects (name, description, icon, tags) VALUES
('xSMART', 'SWIFT MX & ISO 20022 messaging platform with comprehensive compliance validation. Facilitates secure financial messaging and cross-border transactions with built-in regulatory compliance.', '🔄', ARRAY['SWIFT MX', 'ISO 20022', 'Compliance']),
('iQ365', 'AML & Compliance Suite featuring multiple regulatory modules for anti-money laundering, KYC, and financial crime prevention across banking operations.', '🛡️', ARRAY['AML', 'KYC', 'Compliance', 'RegTech']),
('nSMART', 'SWIFT messaging platform designed for treasury and cash management operations, enabling secure and efficient financial communications for corporate banking.', '🏦', ARRAY['SWIFT', 'Treasury', 'Cash Management']),
('nSCREEN / nOFAC', 'Automated sanction screening system for real-time transaction monitoring against global watchlists including OFAC, UN, and EU sanctions databases.', '🔍', ARRAY['Sanctions', 'OFAC', 'Screening', 'Watchlist']),
('nREMIT', 'Cross-border remittance and banking integration platform enabling seamless international money transfers with multi-channel banking connectivity.', '🌐', ARRAY['Remittance', 'Cross-border', 'Banking API'])
ON CONFLICT DO NOTHING;

-- Insert sample education data
INSERT INTO education (degree, institution, description, start_date, end_date, in_progress, location, icon) VALUES
('Master of Science in GIS for Environment and Development', 'Jahangirnagar University', 'Geographic Information Systems, environmental analysis, spatial data management, and sustainable development.', 'May 2024', 'Present', true, 'Dhaka, Bangladesh', '🎓'),
('Bachelor in Computer Science & Engineering', 'Green University of Bangladesh', 'Software development, algorithms, data structures, database management, and software engineering principles.', 'Jul 2016', 'Jan 2024', false, 'Dhaka, Bangladesh', '💻'),
('Diploma in Computer Technology', 'Rajshahi Polytechnic Institute', 'Computer hardware, networking, programming fundamentals, and technical support skills.', 'Aug 2008', 'Mar 2013', false, 'Rajshahi, Bangladesh', '📜')
ON CONFLICT DO NOTHING;

-- Insert sample content data
INSERT INTO content (title, description, file_path, content_type, created_date) VALUES
('QA Engineering Guide', 'Original PDF Guide: The complete guide to Quality Assurance.', '/conteudo_criado/Quality_Assurance_The_complete_guide.pdf', 'PDF', '2025')
ON CONFLICT DO NOTHING;

-- Verify data was inserted
SELECT 'Professional Projects:' as table_name, COUNT(*) as record_count FROM professional_projects
UNION ALL
SELECT 'Education:', COUNT(*) FROM education
UNION ALL
SELECT 'Content:', COUNT(*) FROM content;
