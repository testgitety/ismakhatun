const TestPlans = () => {
    return (
        <section id="test-plans" className="py-16 px-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900/50">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">
                Test Plans & Automation
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                Test documentation and automated test suites
            </p>

            <div className="flex justify-center">
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-card hover:shadow-card-hover dark:hover:shadow-glow transition-all duration-300 hover:-translate-y-2 p-8 max-w-md flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white text-4xl rounded-2xl shadow-lg mb-6">
                        🤖
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        QA Automation Hub
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                        Playwright E2E Test Suite (JavaScript)
                    </p>
                    <span className="inline-block px-4 py-1.5 text-xs font-bold text-accent bg-accent/10 rounded-lg mb-6">
                        GitHub
                    </span>

                    {/* Button */}
                    <a
                        href="https://github.com/testgitety/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                        View Repository
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                            <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TestPlans;
