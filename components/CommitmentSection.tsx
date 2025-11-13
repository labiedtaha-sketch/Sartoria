
import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { HeartIcon, LocationMarkerIcon, StarIcon } from './Icons';

interface CommitmentProps {
    id: string;
    content: {
        title: string;
        boxes: { title: string; description: string }[];
    };
}

const icons = [<HeartIcon key="1"/>, <LocationMarkerIcon key="2"/>, <StarIcon key="3"/>];

const CommitmentSection = forwardRef<HTMLElement, CommitmentProps>(({ id, content }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.3
            }
        );
        
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        
        return () => {
            if (sectionRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section ref={ref} id={id} className="py-20 bg-charcoal text-white">
            <div ref={sectionRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold mb-12">{content.title}</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {content.boxes.map((box, index) => (
                         <div key={index} className={`bg-gray-800 p-8 rounded-lg text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: `${index * 150}ms`}}>
                             <div className="flex items-center justify-center h-16 w-16 bg-gold text-white rounded-full mx-auto mb-6">
                                {icons[index]}
                            </div>
                            <h3 className="text-xl font-serif font-bold mb-4">{box.title}</h3>
                            <p className="text-beige font-light">{box.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default CommitmentSection;
