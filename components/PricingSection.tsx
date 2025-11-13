
import React, { forwardRef } from 'react';
import { CheckCircleIcon } from './Icons';

interface PricingProps {
    id: string;
    content: {
        title: string;
        plans: {
            name: string;
            features: string[];
            modal: { title: string; body: string };
        }[];
        cta: string;
    };
    onCardClick: (content: React.ReactNode) => void;
    onQuoteClick: () => void;
}

const PricingSection = forwardRef<HTMLElement, PricingProps>(({ id, content, onCardClick, onQuoteClick }, ref) => {

    const PlanModalContent = ({ modal }: { modal: { title: string; body: string } }) => (
        <div className="p-4">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{modal.title}</h3>
            <p className="text-gray-600">{modal.body}</p>
        </div>
    );

    return (
        <section ref={ref} id={id} className="py-20 bg-beige">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {content.plans.map((plan, index) => (
                        <div key={index} className="group border border-gray-200 rounded-lg shadow-sm hover:shadow-2xl hover:border-gold transition-all duration-300 flex flex-col">
                            <div className="p-8 bg-white rounded-t-lg">
                                <h3 className="text-3xl font-serif font-bold text-charcoal text-center">{plan.name}</h3>
                            </div>
                            <div className="p-8 bg-white flex-grow">
                                <ul className="space-y-4">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start">
                                            <CheckCircleIcon className="h-6 w-5 text-gold mr-3 mt-1 flex-shrink-0" />
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                             <div className="p-6 bg-gray-50 rounded-b-lg">
                                <button
                                    onClick={() => onCardClick(<PlanModalContent modal={plan.modal} />)}
                                    className="w-full bg-white text-gold border-2 border-gold py-3 rounded-md font-semibold hover:bg-gold hover:text-white transition-colors duration-300"
                                >
                                    Learn More
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <button
                        onClick={onQuoteClick}
                        className="bg-gold text-white px-8 py-4 rounded-md text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
                    >
                        {content.cta}
                    </button>
                </div>
            </div>
        </section>
    );
});

export default PricingSection;
