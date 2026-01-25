const skillsData = [
    {
        category: 'Testing',
        icon: '🧪',
        items: ['Manual Testing', 'Automated Testing', 'Regression', 'Smoke', 'E2E', 'JMeter (Load Testing)']
    },
    {
        category: 'Automation',
        icon: '⚙️',
        items: ['Cypress', 'Playwright']
    },
    {
        category: 'API',
        icon: '🔌',
        items: ['Postman', 'REST API Testing']
    },
    {
        category: 'Tools',
        icon: '🛠️',
        items: ['Git', 'GitHub', 'CI/CD']
    },
    {
        category: 'Languages',
        icon: '💻',
        items: ['Java', 'JavaScript', 'Python (Basic)', 'ExtJS', 'HTML', 'CSS']
    },
    {
        category: 'Methodologies',
        icon: '📋',
        items: ['Agile', 'Scrum', 'SDLC', 'STLC']
    },
    {
        category: 'SQA Engineering',
        icon: '✅',
        items: ['Test Strategy', 'Test Planning', 'Defect Management', 'Test Case Design', 'Quality Metrics', 'Team Leadership']
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-16 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">
                Technical Skills
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                Core technical skills focused on software quality and test automation
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skillsData.map((skill, index) => (
                    <div
                        key={index}
                        className="relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-card hover:shadow-card-hover dark:hover:shadow-glow transition-all duration-300 hover:-translate-y-2 p-6 overflow-hidden group"
                    >
                        {/* Top border gradient - shows on hover */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Header */}
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-11 h-11 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white text-xl rounded-xl shadow-lg">
                                {skill.icon}
                            </div>
                            <h3 className="text-lg font-bold gradient-text">{skill.category}</h3>
                        </div>

                        {/* Skill Items */}
                        <div className="flex flex-wrap gap-3">
                            {skill.items.map((item, itemIndex) => (
                                <span
                                    key={itemIndex}
                                    className="px-3 py-2 text-sm font-semibold bg-secondary/5 dark:bg-secondary/10 text-secondary border border-secondary/10 dark:border-secondary/20 rounded-lg hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white hover:scale-105 transition-all duration-200 cursor-default"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
