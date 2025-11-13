
import React, { forwardRef } from 'react';
import { BookOpenIcon, UsersIcon, GlobeIcon } from './Icons';

interface SocialImpactProps {
    id: string;
    content: {
        title: string;
        text: string;
        quote: string;
        icons: { title:string, description: string }[];
        cta: string;
        modal: { title: string; body: string; partnerCta: string };
    };
    onIconClick: (content: React.ReactNode) => void;
    onLearnMoreClick: (content: React.ReactNode) => void;
}

const icons = [<BookOpenIcon key={1}/>, <UsersIcon key={2}/>, <GlobeIcon key={3}/>];

const SocialImpactSection = forwardRef<HTMLElement, SocialImpactProps>(({ id, content, onIconClick, onLearnMoreClick }, ref) => {

    const IconModalContent = ({ title, description }: { title: string; description: string }) => (
        <div className="p-4 text-center">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );

    const LearnMoreModalContent = () => (
        <div className="p-4">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{content.modal.title}</h3>
            <p className="text-gray-600 mb-6">{content.modal.body}</p>
            <div className="text-center">
                <button className="bg-gold text-white px-6 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105">
                    {content.modal.partnerCta}
                </button>
            </div>
        </div>
    );
    
    return (
        <section ref={ref} id={id} className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6">{content.title}</h2>
                <p className="text-lg text-gray-600 mb-10">{content.text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                    {content.icons.map((item, index) => (
                        <button key={index} onClick={() => onIconClick(<IconModalContent title={item.title} description={item.description}/>)} className="text-center group">
                             <div className="flex items-center justify-center h-20 w-20 bg-beige text-gold rounded-full mx-auto mb-4 transition-all duration-300 group-hover:bg-gold group-hover:text-white">
                                {icons[index]}
                            </div>
                            <h3 className="text-lg font-serif font-bold text-charcoal">{item.title}</h3>
                        </button>
                    ))}
                </div>
                <blockquote className="border-l-4 border-gold pl-6 py-2 italic text-xl text-gray-700 my-10 mx-auto max-w-2xl">
                    <p>{content.quote}</p>
                </blockquote>
                <button
                    onClick={() => onLearnMoreClick(<LearnMoreModalContent />)}
                    className="bg-transparent border-2 border-gold text-gold px-8 py-3 rounded-md font-semibold hover:bg-gold hover:text-white transition-colors"
                >
                    {content.cta}
                </button>
            </div>
        </section>
    );
});

export default SocialImpactSection;
