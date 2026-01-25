import Hero from '../components/Hero';
import Projects from '../components/Projects';
import ProfessionalProjects from '../components/ProfessionalProjects';
import Skills from '../components/Skills';
import TestPlans from '../components/TestPlans';
import ContentCreation from '../components/ContentCreation';
import Education from '../components/Education';
import Contact from '../components/Contact';

function Home() {
    return (
        <main>
            <Hero />
            <ProfessionalProjects />
            <Projects />
            <Skills />
            <TestPlans />
            <ContentCreation />
            <Education />
            <Contact />
        </main>
    );
}

export default Home;
