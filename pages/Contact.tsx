import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../constants';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        city: '',
        experience: 'Beginner',
        segment: 'Equity'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you! Our team will contact you shortly.");
        // Integration logic would go here
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="bg-brand-navy py-16 text-center text-white">
                <h1 className="text-4xl font-bold">Get In Touch</h1>
                <p className="mt-4 text-slate-300">Have questions? We are here to help.</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-brand-navy mb-6">Contact Information</h2>
                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="bg-brand-gold/10 p-3 rounded-lg text-brand-gold">
                                    <Phone size={24} />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-brand-navy">Phone Support</h3>
                                    <p className="text-slate-600 mt-1">Mon-Fri from 9am to 5pm</p>
                                    <p className="text-brand-navy font-bold mt-1">{CONTACT_PHONE}</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-brand-gold/10 p-3 rounded-lg text-brand-gold">
                                    <Mail size={24} />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-brand-navy">Email</h3>
                                    <p className="text-slate-600 mt-1">For general inquiries</p>
                                    <p className="text-brand-navy font-bold mt-1">{CONTACT_EMAIL}</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-brand-gold/10 p-3 rounded-lg text-brand-gold">
                                    <MapPin size={24} />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-brand-navy">Office</h3>
                                    <p className="text-slate-600 mt-1">
                                        202, DC Chamber, <br />
                                        Guna Road, Maksi, <br />
                                        Indore (M.P)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            {/* Google Maps Placeholder */}
                            <div className="bg-slate-200 w-full h-64 rounded-xl flex items-center justify-center text-slate-500">
                                [Google Maps Embed Would Go Here]
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h2 className="text-2xl font-bold text-brand-navy mb-6">Request a Free Trial</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                                        placeholder="+91 98765..."
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                                        placeholder="Mumbai"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Experience</label>
                                    <select
                                        name="experience"
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-white"
                                        onChange={handleChange}
                                    >
                                        <option>Beginner (0-1 yr)</option>
                                        <option>Intermediate (1-3 yrs)</option>
                                        <option>Pro (3+ yrs)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Interested Segment</label>
                                    <select
                                        name="segment"
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-white"
                                        onChange={handleChange}
                                    >
                                        <option>Intraday Equity</option>
                                        <option>Options Trading</option>
                                        <option>Swing/Delivery</option>
                                        <option>Portfolio Advisory</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="w-full py-3 bg-brand-navy text-white font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-lg">
                                Submit Request
                            </button>
                            <p className="text-xs text-slate-500 text-center">
                                By submitting, you agree to receive market updates and calls via SMS/WhatsApp.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
