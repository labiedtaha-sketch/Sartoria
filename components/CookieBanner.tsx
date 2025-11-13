
import React, { useState, useEffect } from 'react';

interface CookieBannerProps {
    content: {
        text: string;
        accept: string;
        decline: string;
    }
}

const CookieBanner: React.FC<CookieBannerProps> = ({ content }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie_consent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie_consent', 'accepted');
        setIsVisible(false);
        // TODO: Initialize analytics here
    };

    const handleDecline = () => {
        localStorage.setItem('cookie_consent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-charcoal text-white p-4 shadow-lg z-50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-center sm:text-left">{content.text}</p>
            <div className="flex-shrink-0 flex gap-2">
                <button onClick={handleAccept} className="bg-gold text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors">
                    {content.accept}
                </button>
                <button onClick={handleDecline} className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-500 transition-colors">
                    {content.decline}
                </button>
            </div>
        </div>
    );
};

export default CookieBanner;
