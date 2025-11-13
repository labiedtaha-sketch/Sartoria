
import React, { useState, useEffect } from 'react';
import { TwitterIcon, InstagramIcon, LinkedInIcon, ChevronUpIcon } from './Icons';

interface FooterProps {
    content: {
        tagline: string;
        donation: string;
        hq: string;
        links: { [key: string]: string };
    };
    onBackToTopClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ content, onBackToTopClick }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <footer className="bg-charcoal text-beige relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <h3 className="font-serif text-2xl font-bold mb-4">{content.tagline}</h3>
                        <p className="text-sm text-gray-400">{content.donation}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold uppercase tracking-wider mb-4">Contact</h4>
                        <p className="text-sm text-gray-400">{content.hq}</p>
                        <p className="text-sm text-gray-400">contact@sartoria.example.com</p>
                    </div>
                    <div>
                        <h4 className="font-semibold uppercase tracking-wider mb-4">Follow Us</h4>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition"><TwitterIcon /></a>
                            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white transition"><InstagramIcon /></a>
                            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition"><LinkedInIcon /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between">
                    <p>&copy; {new Date().getFullYear()} SARTORIA. All Rights Reserved.</p>
                    <div className="space-x-4 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition">{content.links.legal}</a>
                        <a href="#" className="hover:text-white transition">{content.links.terms}</a>
                        <a href="#" className="hover:text-white transition">{content.links.privacy}</a>
                    </div>
                </div>
            </div>
            {isVisible && (
                <button
                    onClick={onBackToTopClick}
                    className="fixed bottom-5 right-5 bg-gold text-white h-12 w-12 rounded-full flex items-center justify-center shadow-lg hover:bg-opacity-80 transition-opacity"
                    aria-label="Back to top"
                >
                    <ChevronUpIcon className="h-6 w-6" />
                </button>
            )}
        </footer>
    );
};

export default Footer;
