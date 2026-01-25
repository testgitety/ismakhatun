import { useState, useEffect } from 'react';
import { projectsAPI } from '../utils/api';

const ProfessionalProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await projectsAPI.getAll();
                setProjects(response.data);
            } catch (error) {
                console.error('Error fetching professional projects:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    if (loading) {
        return (
            <section id="professional-projects" className="py-16 px-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900/50">
                <div className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <p className="text-gray-600 dark:text-gray-400">Loading professional projects...</p>
                </div>
            </section>
        );
    }

    return (
        <section id="projects" className="py-16 px-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900/50">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">
                Professional Projects
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                Enterprise-level banking and compliance platforms I've contributed to
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-card hover:shadow-card-hover dark:hover:shadow-glow transition-all duration-300 hover:-translate-y-2 p-6 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white text-2xl rounded-xl shadow-lg">
                                {project.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.name}</h3>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                            {project.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                            {project.tags && project.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1.5 text-xs font-semibold bg-gradient-to-r from-primary/10 to-secondary/10 text-primary dark:text-secondary border border-primary/20 dark:border-secondary/20 rounded-lg hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProfessionalProjects;
