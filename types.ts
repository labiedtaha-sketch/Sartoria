
import React from 'react';

export type Language = 'en' | 'fr';

export interface NavLink {
    id: string;
    labelKey: string;
}

export type SectionRefs = {
    [key: string]: React.RefObject<HTMLElement>;
};

export interface ContentStructure {
    header: {
        cta: string;
        nav: {
            values: string;
            process: string;
            gallery: string;
            offers: string;
            pricing: string;
            faq: string;
            contact: string;
        };
    };
    hero: {
        headline: string;
        tagline: string;
        subheadline: string;
        primaryCta: string;
        secondaryCta: string;
        catalogueModal: {
            title: string;
            body: string;
            download: string;
        };
    };
    valueProposition: {
        title: string;
        cards: {
            title: string;
            description: string;
        }[];
    };
    howItWorks: {
        title: string;
        steps: {
            title: string;
            description: string;
        }[];
    };
    gallery: {
        title: string;
        filters: string[];
        items: { category: string; name: string }[];
        modalTitle: string;
    };
    offers: {
        title: string;
        tabs: {
            b2b: string;
            b2c: string;
        };
        b2b: {
            title: string;
            items: string[];
        };
        b2c: {
            title: string;
            items: string[];
        };
        cta: string;
        quoteModal: {
            title: string;
            body: string;
            cta: string;
        };
    };
    commitment: {
        title: string;
        boxes: {
            title: string;
            description: string;
        }[];
    };
    pricing: {
        title: string;
        plans: {
            name: string;
            features: string[];
            modal: {
                title: string;
                body: string;
            };
        }[];
        cta: string;
    };
    socialImpact: {
        title: string;
        text: string;
        quote: string;
        icons: {
            title: string;
            description: string;
        }[];
        cta: string;
        modal: {
            title: string;
            body: string;
            partnerCta: string;
        };
    };
    testimonials: {
        title: string;
        reviews: {
            quote: string;
            fullReview: string;
            author: string;
            role: string;
        }[];
        expand: string;
    };
    faq: {
        title: string;
        questions: {
            question: string;
            answer: string;
        }[];
    };
    contact: {
        title: string;
        form: {
            name: string;
            company: string;
            email: string;
            phone: string;
            city: string;
            message: string;
            type: string;
            b2b: string;
            b2c: string;
            consent: string;
            submit: string;
            success: string;
            error: string;
        };
        or: string;
        whatsapp: string;
        call: string;
        download: string;
    };
    footer: {
        tagline: string;
        donation: string;
        hq: string;
        links: {
            legal: string;
            terms: string;
            privacy: string;
            cookies: string;
        };
    };
    cookieBanner: {
        text: string;
        accept: string;
        decline: string;
    };
}
