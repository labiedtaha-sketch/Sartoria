
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { content, navLinks } from './constants';
import type { Language, NavLink, SectionRefs } from './types';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ValuePropositionSection from './components/ValuePropositionSection';
import HowItWorksSection from './components/HowItWorksSection';
import GallerySection from './components/GallerySection';
import OffersSection from './components/OffersSection';
import CommitmentSection from './components/CommitmentSection';
import PricingSection from './components/PricingSection';
import SocialImpactSection from './components/SocialImpactSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Modal from './components/Modal';
import CookieBanner from './components/CookieBanner';

const App: React.FC = () => {
    const [language, setLanguage] = useState<Language>('en');
    const [modal, setModal] = useState<{ isOpen: boolean; content: React.ReactNode | null }>({ isOpen: false, content: null });
    const [activeSection, setActiveSection] = useState<string>('hero');

    const openModal = useCallback((modalContent: React.ReactNode) => {
        setModal({ isOpen: true, content: modalContent });
    }, []);

    const closeModal = useCallback(() => {
        setModal({ isOpen: false, content: null });
    }, []);

    const sectionRefs = useRef<SectionRefs>({});
    navLinks.forEach(link => {
        sectionRefs.current[link.id] = useRef<HTMLElement>(null);
    });

    const handleScrollTo = useCallback((id: string) => {
        sectionRefs.current[id]?.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-30% 0px -70% 0px' }
        );

        Object.values(sectionRefs.current).forEach(ref => {
            if (ref.current) {
                observer.observe(ref.current);
            }
        });

        return () => {
            Object.values(sectionRefs.current).forEach(ref => {
                if (ref.current) {
                    observer.unobserve(ref.current);
                }
            });
        };
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const currentContent = content[language];

    return (
        <>
            <Header
                language={language}
                setLanguage={setLanguage}
                content={currentContent.header}
                navLinks={navLinks}
                activeSection={activeSection}
                onNavLinkClick={handleScrollTo}
            />
            <main>
                <HeroSection ref={sectionRefs.current.hero} id="hero" content={currentContent.hero} onPrimaryClick={() => handleScrollTo('contact')} onSecondaryClick={openModal} />
                <ValuePropositionSection ref={sectionRefs.current.values} id="values" content={currentContent.valueProposition} onCardClick={openModal} />
                <HowItWorksSection ref={sectionRefs.current.process} id="process" content={currentContent.howItWorks} onStepClick={openModal} />
                <GallerySection ref={sectionRefs.current.gallery} id="gallery" content={currentContent.gallery} onImageClick={openModal} />
                <OffersSection ref={sectionRefs.current.offers} id="offers" content={currentContent.offers} onQuoteClick={openModal} />
                <CommitmentSection ref={sectionRefs.current.commitment} id="commitment" content={currentContent.commitment} />
                <PricingSection ref={sectionRefs.current.pricing} id="pricing" content={currentContent.pricing} onCardClick={openModal} onQuoteClick={() => handleScrollTo('contact')} />
                <SocialImpactSection ref={sectionRefs.current.impact} id="impact" content={currentContent.socialImpact} onIconClick={openModal} onLearnMoreClick={openModal} />
                <TestimonialsSection ref={sectionRefs.current.testimonials} id="testimonials" content={currentContent.testimonials} />
                <FaqSection ref={sectionRefs.current.faq} id="faq" content={currentContent.faq} />
                <ContactSection ref={sectionRefs.current.contact} id="contact" content={currentContent.contact} onCatalogueClick={openModal} />
            </main>
            <Footer content={currentContent.footer} onBackToTopClick={() => handleScrollTo('hero')} />
            
            <Modal isOpen={modal.isOpen} onClose={closeModal}>
                {modal.content}
            </Modal>
            <CookieBanner content={currentContent.cookieBanner} />
        </>
    );
};

export default App;
