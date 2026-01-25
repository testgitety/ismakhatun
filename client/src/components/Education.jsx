const educationData = [
    {
        id: 1,
        degree: 'Master of Science in GIS for Environment and Development',
        institution: 'Jahangirnagar University',
        description: 'Geographic Information Systems, environmental analysis, spatial data management, and sustainable development.',
        startDate: 'May 2024',
        endDate: 'Present',
        inProgress: true,
        location: 'Dhaka, Bangladesh',
        icon: '🎓'
    },
    {
        id: 2,
        degree: 'Bachelor in Computer Science & Engineering',
        institution: 'Green University of Bangladesh',
        description: 'Software development, algorithms, data structures, database management, and software engineering principles.',
        startDate: 'Jul 2016',
        endDate: 'Jan 2024',
        inProgress: false,
        location: 'Dhaka, Bangladesh',
        icon: '💻'
    },
    {
        id: 3,
        degree: 'Diploma in Computer Technology',
        institution: 'Rajshahi Polytechnic Institute',
        description: 'Computer hardware, networking, programming fundamentals, and technical support skills.',
        startDate: 'Aug 2008',
        endDate: 'Mar 2013',
        inProgress: false,
        location: 'Rajshahi, Bangladesh',
        icon: '📜'
    }
];

const Education = () => {
    return (
        <section id="education" className="py-16 px-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900/50">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">
                Education & Courses
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                My academic and professional journey
            </p>

            <div className="space-y-6 max-w-4xl mx-auto">
                {educationData.map((edu) => (
                    <div
                        key={edu.id}
                        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-card hover:shadow-card-hover dark:hover:shadow-glow transition-all duration-300 hover:-translate-y-1 p-6 flex gap-6"
                    >
                        {/* Icon */}
                        <div className="flex-shrink-0">
                            <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white text-3xl rounded-xl shadow-lg">
                                {edu.icon}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                {edu.degree}
                            </h3>
                            <p className="text-primary dark:text-secondary font-semibold mb-3">
                                {edu.institution}
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                                {edu.description}
                            </p>

                            {/* Footer Info */}
                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                                <span className="flex items-center gap-2">
                                    {edu.inProgress ? (
                                        <>
                                            <svg className="w-5 h-5 text-green-500 animate-spin" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                                            </svg>
                                            <span className="font-medium">In Progress • {edu.startDate} - {edu.endDate}</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="font-medium">Completed • {edu.startDate} - {edu.endDate}</span>
                                        </>
                                    )}
                                </span>
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    <span>{edu.location}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;
