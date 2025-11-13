
import React, { useState, forwardRef } from 'react';
import { ChevronDownIcon } from './Icons';

interface TestimonialsProps {
    id: string;
    content: {
        title: string;
        reviews: { quote: string; fullReview: string; author: string; role: string }[];
        expand: string;
    };
}

const TestimonialsSection = forwardRef<HTMLElement, TestimonialsProps>(({ id, content }, ref) => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <section ref={ref} id={id} className="py-20 bg-beige">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {content.reviews.map((review, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md flex flex-col">
                            <div className="flex-grow">
                                <p className="text-gray-600 italic mb-6">"{review.quote}"</p>
                                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                                    <p className="text-gray-600 mb-6">{review.fullReview.substring(review.quote.length)}</p>
                                </div>
                            </div>
                            <div className="border-t border-gray-200 pt-6 mt-auto">
                                <p className="font-bold text-charcoal">{review.author}</p>
                                <p className="text-sm text-gray-500">{review.role}</p>
                                <button onClick={() => handleToggle(index)} className="text-sm text-gold font-semibold mt-4 flex items-center">
                                    {content.expand}
                                    <ChevronDownIcon className={`h-5 w-5 ml-1 transition-transform duration-300 ${expandedIndex === index ? 'rotate-180' : ''}`} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default TestimonialsSection;
