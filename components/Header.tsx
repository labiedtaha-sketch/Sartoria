
import React, { useState, useEffect } from 'react';
import type { Language, NavLink } from '../types';
import { MenuIcon, XIcon } from './Icons';

interface HeaderProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    content: { cta: string; nav: { [key: string]: string } };
    navLinks: NavLink[];
    activeSection: string;
    onNavLinkClick: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, content, navLinks, activeSection, onNavLinkClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (id: string) => {
        onNavLinkClick(id);
        setIsMenuOpen(false);
    }
    
    const navItems = navLinks.filter(link => link.id !== 'hero');

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white shadow-md' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <button onClick={() => onNavLinkClick('hero')} className={`font-serif text-3xl font-bold tracking-wider transition-colors duration-300 ${isScrolled || isMenuOpen ? 'text-charcoal' : 'text-white'}`} aria-label="Go to top of the page">
                            SARTORIA
                        </button>
                    </div>

                    <nav className="hidden md:flex md:items-center md:space-x-8">
                        {navItems.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${isScrolled ? 'text-charcoal hover:text-gold' : 'text-white hover:text-beige'} ${activeSection === link.id ? (isScrolled ? 'text-gold' : 'border-b-2 border-gold') : ''}`}
                            >
                                {content.nav[link.labelKey]}
                            </button>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center space-x-4">
                        <div className="relative">
                            <button onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')} className={`p-2 rounded-full transition-colors duration-300 ${isScrolled ? 'text-charcoal hover:bg-gray-100' : 'text-white hover:bg-white/20'}`}>
                               <span className="text-sm font-bold">{language === 'en' ? 'FR' : 'EN'}</span>
                            </button>
                        </div>
                        <button onClick={() => handleNavClick('contact')} className="bg-gold text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105">
                            {content.cta}
                        </button>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-md transition-colors duration-300 ${isScrolled || isMenuOpen ? 'text-charcoal' : 'text-white'}`}
                            aria-label="Open main menu"
                        >
                            {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-white pb-4">
                    <nav className="flex flex-col items-center space-y-4">
                        {navItems.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className={`text-charcoal hover:text-gold text-lg ${activeSection === link.id ? 'text-gold' : ''}`}
                            >
                                {content.nav[link.labelKey]}
                            </button>
                        ))}
                         <button onClick={() => handleNavClick('contact')} className="bg-gold text-white w-3/4 px-4 py-3 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105">
                            {content.cta}
                        </button>
                        <button onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')} className={`p-2 rounded-full text-charcoal hover:bg-gray-100`}>
                            <span className="text-base font-bold">Switch to {language === 'en' ? 'Français' : 'English'}</span>
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
