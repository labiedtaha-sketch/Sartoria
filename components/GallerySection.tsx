
import React, { useState, forwardRef } from 'react';
import { SearchIcon } from './Icons';

interface GalleryProps {
    id: string;
    content: {
        title: string;
        filters: string[];
        items: { category: string; name: string }[];
        modalTitle: string;
    };
    onImageClick: (content: React.ReactNode) => void;
}

const GallerySection = forwardRef<HTMLElement, GalleryProps>(({ id, content, onImageClick }, ref) => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredItems = activeFilter === 'All'
        ? content.items
        : content.items.filter(item => item.category === activeFilter);
        
    const ImageModalContent = ({ name, index }: { name: string, index: number }) => (
        <div>
            <img src={`https://picsum.photos/800/600?random=${index + 10}`} alt={name} className="w-full h-auto object-cover rounded-lg" />
            <h3 className="text-xl font-serif font-bold text-charcoal mt-4">{content.modalTitle}: {name}</h3>
        </div>
    );

    return (
        <section ref={ref} id={id} className="py-20 bg-beige">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="flex justify-center flex-wrap gap-2 mb-12">
                    {content.filters.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                                activeFilter === filter ? 'bg-gold text-white' : 'bg-white text-charcoal hover:bg-gray-200'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
                    {filteredItems.map((item, index) => (
                        <div key={index} className="relative group overflow-hidden cursor-pointer" onClick={() => onImageClick(<ImageModalContent name={item.name} index={index} />)}>
                             <div className="aspect-w-1 aspect-h-1">
                                <img
                                    src={`https://picsum.photos/400/400?random=${index + 10}`}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                            </div>
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-center justify-center">
                                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4 text-center">
                                    <SearchIcon className="h-8 w-8 mx-auto mb-2" />
                                    <p className="font-semibold">{item.name}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default GallerySection;
