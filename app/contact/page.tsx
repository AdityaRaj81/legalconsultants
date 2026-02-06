'use client';

import { motion } from 'framer-motion';
import {
    MapPin,
    Mail,
    Phone,
    Clock,
    Send,
    CheckCircle
} from 'lucide-react';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface FormData {
    name: string;
    email: string;
    phone: string;
    caseType: string;
    preferredDate: string;
    message: string;
}

export default function ContactPage() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        caseType: '',
        preferredDate: '',
        message: '',
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement actual form submission logic
        console.log('Form submitted:', formData);
        setIsSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                name: '',
                email: '',
                phone: '',
                caseType: '',
                preferredDate: '',
                message: '',
            });
        }, 3000);
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Office Address',
            details: ['Civil Court Barh', 'District Patna, Bihar', 'India - 803213'],
        },
        {
            icon: Mail,
            title: 'Email',
            details: ['contact@arunlegalconsultants.in'],
            link: 'mailto:contact@arunlegalconsultants.in',
        },
        {
            icon: Phone,
            title: 'Phone',
            details: ['+91 XXXXX XXXXX'],
            link: 'tel:+91XXXXXXXXXX',
        },
        {
            icon: Clock,
            title: 'Working Hours',
            details: ['Monday - Saturday', '10:00 AM - 6:00 PM', 'Sunday: By Appointment'],
        },
    ];

    const caseTypes = [
        'Civil Litigation',
        'Property Dispute',
        'Cyber Crime',
        'Documentation',
        'Legal Tech Solution',
        'Other',
    ];

    return (
        <div className="min-h-screen bg-paper bg-paper-texture">
            <Header />

            {/* Page Header */}
            <section className="container mx-auto px-6 py-16 md:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h1 className="text-4xl md:text-6xl font-typewriter font-bold text-ink mb-6">
                        <span className="legal-underline">Get in Touch</span>
                    </h1>
                    <p className="text-lg md:text-xl font-mono text-ink/80 leading-relaxed">
                        Ready to discuss your legal needs? We&apos;re here to help.
                    </p>
                </motion.div>
            </section>

            {/* Main Content: Split Layout */}
            <section className="container mx-auto px-6 py-12 pb-20">
                <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">

                    {/* Left Side: Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="legal-card double-border">
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-6">
                                Contact Information
                            </h2>

                            <div className="space-y-6">
                                {contactInfo.map((info, index) => {
                                    const Icon = info.icon;
                                    return (
                                        <div key={index} className="flex gap-4">
                                            <div className="w-12 h-12 rounded-full bg-stamp/10 border-2 border-stamp flex items-center justify-center flex-shrink-0">
                                                <Icon className="w-6 h-6 text-stamp" />
                                            </div>
                                            <div>
                                                <h3 className="font-typewriter font-bold text-ink mb-1">
                                                    {info.title}
                                                </h3>
                                                {info.link ? (
                                                    <a
                                                        href={info.link}
                                                        className="font-mono text-sm text-stamp hover:underline"
                                                    >
                                                        {info.details[0]}
                                                    </a>
                                                ) : (
                                                    info.details.map((detail, idx) => (
                                                        <p key={idx} className="font-mono text-sm text-ink/70">
                                                            {detail}
                                                        </p>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="legal-card double-border aspect-video flex items-center justify-center bg-navy/5"
                        >
                            <div className="text-center">
                                <MapPin className="w-16 h-16 text-stamp mx-auto mb-4" />
                                <p className="font-typewriter text-lg text-ink mb-2">
                                    Civil Court Barh
                                </p>
                                <p className="font-mono text-sm text-ink/70">
                                    District Patna, Bihar
                                </p>
                                <p className="font-mono text-xs text-ink/50 mt-2">
                                    [Google Maps Integration]
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side: Appointment Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="legal-card double-border">
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-6">
                                Digital Appointment Form
                            </h2>

                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <CheckCircle className="w-20 h-20 text-stamp mx-auto mb-4" />
                                    <h3 className="text-2xl font-typewriter font-bold text-ink mb-2">
                                        Thank You!
                                    </h3>
                                    <p className="font-mono text-ink/70">
                                        Your appointment request has been received. We&apos;ll contact you soon.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name Field */}
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block font-typewriter font-bold text-ink mb-2"
                                        >
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-paper border-2 border-navy font-mono text-ink focus:outline-none focus:border-stamp transition-colors"
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    {/* Email Field */}
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block font-typewriter font-bold text-ink mb-2"
                                        >
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-paper border-2 border-navy font-mono text-ink focus:outline-none focus:border-stamp transition-colors"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    {/* Phone Field */}
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="block font-typewriter font-bold text-ink mb-2"
                                        >
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-paper border-2 border-navy font-mono text-ink focus:outline-none focus:border-stamp transition-colors"
                                            placeholder="+91 XXXXX XXXXX"
                                        />
                                    </div>

                                    {/* Case Type Dropdown */}
                                    <div>
                                        <label
                                            htmlFor="caseType"
                                            className="block font-typewriter font-bold text-ink mb-2"
                                        >
                                            Case Type *
                                        </label>
                                        <select
                                            id="caseType"
                                            name="caseType"
                                            value={formData.caseType}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-paper border-2 border-navy font-mono text-ink focus:outline-none focus:border-stamp transition-colors"
                                        >
                                            <option value="">Select case type...</option>
                                            {caseTypes.map((type) => (
                                                <option key={type} value={type}>
                                                    {type}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Preferred Date */}
                                    <div>
                                        <label
                                            htmlFor="preferredDate"
                                            className="block font-typewriter font-bold text-ink mb-2"
                                        >
                                            Preferred Consultation Date
                                        </label>
                                        <input
                                            type="date"
                                            id="preferredDate"
                                            name="preferredDate"
                                            value={formData.preferredDate}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-paper border-2 border-navy font-mono text-ink focus:outline-none focus:border-stamp transition-colors"
                                        />
                                    </div>

                                    {/* Message Field */}
                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="block font-typewriter font-bold text-ink mb-2"
                                        >
                                            Brief Description of Your Case
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={4}
                                            className="w-full px-4 py-3 bg-paper border-2 border-navy font-mono text-ink focus:outline-none focus:border-stamp transition-colors resize-none"
                                            placeholder="Please provide a brief overview of your legal matter..."
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="btn-primary w-full group flex items-center justify-center gap-2"
                                    >
                                        <span>Submit Appointment Request</span>
                                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>

                                    {/* Privacy Notice */}
                                    <p className="font-mono text-xs text-ink/60 text-center leading-relaxed">
                                        By submitting this form, you agree to our privacy policy.
                                        All information is kept strictly confidential.
                                    </p>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Additional Info Section */}
            <section className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto legal-card double-border text-center"
                >
                    <h3 className="text-2xl md:text-3xl font-typewriter font-bold mb-4 text-ink">
                        Prefer a Direct Call?
                    </h3>
                    <p className="font-mono text-base text-ink/80 mb-6">
                        For urgent matters or immediate consultation, feel free to call us directly.
                    </p>
                    <a href="tel:+91XXXXXXXXXX">
                        <button className="btn-secondary text-lg px-8 py-4">
                            <Phone className="inline w-5 h-5 mr-2" />
                            Call Now
                        </button>
                    </a>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
}
