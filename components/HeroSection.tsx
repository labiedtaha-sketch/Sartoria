
import React, { forwardRef } from 'react';

interface HeroProps {
    id: string;
    content: {
        headline: string;
        tagline: string;
        subheadline: string;
        primaryCta: string;
        secondaryCta: string;
        catalogueModal: { title: string; body: string; download: string };
    };
    onPrimaryClick: () => void;
    onSecondaryClick: (content: React.ReactNode) => void;
}

const HeroSection = forwardRef<HTMLElement, HeroProps>(({ id, content, onPrimaryClick, onSecondaryClick }, ref) => {
    
    const CatalogueModalContent = () => (
        <div className="text-center p-4">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{content.catalogueModal.title}</h3>
            <p className="text-gray-600 mb-6">{content.catalogueModal.body}</p>
            <a href="#catalogue-pdf" onClick={(e) => e.preventDefault()} className="inline-block bg-gold text-white px-6 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105">
                {content.catalogueModal.download}
            </a>
        </div>
    );

    return (
        <section ref={ref} id={id} className="relative h-screen flex items-center justify-center text-center text-white bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=1')" }}>
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="relative z-10 p-4 max-w-4xl mx-auto" data-aos="fade-up">
                <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-beige mb-4">{content.tagline}</h2>
                <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {content.headline}
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light text-beige">
                    {content.subheadline}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={onPrimaryClick} className="w-full sm:w-auto bg-gold text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105">
                        {content.primaryCta}
                    </button>
                    <button onClick={() => onSecondaryClick(<CatalogueModalContent/>)} className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-white hover:text-charcoal transition-all">
                        {content.secondaryCta}
                    </button>
                </div>
            </div>
        </section>
    );
});

export default HeroSection;
