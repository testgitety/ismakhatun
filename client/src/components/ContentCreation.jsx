const ContentCreation = () => {
    return (
        <section id="content-creation" className="py-16 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-2 gradient-text">
                Created Content
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                eBooks, PDFs, and materials sharing QA knowledge
            </p>

            <div className="flex justify-center">
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-card hover:shadow-card-hover dark:hover:shadow-glow transition-all duration-300 hover:-translate-y-2 hover:border-primary p-8 max-w-md flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white text-4xl rounded-2xl shadow-lg mb-6">
                        📄
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        QA Engineering Guide
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Original PDF Guide: The complete guide to Quality Assurance.
                    </p>

                    {/* Meta */}
                    <div className="flex gap-4 mb-6 text-sm font-bold">
                        <span className="px-3 py-1 text-accent bg-accent/10 rounded-lg">PDF</span>
                        <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                            </svg>
                            2025
                        </span>
                    </div>

                    {/* Button */}
                    <a
                        href="/conteudo_criado/Quality_Assurance_The_complete_guide.pdf"
                        download
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                        Download
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ContentCreation;
