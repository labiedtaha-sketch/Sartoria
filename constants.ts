
import type { NavLink, ContentStructure } from './types';

export const navLinks: NavLink[] = [
    { id: 'hero', labelKey: 'Home' },
    { id: 'values', labelKey: 'values' },
    { id: 'process', labelKey: 'process' },
    { id: 'gallery', labelKey: 'gallery' },
    { id: 'offers', labelKey: 'offers' },
    { id: 'pricing', labelKey: 'pricing' },
    { id: 'faq', labelKey: 'faq' },
    { id: 'contact', labelKey: 'contact' },
];

export const content: { en: ContentStructure; fr: ContentStructure } = {
  en: {
    header: {
      cta: 'Request a Visit',
      nav: {
        values: 'Our Values',
        process: 'How It Works',
        gallery: 'Gallery',
        offers: 'Offers',
        pricing: 'Pricing',
        faq: 'FAQ',
        contact: 'Contact',
      },
    },
    hero: {
      headline: 'Tailored excellence, redefined.',
      tagline: 'SARTORIA',
      subheadline: 'Fusing timeless craftsmanship with modern innovation to create garments of unparalleled quality and fit, built on a foundation of trust.',
      primaryCta: 'Request a Visit',
      secondaryCta: 'View Catalogue',
      catalogueModal: {
        title: 'Our Digital Catalogue',
        body: 'Our full catalogue is currently being updated to bring you the latest styles and fabrics. Please check back soon or contact us for a private preview. This modal demonstrates the PDF viewing functionality.',
        download: 'Download PDF (Placeholder)',
      },
    },
    valueProposition: {
      title: 'The SARTORIA Difference',
      cards: [
        { title: 'Premium Fabrics', description: 'We source only the finest materials from world-renowned mills. Feel the difference of true quality against your skin.' },
        { title: 'Perfect Fit Guaranteed', description: 'Our blend of digital measurement and artisan tailoring ensures a fit that is uniquely yours. We offer free adjustments until it\'s perfect.' },
        { title: 'Transparent Pricing', description: 'No hidden costs. We believe in clear, upfront pricing for exceptional quality, providing value you can trust.' },
        { title: 'Tracked Delivery', description: 'From our atelier to your doorstep, your order is handled with care. Enjoy tracked, insured delivery for complete peace of mind.' },
      ],
    },
    howItWorks: {
        title: 'Our Seamless Process',
        steps: [
            { title: '1. Schedule an Appointment', description: 'Book a private consultation online. Our stylists will visit you at your convenience, at home or at the office.' },
            { title: '2. Measurements on Tablet', description: 'We use advanced 3D scanning technology for precise, non-invasive measurements, captured in minutes for a flawless pattern.' },
            { title: '3. Tailoring in Our Atelier', description: 'Our master tailors craft your garment with meticulous attention to detail, combining traditional techniques with modern precision.' },
            { title: '4. Delivery & Adjustments', description: 'Your finished garment is delivered to you. We conduct a final fitting and provide any necessary local adjustments, free of charge.' },
        ]
    },
    gallery: {
        title: 'Fabric & Style Preview',
        filters: ['All', 'Business', 'Ceremony', 'Casual'],
        items: [
            { category: 'Business', name: 'Charcoal Wool' },
            { category: 'Ceremony', name: 'Midnight Blue Tuxedo' },
            { category: 'Casual', name: 'Tweed Sport Coat' },
            { category: 'Business', name: 'Pinstripe Flannel' },
            { category: 'Casual', name: 'Linen Suit' },
            { category: 'Ceremony', name: 'Ivory Dinner Jacket' },
            { category: 'Business', name: 'Glen Check Suit' },
            { category: 'Casual', name: 'Cotton Chinos' },
        ],
        modalTitle: "Style Preview",
    },
    offers: {
        title: 'Tailored For Every Occasion',
        tabs: { b2b: 'B2B', b2c: 'B2C' },
        b2b: {
            title: 'Corporate Solutions',
            items: ['Executive Uniforms', 'Hotel & Hospitality', 'Creative Agencies', 'Special Events'],
        },
        b2c: {
            title: 'Personal Wardrobe',
            items: ['Weddings & Galas', 'Business & Boardroom', 'Graduations', 'Wardrobe Refresh'],
        },
        cta: 'Get a Quote',
        quoteModal: {
            title: 'Request a Quote',
            body: 'Thank you for your interest. Please fill out our contact form, and a dedicated account manager will get in touch to discuss your specific needs.',
            cta: 'Go to Contact Form'
        }
    },
    commitment: {
        title: 'Our Promise',
        boxes: [
            { title: 'Unrivaled Craftsmanship', description: 'Every stitch matters. Our artisans bring decades of experience to create garments that are not just worn, but experienced.' },
            { title: 'Local Adjustments', description: 'We partner with local tailors to provide convenient and precise final adjustments, ensuring a perfect fit, wherever you are.' },
            { title: 'Customer Satisfaction', description: 'Your happiness is the measure of our success. We are dedicated to providing a seamless and satisfying experience from start to finish.' },
        ]
    },
    pricing: {
        title: 'Indicative Pricing',
        plans: [
            { name: 'Essential', features: ['Two-Piece Suit', 'Core Fabric Collection', 'Digital Measurement'], modal: { title: 'Essential Package', body: 'The perfect introduction to bespoke tailoring, offering our signature fit and quality with a curated selection of essential fabrics.'} },
            { name: 'Business', features: ['Two-Piece Suit or Separates', 'Premium Fabric Collection', 'Personal Style Consultation'], modal: { title: 'Business Package', body: 'Designed for the modern professional, this package includes a wider range of premium fabrics and a personal consultation to define your signature style.'} },
            { name: 'Signature', features: ['Full Wardrobe Curation', 'Exclusive Fabric Access', 'Master Tailor Fitting'], modal: { title: 'Signature Experience', body: 'The ultimate bespoke journey. Collaborate with our master tailor and gain access to exclusive fabrics to build a wardrobe that is unequivocally yours.'} },
        ],
        cta: 'Get a Personalized Quote'
    },
    socialImpact: {
        title: 'Purpose Beyond Fashion',
        text: '15% of profits are donated to charitable organizations supporting education, housing, and skills development in underprivileged communities.',
        quote: '“Every suit we create helps build a stronger future.”',
        icons: [
            { title: 'Education', description: 'Funding scholarships and educational programs to unlock potential.' },
            { title: 'Empowerment', description: 'Supporting skills development and entrepreneurship initiatives.' },
            { title: 'Development', description: 'Contributing to safe housing and community infrastructure projects.' },
        ],
        cta: 'Learn More About Our Impact',
        modal: {
            title: 'Our Commitment to Social Change',
            body: 'At SARTORIA, we believe that true success is shared. Our social impact program is not an afterthought; it is woven into the fabric of our business. We partner with vetted, high-impact NGOs to ensure our contributions create meaningful and sustainable change in communities that need it most. By choosing SARTORIA, you become a partner in this mission.',
            partnerCta: 'Partner With Us'
        }
    },
    testimonials: {
        title: 'What Our Clients Say',
        reviews: [
            { quote: 'The attention to detail is simply astounding. The best suit I have ever owned.', fullReview: 'The entire process, from the initial consultation to the final fitting, was seamless. The fabric quality is top-notch, and the fit is perfect. The team\'s professionalism and passion are evident in every interaction. I couldn\'t be happier.', author: 'A. Thompson', role: 'CEO, Tech Innovators' },
            { quote: 'Sartoria outfitted our entire executive team. Professional, efficient, and exceptional quality.', fullReview: 'We needed a consistent and high-quality look for our leadership. Sartoria delivered beyond our expectations. They handled the group fitting with incredible efficiency, and the final products were flawless. A fantastic partner for any corporate needs.', author: 'J. Chen', role: 'Director of Operations' },
            { quote: 'My wedding suit was a dream come true. Thank you for making my special day perfect.', fullReview: 'I was nervous about getting a custom suit for my wedding, but the Sartoria team made me feel completely at ease. They listened to my vision and created a tuxedo that was more beautiful than I could have imagined. It fit perfectly and I received so many compliments.', author: 'M. Rodriguez', role: 'Groom' },
        ],
        expand: 'Read full review'
    },
    faq: {
        title: 'Frequently Asked Questions',
        questions: [
            { question: 'What is the delivery time?', answer: 'Our standard delivery time is 4-6 weeks from the final measurement session. We also offer an expedited service for an additional fee.' },
            { question: 'What is your adjustments and retouches policy?', answer: 'We offer complimentary local adjustments within 30 days of delivery to ensure your garment fits perfectly. Your satisfaction is our guarantee.' },
            { question: 'What guarantees do you offer?', answer: 'We guarantee the quality of our craftsmanship and materials. If you are not completely satisfied with the fit or quality of your garment, we will work with you to make it right.' },
            { question: 'Where do you source your fabrics?', answer: 'We partner with prestigious mills across the globe, renowned for their quality and ethical production standards.' },
            { question: 'How should I care for my suit?', answer: 'We provide detailed care instructions with every garment. Generally, we recommend professional dry cleaning and proper storage on a quality hanger.' },
            { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, bank transfers, and select digital payment methods.' },
            { question: 'How do I schedule an appointment?', answer: 'You can request an appointment through the contact form on our website. A stylist will reach out to you to confirm the details.' },
            { question: 'How is my data protected?', answer: 'We adhere to strict data privacy regulations. Your personal and measurement data is encrypted and used solely for the purpose of creating and delivering your garments.' },
        ],
    },
    contact: {
        title: 'Start Your Bespoke Journey',
        form: {
            name: 'Full Name',
            company: 'Company (Optional)',
            email: 'Email Address',
            phone: 'Phone Number',
            city: 'City / Region',
            message: 'Your Message',
            type: 'Inquiry Type',
            b2b: 'B2B Inquiry',
            b2c: 'Personal Inquiry (B2C)',
            consent: 'I agree to the processing of my personal data as described in the Privacy Policy.',
            submit: 'Send Message',
            success: 'Message sent successfully! We will contact you shortly.',
            error: 'Please fill out all required fields and agree to the terms.',
        },
        or: 'or contact us directly',
        whatsapp: 'Chat on WhatsApp',
        call: 'Call Us',
        download: 'Download Catalogue (PDF)',
    },
    footer: {
        tagline: 'SARTORIA',
        donation: '15% of profits are donated to charitable organizations for education and development.',
        hq: 'Headquarters & Atelier',
        links: {
            legal: 'Legal Notice',
            terms: 'Terms of Service',
            privacy: 'Privacy Policy',
            cookies: 'Cookie Settings',
        },
    },
    cookieBanner: {
        text: 'We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.',
        accept: 'Accept',
        decline: 'Decline',
    },
  },
  fr: {
    header: {
      cta: 'Demander une Visite',
      nav: {
        values: 'Nos Valeurs',
        process: 'Le Processus',
        gallery: 'Galerie',
        offers: 'Offres',
        pricing: 'Tarifs',
        faq: 'FAQ',
        contact: 'Contact',
      },
    },
    hero: {
      headline: 'L’art du sur-mesure, réinventé.',
      tagline: 'SARTORIA',
      subheadline: 'Fusionner un savoir-faire intemporel et une innovation moderne pour créer des vêtements d\'une qualité et d\'un ajustement inégalés, fondés sur la confiance.',
      primaryCta: 'Demander une Visite',
      secondaryCta: 'Voir le Catalogue',
      catalogueModal: {
        title: 'Notre Catalogue Numérique',
        body: 'Notre catalogue complet est en cours de mise à jour pour vous présenter les derniers styles et tissus. Veuillez revenir bientôt ou nous contacter pour un aperçu privé. Ce modal démontre la fonctionnalité de visualisation PDF.',
        download: 'Télécharger le PDF (Simulé)',
      },
    },
    valueProposition: {
      title: 'La Différence SARTORIA',
      cards: [
        { title: 'Tissus d’Excellence', description: 'Nous sélectionnons uniquement les plus belles matières auprès de filatures de renommée mondiale. Sentez la différence d\'une vraie qualité.' },
        { title: 'Ajustement Parfait Garanti', description: 'Notre alliance de mesures numériques et de confection artisanale assure un ajustement unique. Retouches offertes jusqu\'à la perfection.' },
        { title: 'Tarifs Transparents', description: 'Aucun coût caché. Nous croyons en une tarification claire pour une qualité exceptionnelle, offrant une valeur de confiance.' },
        { title: 'Livraison Suivie', description: 'De notre atelier à votre porte, votre commande est traitée avec soin. Profitez d\'une livraison suivie et assurée pour une tranquillité d\'esprit totale.' },
      ],
    },
    howItWorks: {
        title: 'Notre Processus Intuitif',
        steps: [
            { title: '1. Planifiez un Rendez-vous', description: 'Réservez une consultation privée en ligne. Nos stylistes vous rendent visite à votre convenance, à domicile ou au bureau.' },
            { title: '2. Prise de Mesures sur Tablette', description: 'Nous utilisons une technologie de scan 3D avancée pour des mesures précises et non invasives, capturées en quelques minutes pour un patron parfait.' },
            { title: '3. Confection dans Notre Atelier', description: 'Nos maîtres tailleurs confectionnent votre vêtement avec une attention méticuleuse, alliant techniques traditionnelles et précision moderne.' },
            { title: '4. Livraison & Ajustements', description: 'Votre vêtement terminé vous est livré. Nous procédons à un essayage final et assurons les ajustements locaux nécessaires, sans frais.' },
        ]
    },
    gallery: {
        title: 'Aperçu Tissus & Styles',
        filters: ['Tout', 'Affaires', 'Cérémonie', 'Décontracté'],
        items: [
            { category: 'Affaires', name: 'Laine Anthracite' },
            { category: 'Cérémonie', name: 'Smoking Bleu Nuit' },
            { category: 'Décontracté', name: 'Veste Sport en Tweed' },
            { category: 'Affaires', name: 'Flanelle à Rayures Fines' },
            { category: 'Décontracté', name: 'Costume en Lin' },
            { category: 'Cérémonie', name: 'Veste de Dîner Ivoire' },
            { category: 'Affaires', name: 'Costume Prince de Galles' },
            { category: 'Décontracté', name: 'Chinos en Coton' },
        ],
        modalTitle: "Aperçu du Style",
    },
    offers: {
        title: 'Taillé Pour Chaque Occasion',
        tabs: { b2b: 'B2B', b2c: 'B2C' },
        b2b: {
            title: 'Solutions d’Entreprise',
            items: ['Uniformes de Direction', 'Hôtellerie & Restauration', 'Agences Créatives', 'Événements Spéciaux'],
        },
        b2c: {
            title: 'Garde-Robe Personnelle',
            items: ['Mariages & Galas', 'Affaires & Conseil', 'Diplômes', 'Renouvellement de Garde-Robe'],
        },
        cta: 'Obtenir un Devis',
        quoteModal: {
            title: 'Demander un Devis',
            body: 'Nous vous remercions de votre intérêt. Veuillez remplir notre formulaire de contact, et un chargé de compte dédié vous contactera pour discuter de vos besoins spécifiques.',
            cta: 'Aller au Formulaire'
        }
    },
    commitment: {
        title: 'Notre Promesse',
        boxes: [
            { title: 'Savoir-Faire Inégalé', description: 'Chaque couture compte. Nos artisans apportent des décennies d\'expérience pour créer des vêtements qui ne sont pas seulement portés, mais vécus.' },
            { title: 'Ajustements Locaux', description: 'Nous collaborons avec des tailleurs locaux pour fournir des ajustements finaux pratiques et précis, garantissant un tombé parfait où que vous soyez.' },
            { title: 'Satisfaction Client', description: 'Votre bonheur est la mesure de notre succès. Nous nous engageons à offrir une expérience fluide et satisfaisante du début à la fin.' },
        ]
    },
    pricing: {
        title: 'Tarifs Indicatifs',
        plans: [
            { name: 'Essentiel', features: ['Costume Deux-Pièces', 'Collection de Tissus Essentiels', 'Prise de Mesures Numérique'], modal: { title: 'Forfait Essentiel', body: 'L\'introduction parfaite au sur-mesure, offrant notre coupe et notre qualité signature avec une sélection de tissus essentiels.'} },
            { name: 'Affaires', features: ['Costume Deux-Pièces ou Pièces Séparées', 'Collection de Tissus Premium', 'Consultation de Style Personnelle'], modal: { title: 'Forfait Affaires', body: 'Conçu pour le professionnel moderne, ce forfait inclut une gamme plus large de tissus premium et une consultation personnelle pour définir votre style signature.'} },
            { name: 'Signature', features: ['Création de Garde-Robe Complète', 'Accès Tissus Exclusifs', 'Essayage Maître Tailleur'], modal: { title: 'Expérience Signature', body: 'L\'ultime voyage sur-mesure. Collaborez avec notre maître tailleur et accédez à des tissus exclusifs pour construire une garde-robe qui est indéniablement vôtre.'} },
        ],
        cta: 'Obtenir un Devis Personnalisé'
    },
    socialImpact: {
        title: 'Une Mission Au-delà de la Mode',
        text: '15% des bénéfices sont reversés à des organisations caritatives soutenant l\'éducation, le logement et le développement des compétences dans les communautés défavorisées.',
        quote: '« Chaque costume que nous créons contribue à bâtir un avenir plus solide. »',
        icons: [
            { title: 'Éducation', description: 'Financement de bourses et de programmes éducatifs pour libérer le potentiel.' },
            { title: 'Autonomisation', description: 'Soutien au développement des compétences et aux initiatives entrepreneuriales.' },
            { title: 'Développement', description: 'Contribution à des projets de logements sûrs et d\'infrastructures communautaires.' },
        ],
        cta: 'En Savoir Plus Sur Notre Impact',
        modal: {
            title: 'Notre Engagement pour le Changement Social',
            body: 'Chez SARTORIA, nous croyons que le vrai succès se partage. Notre programme d\'impact social n\'est pas une réflexion après coup ; il est tissé dans la trame de notre entreprise. Nous nous associons à des ONG approuvées et à fort impact pour garantir que nos contributions créent un changement significatif et durable dans les communautés qui en ont le plus besoin. En choisissant SARTORIA, vous devenez partenaire de cette mission.',
            partnerCta: 'Devenez Partenaire'
        }
    },
    testimonials: {
        title: 'Ce Que Disent Nos Clients',
        reviews: [
            { quote: 'L\'attention portée aux détails est tout simplement stupéfiante. Le meilleur costume que j\'ai jamais eu.', fullReview: 'L\'ensemble du processus, de la consultation initiale à l\'essayage final, était parfait. La qualité du tissu est de premier ordre et la coupe est impeccable. Le professionnalisme et la passion de l\'équipe sont évidents dans chaque interaction. Je ne pourrais être plus satisfait.', author: 'A. Thompson', role: 'PDG, Tech Innovators' },
            { quote: 'Sartoria a habillé toute notre équipe de direction. Professionnel, efficace, et une qualité exceptionnelle.', fullReview: 'Nous avions besoin d\'une image cohérente et de haute qualité pour notre direction. Sartoria a dépassé nos attentes. Ils ont géré l\'essayage de groupe avec une efficacité incroyable, et les produits finaux étaient impeccables. Un partenaire fantastique pour tout besoin d\'entreprise.', author: 'J. Chen', role: 'Directrice des Opérations' },
            { quote: 'Mon costume de mariage était un rêve devenu réalité. Merci d\'avoir rendu ma journée spéciale parfaite.', fullReview: 'J\'étais nerveux à l\'idée de faire faire un costume sur mesure pour mon mariage, mais l\'équipe de Sartoria m\'a mis complètement à l\'aise. Ils ont écouté ma vision et ont créé un smoking plus beau que je n\'aurais pu l\'imaginer. Il était parfaitement ajusté et j\'ai reçu énormément de compliments.', author: 'M. Rodriguez', role: 'Le Marié' },
        ],
        expand: 'Lire l\'avis complet'
    },
    faq: {
        title: 'Questions Fréquemment Posées',
        questions: [
            { question: 'Quel est le délai de livraison ?', answer: 'Notre délai de livraison standard est de 4 à 6 semaines à compter de la session de mesures finales. Nous proposons également un service accéléré moyennant des frais supplémentaires.' },
            { question: 'Quelle est votre politique de retouches ?', answer: 'Nous offrons des ajustements locaux gratuits dans les 30 jours suivant la livraison pour garantir que votre vêtement vous va parfaitement. Votre satisfaction est notre garantie.' },
            { question: 'Quelles garanties offrez-vous ?', answer: 'Nous garantissons la qualité de notre savoir-faire et de nos matériaux. Si vous n\'êtes pas entièrement satisfait de la coupe ou de la qualité de votre vêtement, nous travaillerons avec vous pour y remédier.' },
            { question: 'D\'où proviennent vos tissus ?', answer: 'Nous nous associons à des filatures prestigieuses du monde entier, réputées pour leur qualité et leurs normes de production éthiques.' },
            { question: 'Comment entretenir mon costume ?', answer: 'Nous fournissons des instructions d\'entretien détaillées avec chaque vêtement. Généralement, nous recommandons un nettoyage à sec professionnel et un rangement approprié sur un cintre de qualité.' },
            { question: 'Quels moyens de paiement acceptez-vous ?', answer: 'Nous acceptons toutes les principales cartes de crédit, les virements bancaires et certains modes de paiement numériques.' },
            { question: 'Comment puis-je prendre rendez-vous ?', answer: 'Vous pouvez demander un rendez-vous via le formulaire de contact sur notre site web. Un styliste vous contactera pour confirmer les détails.' },
            { question: 'Comment mes données sont-elles protégées ?', answer: 'Nous adhérons à des réglementations strictes sur la confidentialité des données. Vos données personnelles et de mesure sont cryptées et utilisées uniquement dans le but de créer et de livrer vos vêtements.' },
        ],
    },
    contact: {
        title: 'Commencez Votre Voyage Sur-Mesure',
        form: {
            name: 'Nom Complet',
            company: 'Société (Facultatif)',
            email: 'Adresse E-mail',
            phone: 'Numéro de Téléphone',
            city: 'Ville / Région',
            message: 'Votre Message',
            type: 'Type de Demande',
            b2b: 'Demande B2B',
            b2c: 'Demande Personnelle (B2C)',
            consent: 'J\'accepte le traitement de mes données personnelles tel que décrit dans la Politique de Confidentialité.',
            submit: 'Envoyer le Message',
            success: 'Message envoyé avec succès ! Nous vous contacterons sous peu.',
            error: 'Veuillez remplir tous les champs obligatoires et accepter les conditions.',
        },
        or: 'ou contactez-nous directement',
        whatsapp: 'Discuter sur WhatsApp',
        call: 'Nous Appeler',
        download: 'Télécharger le Catalogue (PDF)',
    },
    footer: {
        tagline: 'SARTORIA',
        donation: '15% des bénéfices sont reversés à des organisations caritatives pour l\'éducation et le développement.',
        hq: 'Siège Social & Atelier',
        links: {
            legal: 'Mentions Légales',
            terms: 'Conditions d\'Utilisation',
            privacy: 'Politique de Confidentialité',
            cookies: 'Paramètres des Cookies',
        },
    },
    cookieBanner: {
        text: 'Nous utilisons des cookies pour améliorer votre expérience. En continuant à visiter ce site, vous acceptez notre utilisation des cookies.',
        accept: 'Accepter',
        decline: 'Refuser',
    },
  }
};
