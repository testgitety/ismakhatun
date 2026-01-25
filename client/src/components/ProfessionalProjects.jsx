const professionalProjectsData = [
    {
        id: 1,
        name: 'xSMART',
        description: 'SWIFT MX & ISO 20022 messaging platform with comprehensive compliance validation. Facilitates secure financial messaging and cross-border transactions with built-in regulatory compliance.',
        icon: '🔄',
        tags: ['SWIFT MX', 'ISO 20022', 'Compliance']
    },
    {
        id: 2,
        name: 'iQ365',
        description: 'AML & Compliance Suite featuring multiple regulatory modules for anti-money laundering, KYC, and financial crime prevention across banking operations.',
        icon: '🛡️',
        tags: ['AML', 'KYC', 'Compliance', 'RegTech']
    },
    {
        id: 3,
        name: 'nSMART',
        description: 'SWIFT messaging platform designed for treasury and cash management operations, enabling secure and efficient financial communications for corporate banking.',
        icon: '🏦',
        tags: ['SWIFT', 'Treasury', 'Cash Management']
    },
    {
        id: 4,
        name: 'nSCREEN / nOFAC',
        description: 'Automated sanction screening system for real-time transaction monitoring against global watchlists including OFAC, UN, and EU sanctions databases.',
        icon: '🔍',
        tags: ['Sanctions', 'OFAC', 'Screening', 'Watchlist']
    },
    {
        id: 5,
        name: 'nREMIT',
        description: 'Cross-border remittance and banking integration platform enabling seamless international money transfers with multi-channel banking connectivity.',
        icon: '🌐',
        tags: ['Remittance', 'Cross-border', 'Banking API']
    }
];

const ProfessionalProjects = () => {
    return (
        <section id="professional-projects" className="py-16 px-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900/50">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">
                Professional Projects
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                Enterprise-level banking and compliance platforms I've contributed to
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {professionalProjectsData.map((project) => (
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
                            {project.tags.map((tag, index) => (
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
