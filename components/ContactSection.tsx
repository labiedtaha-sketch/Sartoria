
import React, { useState, forwardRef } from 'react';
import { WhatsAppIcon, PhoneIcon, DownloadIcon } from './Icons';

interface ContactProps {
    id: string;
    content: {
        title: string;
        form: { [key: string]: string };
        or: string;
        whatsapp: string;
        call: string;
        download: string;
    };
    onCatalogueClick: (content: React.ReactNode) => void;
}

const ContactSection = forwardRef<HTMLElement, ContactProps>(({ id, content, onCatalogueClick }, ref) => {
    const [formData, setFormData] = useState({
        name: '', company: '', email: '', phone: '', city: '', message: '', type: 'b2c', consent: false
    });
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, message, consent } = formData;
        if (!name || !email || !message || !consent) {
            setStatus('error');
            return;
        }
        // TODO: Integrate with CRM API
        setStatus('success');
        setFormData({ name: '', company: '', email: '', phone: '', city: '', message: '', type: 'b2c', consent: false });
        setTimeout(() => setStatus('idle'), 5000);
    };

    return (
        <section ref={ref} id={id} className="py-20 bg-beige">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-serif text-center font-bold text-charcoal mb-12">{content.title}</h2>
                <div className="grid lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-3 bg-white p-8 rounded-lg shadow-lg">
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div><label htmlFor="name" className="block text-sm font-medium text-gray-700">{content.form.name} *</label><input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold" /></div>
                                <div><label htmlFor="company" className="block text-sm font-medium text-gray-700">{content.form.company}</label><input type="text" name="company" id="company" value={formData.company} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold" /></div>
                                <div><label htmlFor="email" className="block text-sm font-medium text-gray-700">{content.form.email} *</label><input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold" /></div>
                                <div><label htmlFor="phone" className="block text-sm font-medium text-gray-700">{content.form.phone}</label><input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold" /></div>
                                <div className="sm:col-span-2"><label htmlFor="city" className="block text-sm font-medium text-gray-700">{content.form.city}</label><input type="text" name="city" id="city" value={formData.city} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold" /></div>
                                <div className="sm:col-span-2"><label htmlFor="message" className="block text-sm font-medium text-gray-700">{content.form.message} *</label><textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold"></textarea></div>
                                <div className="sm:col-span-2"><label htmlFor="type" className="block text-sm font-medium text-gray-700">{content.form.type}</label><select name="type" id="type" value={formData.type} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-gold focus:border-gold sm:text-sm rounded-md"><option value="b2c">{content.form.b2c}</option><option value="b2b">{content.form.b2b}</option></select></div>
                                <div className="sm:col-span-2 flex items-start"><div className="flex items-center h-5"><input id="consent" name="consent" type="checkbox" checked={formData.consent} onChange={handleChange} required className="focus:ring-gold h-4 w-4 text-gold border-gray-300 rounded" /></div><div className="ml-3 text-sm"><label htmlFor="consent" className="font-medium text-gray-700">{content.form.consent}</label></div></div>
                            </div>
                            <div className="mt-6">
                                <button type="submit" className="w-full bg-gold text-white py-3 px-4 rounded-md shadow-sm hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold font-semibold">{content.form.submit}</button>
                            </div>
                            {status === 'success' && <p className="mt-4 text-center text-green-600">{content.form.success}</p>}
                            {status === 'error' && <p className="mt-4 text-center text-red-600">{content.form.error}</p>}
                        </form>
                    </div>
                    <div className="lg:col-span-2 space-y-8">
                        <h3 className="text-xl font-semibold text-charcoal text-center">{content.or}</h3>
                        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex items-center bg-white p-4 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all group"><WhatsAppIcon className="h-10 w-10 text-green-500 mr-4"/><div><p className="font-semibold text-charcoal">{content.whatsapp}</p><p className="text-sm text-gray-500">Quick inquiries & support</p></div></a>
                        <a href="tel:+1234567890" className="flex items-center bg-white p-4 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all group"><PhoneIcon className="h-10 w-10 text-blue-500 mr-4"/><div><p className="font-semibold text-charcoal">{content.call}</p><p className="text-sm text-gray-500">Speak with a stylist</p></div></a>
                        <button onClick={() => onCatalogueClick(<p>Catalogue modal content here.</p>)} className="w-full flex items-center bg-white p-4 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all group"><DownloadIcon className="h-10 w-10 text-red-500 mr-4"/><div><p className="font-semibold text-charcoal">{content.download}</p><p className="text-sm text-gray-500">View our latest collection</p></div></button>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default ContactSection;
