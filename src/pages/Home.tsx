import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PortfolioConfig, Project, Experience, GalleryItem } from '../types';
import {
  DEFAULT_CONFIG,
  DEFAULT_PROJECTS,
  DEFAULT_EXPERIENCES,
  DEFAULT_GALLERY,
} from '../services/mockData';
import { api } from '../services/api';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ScrollProgress } from '../components/common/ScrollProgress';
import { BackToTop } from '../components/common/BackToTop';
import { CustomCursor } from '../components/common/CustomCursor';
import { ImageModal } from '../components/common/ImageModal';
import { CommandPalette } from '../components/common/CommandPalette';
import { ProjectModal } from '../components/projects/ProjectModal';
import { Hero } from '../components/hero/Hero';
import { About } from '../components/about/About';
import { CurrentCompany } from '../components/company/CurrentCompany';
import { Experience as ExperienceSection } from '../components/experience/Experience';
import { Projects } from '../components/projects/Projects';
import { Testimonials } from '../components/testimonials/Testimonials';
import { Certifications } from '../components/certifications/Certifications';
import { Gallery } from '../components/gallery/Gallery';
import { Contact } from '../components/contact/Contact';

const DUPLICATE_GSDC_GALLERY_TITLES = new Set([
  'GSDC IGNITE: CELEBRATE! — At the Table',
  'GSDC IGNITE: CELEBRATE! — Good Company',
  'GSDC IGNITE: CELEBRATE! — Team Gathering',
]);

export const Home: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [config, setConfig] = useState<PortfolioConfig>(DEFAULT_CONFIG);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [experiences, setExperiences] = useState<Experience[]>(DEFAULT_EXPERIENCES);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);

  const [activeSection, setActiveSection] = useState<string>('');
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [selectedCaseStudyProject, setSelectedCaseStudyProject] = useState<Project | null>(null);

  // Fetch portfolio data
  useEffect(() => {
    api.getPortfolio().then((data) => {
      setConfig(data.config);
      setProjects(data.projects);
      setExperiences(data.experiences);
      setGallery(data.gallery.filter((item) => !DUPLICATE_GSDC_GALLERY_TITLES.has(item.title)));
    });
  }, []);

  // Clean URL initial scrolling
  useEffect(() => {
    const path = location.pathname.replace('/', '').trim();
    if (path) {
      setTimeout(() => {
        const el = document.getElementById(path);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(path);
        }
      }, 150);
    }
  }, [location.pathname]);

  // Scrollspy to update URL based on active visible section
  useEffect(() => {
    const sections = ['about', 'company', 'experience', 'projects', 'testimonials', 'gallery', 'contact'];
    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        let current = '';
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 200 && rect.bottom > 200) {
              current = id;
              break;
            }
          }
        }

        setActiveSection(current);
        const currentPath = window.location.pathname.replace('/', '');
        if (current && current !== currentPath) {
          window.history.replaceState(null, '', `/${current}`);
        } else if (!current && currentPath && window.scrollY < 200) {
          window.history.replaceState(null, '', '/');
        }
      }, 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Global Shortcuts: Cmd+K / Ctrl+K and Ctrl+Alt+A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  const handleOpenImageModal = (src: string, alt: string) => {
    setModalImage({ src, alt });
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `/${sectionId}`);
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="bg-[#E8ECEF] dark:bg-[#1A1D21] text-ink dark:text-cream min-h-screen transition-colors duration-300 font-sans relative selection:bg-accent selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero
          config={config}
          liveProjectCount={projects.filter((p) => Boolean(p.liveUrl)).length}
        />
        <About config={config} onImageClick={handleOpenImageModal} />
        <CurrentCompany />
        <ExperienceSection experiences={experiences} onImageClick={handleOpenImageModal} />
        <Projects
          projects={projects}
          onImageClick={handleOpenImageModal}
          onSelectProject={(p) => setSelectedCaseStudyProject(p)}
        />
        <Testimonials />
        <Certifications />
        <Gallery galleryItems={gallery} onImageClick={handleOpenImageModal} />
        <Contact config={config} />
      </main>

      <Footer />
      <BackToTop />
      
      {/* Lightbox Image Modal */}
      <ImageModal
        src={modalImage?.src || null}
        alt={modalImage?.alt}
        onClose={() => setModalImage(null)}
      />

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedCaseStudyProject}
        onClose={() => setSelectedCaseStudyProject(null)}
      />

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigateSection={handleNavigateSection}
        projects={projects}
      />
    </div>
  );
};
