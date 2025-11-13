
import React, { useState, forwardRef } from 'react';
import { CheckCircleIcon } from './Icons';

interface OffersProps {
    id: string;
    content: {
        title: string;
        tabs: { b2b: string; b2c: string };
        b2b: { title: string; items: string[] };
        b2c: { title: string; items: string[] };
        cta: string;
        quoteModal: { title: string; body: string; cta: string; };
    };
    onQuoteClick: (content: React.ReactNode) => void;
}

const OffersSection = forwardRef<HTMLElement, OffersProps>(({ id, content, onQuoteClick }, ref) => {
    const [activeTab, setActiveTab] = useState<'b2b' | 'b2c'>('b2c');

    const handleQuoteClick = () => {
        onQuoteClick(
            <div className="p-4 text-center">
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{content.quoteModal.title}</h3>
                <p className="text-gray-600 mb-6">{content.quoteModal.body}</p>
                {/* In a real app, this would scroll to the contact form. Here, it can close the modal as the user will see the form. */}
            </div>
        );
    };

    const OfferCard = ({ title, items }: { title: string; items: string[] }) => (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md mx-auto">
            <h3 className="text-3xl font-serif font-bold text-charcoal text-center mb-6">{title}</h3>
            <ul className="space-y-4 mb-8">
                {items.map((item, index) => (
                    <li key={index} className="flex items-center">
                        <CheckCircleIcon className="h-6 w-6 text-gold mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                    </li>
                ))}
            </ul>
            <button
                onClick={handleQuoteClick}
                className="w-full bg-gold text-white py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105"
            >
                {content.cta}
            </button>
        </div>
    );

    return (
        <section ref={ref} id={id} className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="flex justify-center mb-10">
                    <div className="bg-gray-200 rounded-full p-1 flex">
                        <button
                            onClick={() => setActiveTab('b2c')}
                            className={`px-8 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${activeTab === 'b2c' ? 'bg-charcoal text-white' : 'text-gray-600'}`}
                        >
                            {content.tabs.b2c}
                        </button>
                        <button
                            onClick={() => setActiveTab('b2b')}
                            className={`px-8 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${activeTab === 'b2b' ? 'bg-charcoal text-white' : 'text-gray-600'}`}
                        >
                            {content.tabs.b2b}
                        </button>
                    </div>
                </div>
                <div className="mt-8">
                    {activeTab === 'b2c' ? (
                        <OfferCard title={content.b2c.title} items={content.b2c.items} />
                    ) : (
                        <OfferCard title={content.b2b.title} items={content.b2b.items} />
                    )}
                </div>
            </div>
        </section>
    );
});

export default OffersSection;
