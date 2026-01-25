import { useState, useEffect } from 'react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const excludedRepos = ['jessyteixeira-qa', 'jessyteixeira-qa.github.io', 'jessicaferreirateixeira-blip', 'qa-automation-hub', 'mit-license'];

    useEffect(() => {
        const fetchGitHubProjects = async () => {
            try {
                const response = await fetch('https://api.github.com/users/testgitety/repos?sort=updated&per_page=100');

                if (!response.ok) {
                    throw new Error(`GitHub API Error: ${response.status}`);
                }

                let data = await response.json();

                // Filter and sort projects
                data = data
                    .filter(project => !excludedRepos.includes(project.name.toLowerCase()) && !project.fork)
                    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

                setProjects(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchGitHubProjects();
    }, []);

    const getLanguageColor = (language) => {
        const colors = {
            'JavaScript': '#f1e05a',
            'TypeScript': '#2b7489',
            'HTML': '#e34c26',
            'CSS': '#563d7c',
            'Python': '#3572A5',
            'Java': '#b07219',
            'C++': '#f34b7d',
            'C#': '#178600',
            'PHP': '#4F5D95',
            'Ruby': '#701516',
            'Go': '#00ADD8',
            'Rust': '#dea584',
            'Swift': '#ffac45',
            'Kotlin': '#F18E33',
            'Dart': '#00B4AB',
        };
        return colors[language] || '#cccccc';
    };

    if (loading) {
        return (
            <section id="projects" className="py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">Projects</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Check out my public projects on GitHub</p>
                <div className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-primary" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <p className="text-gray-600 dark:text-gray-400">Loading projects...</p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="projects" className="py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">Projects</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Check out my public projects on GitHub</p>
                <div className="text-center text-red-500">
                    <p className="text-xl mb-4">⚠️ Could not load projects</p>
                    <p className="text-sm mb-4">{error}</p>
                    <a
                        href="https://github.com/testgitety"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                        View GitHub Profile
                    </a>
                </div>
            </section>
        );
    }

    return (
        <section id="github-projects" className="py-16 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">Projects</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                Check out my public projects on GitHub
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-card hover:shadow-card-hover dark:hover:shadow-glow transition-all duration-300 hover:-translate-y-2 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-indigo-50 dark:bg-white/5 p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                            </svg>
                            <div className="flex gap-3">
                                <a
                                    href={project.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-500 hover:text-primary transition-colors"
                                    aria-label="View on GitHub"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                </a>
                                {project.homepage && (
                                    <a
                                        href={project.homepage}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-500 hover:text-primary transition-colors"
                                        aria-label="View demo"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                                            <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 flex-grow text-center">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{project.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-4">
                                {project.description || 'No description available'}
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex flex-col items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-2">
                                <span
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: getLanguageColor(project.language) }}
                                />
                                <span>{project.language || 'Markdown'}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                </svg>
                                <span>Updated {new Date(project.updated_at).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
