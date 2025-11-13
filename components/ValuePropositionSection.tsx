
import React, { forwardRef } from 'react';
import { FabricIcon, FitIcon, PriceIcon, DeliveryIcon } from './Icons';

interface ValuePropositionProps {
    id: string;
    content: {
        title: string;
        cards: { title: string; description: string; }[];
    };
    onCardClick: (content: React.ReactNode) => void;
}

const icons = [<FabricIcon key="1"/>, <FitIcon key="2"/>, <PriceIcon key="3"/>, <DeliveryIcon key="4"/>];

const ValuePropositionSection = forwardRef<HTMLElement, ValuePropositionProps>(({ id, content, onCardClick }, ref) => {
    
    const CardModalContent = ({ title, description }: { title: string; description: string }) => (
        <div className="p-4">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );

    return (
        <section ref={ref} id={id} className="py-20 bg-beige">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {content.cards.map((card, index) => (
                        <button
                            key={index}
                            onClick={() => onCardClick(<CardModalContent title={card.title} description={card.description} />)}
                            className="group bg-white p-8 text-center rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="flex items-center justify-center h-16 w-16 bg-gold text-white rounded-full mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                                {icons[index]}
                            </div>
                            <h3 className="text-xl font-serif font-bold text-charcoal mb-2">{card.title}</h3>
                            <p className="text-gray-500 text-sm">{card.description.split('. ')[0]}.</p>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default ValuePropositionSection;
