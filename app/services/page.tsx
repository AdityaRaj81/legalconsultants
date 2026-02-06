'use client';

import { motion } from 'framer-motion';
import {
    Scale,
    FileText,
    Shield,
    Code,
    CheckCircle,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface ServiceFeature {
    title: string;
    description: string;
}

interface Service {
    id: number;
    title: string;
    subtitle: string;
    icon: any;
    description: string;
    features: ServiceFeature[];
}

export default function ServicesPage() {
    const [expandedService, setExpandedService] = useState<number | null>(null);

    const services: Service[] = [
        {
            id: 1,
            title: 'The Tech-Enabled Law Firm',
            subtitle: 'Smart Advocacy',
            icon: Scale,
            description: 'Digitizing traditional practice in Barh/Patna courts with modern infrastructure and automated client communication.',
            features: [
                {
                    title: 'Premium Corporate-Style Chambers',
                    description: 'Professional consultation rooms equipped with digital presentation systems for client meetings.',
                },
                {
                    title: 'Automated Case Status Updates',
                    description: 'Real-time SMS/WhatsApp notifications for court dates, case progress, and important deadlines.',
                },
                {
                    title: 'Digital Repository',
                    description: 'Searchable database of land records, precedent judgments, and case documentation.',
                },
            ],
        },
        {
            id: 2,
            title: 'Legal Consultancy & Documentation',
            subtitle: 'Expert Drafting & Due Diligence',
            icon: FileText,
            description: 'Comprehensive legal documentation and verification services before litigation—preventing disputes through precision.',
            features: [
                {
                    title: 'Land & Property Due Diligence',
                    description: 'Combined technical survey and legal title verification for property transactions.',
                },
                {
                    title: 'Startup Registration Services',
                    description: 'Complete business registration including GST, FSSAI, Udyam, and other statutory compliance.',
                },
                {
                    title: 'High-Precision Drafting',
                    description: 'Bilingual (English/Hindi) rent agreements, sale deeds, partnership agreements, and NOCs.',
                },
            ],
        },
        {
            id: 3,
            title: 'Cyber Law & Digital Evidence',
            subtitle: 'Niche Expert Services',
            icon: Shield,
            description: 'Specialized guidance for cyber crimes, electronic evidence handling, and digital forensics—a rare expertise in regional courts.',
            features: [
                {
                    title: 'Online Fraud & Defamation Consultation',
                    description: 'Legal strategy for cyberbullying, online harassment, digital fraud, and social media disputes.',
                },
                {
                    title: 'Electronic Evidence Compliance',
                    description: 'Section 65B certificate procurement and handling of digital evidence for court admissibility.',
                },
                {
                    title: 'Advisory for Authorities',
                    description: 'Expert consultation for police investigations and civil matters involving digital evidence.',
                },
            ],
        },
        {
            id: 4,
            title: 'Legal-Tech Development',
            subtitle: 'Custom Software Solutions',
            icon: Code,
            description: 'Building technology products specifically for legal professionals—automating repetitive tasks and improving practice efficiency.',
            features: [
                {
                    title: 'Case Diary Management Apps',
                    description: 'Mobile applications for tracking hearings, client communications, and case timelines.',
                },
                {
                    title: 'Drafting Template Automation',
                    description: 'Software that generates customized legal documents from templates in seconds.',
                },
                {
                    title: 'Legal ERP Solutions',
                    description: 'Complete practice management systems for law firms including billing, client portal, and document management.',
                },
            ],
        },
    ];

    const toggleService = (id: number) => {
        setExpandedService(expandedService === id ? null : id);
    };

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
                        <span className="legal-underline">Our Services</span>
                    </h1>
                    <p className="text-lg md:text-xl font-mono text-ink/80 leading-relaxed">
                        Four core pillars that combine legal expertise with technological innovation.
                        Each service is designed to deliver measurable results.
                    </p>
                </motion.div>
            </section>

            {/* Services Grid */}
            <section className="container mx-auto px-6 py-12 pb-20">
                <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const isExpanded = expandedService === service.id;

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="legal-card double-border relative group"
                            >
                                {/* Stamp Number Badge */}
                                <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-stamp border-4 border-paper flex items-center justify-center">
                                    <span className="font-typewriter font-bold text-paper text-lg">
                                        {service.id}
                                    </span>
                                </div>

                                {/* Service Header */}
                                <div className="mb-6">
                                    <Icon className="w-14 h-14 text-stamp mb-4" />
                                    <h3 className="text-2xl font-typewriter font-bold text-ink mb-2">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm font-mono text-stamp uppercase tracking-wider mb-4">
                                        {service.subtitle}
                                    </p>
                                    <p className="font-mono text-base text-ink/80 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Toggle Button */}
                                <button
                                    onClick={() => toggleService(service.id)}
                                    className="w-full btn-secondary flex items-center justify-center gap-2 group"
                                >
                                    <span>{isExpanded ? 'Hide Details' : 'View Features'}</span>
                                    {isExpanded ? (
                                        <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                                    )}
                                </button>

                                {/* Expanded Features */}
                                {isExpanded && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="mt-6 pt-6 border-t-2 border-navy/20 space-y-4"
                                    >
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex gap-3">
                                                <CheckCircle className="w-6 h-6 text-stamp flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <h4 className="font-typewriter font-bold text-ink mb-1">
                                                        {feature.title}
                                                    </h4>
                                                    <p className="font-mono text-sm text-ink/70 leading-relaxed">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto legal-card double-border text-center"
                >
                    <h3 className="text-3xl md:text-4xl font-typewriter font-bold mb-6 text-ink">
                        Need a Custom Solution?
                    </h3>
                    <p className="font-mono text-lg text-ink/80 mb-8">
                        Every case is unique. Let&apos;s discuss how our services can be tailored to your specific requirements.
                    </p>
                    <a href="/contact">
                        <button className="btn-primary text-lg px-8 py-4">
                            Schedule a Consultation
                        </button>
                    </a>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
}
