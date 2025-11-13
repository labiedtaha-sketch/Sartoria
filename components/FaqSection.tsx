
import React, { useState, forwardRef } from 'react';
import { ChevronDownIcon } from './Icons';

interface FaqProps {
    id: string;
    content: {
        title: string;
        questions: { question: string; answer: string }[];
    };
}

const AccordionItem: React.FC<{
    item: { question: string; answer: string };
    isOpen: boolean;
    onClick: () => void;
}> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200">
            <h3>
                <button
                    onClick={onClick}
                    aria-expanded={isOpen}
                    className="flex justify-between items-center w-full text-left py-6 px-4"
                >
                    <span className="text-lg font-semibold text-charcoal">{item.question}</span>
                    <ChevronDownIcon
                        className={`h-6 w-6 text-gold transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                            }`}
                    />
                </button>
            </h3>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
            >
                <div className="overflow-hidden">
                    <p className="pb-6 px-4 text-gray-600">
                        {item.answer}
                    </p>
                </div>
            </div>
        </div>
    );
};

const FaqSection = forwardRef<HTMLElement, FaqProps>(({ id, content }, ref) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section ref={ref} id={id} className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="border-t border-gray-200">
                    {content.questions.map((item, index) => (
                        <AccordionItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
});

export default FaqSection;
