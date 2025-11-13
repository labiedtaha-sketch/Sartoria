
import React, { forwardRef } from 'react';
import { CalendarIcon, TabletIcon, AtelierIcon, DeliveryTruckIcon } from './Icons';

interface HowItWorksProps {
    id: string;
    content: {
        title: string;
        steps: { title: string; description: string }[];
    };
    onStepClick: (content: React.ReactNode) => void;
}

const icons = [<CalendarIcon key="1"/>, <TabletIcon key="2"/>, <AtelierIcon key="3"/>, <DeliveryTruckIcon key="4"/>];

const HowItWorksSection = forwardRef<HTMLElement, HowItWorksProps>(({ id, content, onStepClick }, ref) => {
    
    const StepModalContent = ({ title, description }: { title: string; description: string }) => (
        <div className="p-4">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );
    
    return (
        <section ref={ref} id={id} className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-16">{content.title}</h2>
                <div className="relative">
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-0">
                        {content.steps.map((step, index) => (
                            <div key={index} className="relative flex flex-col items-center text-center">
                                <button
                                    onClick={() => onStepClick(<StepModalContent title={step.title} description={step.description} />)}
                                    className="group flex items-center justify-center h-24 w-24 bg-white border-4 border-gold rounded-full z-10 transition-all duration-300 hover:bg-gold"
                                    aria-label={`Learn more about ${step.title}`}
                                >
                                    <div className="text-gold transition-colors duration-300 group-hover:text-white">
                                        {icons[index]}
                                    </div>
                                </button>
                                <h3 className="text-lg font-serif font-bold text-charcoal mt-6">{step.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
});

export default HowItWorksSection;
