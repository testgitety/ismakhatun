import { useTypingEffect } from '../hooks/useTypingEffect';

const Hero = () => {
    const roles = [
        'Senior SQA Engineer',
        'Application Support Engineer',
        'Test Automation Specialist',
        'Quality Assurance Lead'
    ];

    const displayText = useTypingEffect(roles);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
            {/* Animated Gradient Background - Restored from previous version */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20" />

            {/* Animated Mesh Gradient Orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-3xl animate-float-orb-1" />
                <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-500/30 rounded-full blur-3xl animate-float-orb-2" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Column - Content */}
                <div className="text-left space-y-8">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-sm">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                        </span>
                        <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">Available for Partnership</span>
                    </div>

                    {/* Main Heading */}
                    <div className="space-y-2">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white leading-tight">
                            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500 dark:from-purple-400 dark:to-cyan-400">Mst Isma</span>
                        </h1>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-700 dark:text-gray-200">
                            SQA Engineer
                        </h2>
                    </div>

                    {/* Typing Text & Description */}
                    <div className="space-y-4 max-w-xl">
                        <p className="text-cyan-600 dark:text-cyan-400 font-mono text-lg">
                            {'>'} {displayText}<span className="animate-blink">|</span>
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                            Senior SQA Engineer & Application Support Engineer experienced in leading manual and automation testing initiatives. Proficient in test planning, defect lifecycle management, and E2E automation with Cypress and Playwright, ensuring quality alignment with Agile and SDLC processes.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 pt-4">
                        <a
                            href="#projects"
                            className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-1 transition-all duration-300"
                        >
                            View Projects
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3.5 bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-white font-bold rounded-xl hover:bg-black/5 dark:hover:bg-white/5 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300"
                        >
                            Connect Now
                        </a>
                    </div>
                </div>

                {/* Right Column - Stats Card */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-3xl blur-xl" />
                    <div className="relative bg-white/60 dark:bg-[#1e293b]/80 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-2xl">
                        <div className="flex items-center gap-2 mb-8">
                            <span className="w-2 h-2 bg-purple-500 dark:bg-purple-400 rounded-full" />
                            <h3 className="text-gray-900 dark:text-white font-bold text-lg">Professional Snapshot</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Stat 1 */}
                            <div className="bg-white/50 dark:bg-[#0f172a]/50 p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-purple-500/30 transition-colors group">
                                <h4 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 mb-1 group-hover:scale-105 transition-transform">
                                    9+
                                </h4>
                                <p className="text-gray-500 dark:text-gray-400 text-xs font-bold tracking-wider uppercase">Years Exp.</p>
                            </div>

                            {/* Stat 2 */}
                            <div className="bg-white/50 dark:bg-[#0f172a]/50 p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-cyan-500/30 transition-colors group">
                                <h4 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 mb-1 group-hover:scale-105 transition-transform">
                                    15+
                                </h4>
                                <p className="text-gray-500 dark:text-gray-400 text-xs font-bold tracking-wider uppercase">Projects</p>
                            </div>

                            {/* Stat 3 */}
                            <div className="bg-white/50 dark:bg-[#0f172a]/50 p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-green-500/30 transition-colors group">
                                <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-1">
                                    M.Sc
                                </h4>
                                <p className="text-gray-500 dark:text-gray-400 text-xs font-bold tracking-wider uppercase">GIS Degree</p>
                            </div>

                            {/* Stat 4 */}
                            <div className="bg-white/50 dark:bg-[#0f172a]/50 p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-yellow-500/30 transition-colors group">
                                <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-1">
                                    SQA
                                </h4>
                                <p className="text-gray-500 dark:text-gray-400 text-xs font-bold tracking-wider uppercase">Specialist</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
