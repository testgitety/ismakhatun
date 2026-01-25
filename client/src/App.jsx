import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProfessionalProjects from './components/ProfessionalProjects';
import Skills from './components/Skills';
import TestPlans from './components/TestPlans';
import ContentCreation from './components/ContentCreation';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <ThemeProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                <Header />
                <main>
                    <Hero />
                    <Projects />
                    <ProfessionalProjects />
                    <Skills />
                    <TestPlans />
                    <ContentCreation />
                    <Education />
                    <Contact />
                </main>
                <Footer />
            </div>
        </ThemeProvider>
    );
}

export default App;
