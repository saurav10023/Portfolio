import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import ServicesSection from '../components/ServicesSection';
import ContactSection from '../components/Contact';

const Portfolio = () => {
  return (
    <div className="bg-[#e9edf3]" style={{ overflowX: 'clip' }}>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
};

export default Portfolio;
