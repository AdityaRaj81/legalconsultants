'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Scale, BookOpen, Download, Building2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LinksPage() {
    const eCourtLinks = [
        {
            title: 'Patna High Court',
            url: 'https://patnahighcourt.gov.in/',
            description: 'Official website of the High Court of Judicature at Patna',
        },
        {
            title: 'District Courts of Bihar',
            url: 'http://districts.ecourts.gov.in/bihar',
            description: 'e-Courts platform for district courts across Bihar',
        },
        {
            title: 'National Judicial Data Grid (NJDG)',
            url: 'https://njdg.ecourts.gov.in/njdgnew/',
            description: 'National database of pending and disposed cases',
        },
        {
            title: 'e-Filing Portal',
            url: 'https://efiling.ecourts.gov.in/',
            description: 'Online case filing system for courts in India',
        },
    ];

    const constitutionalResources = [
        {
            title: 'Constitution of India (Official)',
            url: 'https://www.india.gov.in/my-government/constitution-india',
            description: 'Official Government of India portal',
        },
        {
            title: 'Constitution PDF (English)',
            url: 'https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/05/2023050195.pdf',
            description: 'Download full text of the Constitution',
        },
        {
            title: 'Bare Acts & Laws',
            url: 'https://legislative.gov.in/',
            description: 'Central & State legislation database',
        },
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
                    <BookOpen className="w-16 h-16 text-stamp mx-auto mb-6" />
                    <h1 className="text-4xl md:text-6xl font-typewriter font-bold text-navy mb-6">
                        <span className="legal-underline">Helpful Resources</span>
                    </h1>
                    <p className="text-lg md:text-xl font-mono text-ink/80 leading-relaxed">
                        Public information and official links for legal research and court access
                    </p>
                </motion.div>
            </section>

            {/* Preamble Section - Top Placement */}
            <section className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="legal-card double-border bg-gradient-to-br from-paper to-paper-dark relative overflow-hidden">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-stamp via-navy to-stamp"></div>
                        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-stamp via-navy to-stamp"></div>

                        {/* Header */}
                        <div className="text-center mb-8 pt-6">
                            <Scale className="w-12 h-12 text-stamp mx-auto mb-4" />
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-2 tracking-wide">
                                PREAMBLE
                            </h2>
                            <p className="font-serif text-sm text-ink/60 uppercase tracking-widest">
                                The Constitution of India
                            </p>
                        </div>

                        {/* Preamble Text - Stylized */}
                        <div className="px-6 md:px-12 pb-8">
                            <p className="font-serif text-lg md:text-xl text-ink leading-relaxed text-justify" style={{ textIndent: '2rem' }}>
                                <span className="text-4xl font-bold text-navy float-left mr-2 leading-none">W</span>E, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a&nbsp;
                                <strong className="text-navy">SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC</strong>&nbsp;
                                and to secure to all its citizens:
                            </p>

                            <div className="mt-6 space-y-3 font-serif text-base md:text-lg text-ink pl-8">
                                <p><strong className="text-navy">JUSTICE</strong>, social, economic and political;</p>
                                <p><strong className="text-navy">LIBERTY</strong> of thought, expression, belief, faith and worship;</p>
                                <p><strong className="text-navy">EQUALITY</strong> of status and of opportunity;</p>
                                <p>and to promote among them all</p>
                                <p><strong className="text-navy">FRATERNITY</strong> assuring the dignity of the individual and the unity and integrity of the Nation;</p>
                            </div>

                            <p className="mt-6 font-serif text-base md:text-lg text-ink text-justify uppercase tracking-wide">
                                In our Constituent Assembly this twenty-sixth day of November, 1949, do hereby&nbsp;
                                <strong className="text-stamp">ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.</strong>
                            </p>
                        </div>

                        {/* Download Button */}
                        <div className="text-center pb-6">
                            <a
                                href="https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/05/2023050195.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-navy text-paper px-6 py-3 font-typewriter font-bold uppercase tracking-wider hover:bg-navy/90 transition-colors"
                            >
                                <Download className="w-5 h-5" />
                                Download Full Constitution (PDF)
                            </a>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Resources Grid */}
            <section className="container mx-auto px-6 py-12 pb-20">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                    {/* Column 1: E-Court Links */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <Building2 className="w-8 h-8 text-stamp" />
                                <h2 className="text-2xl md:text-3xl font-typewriter font-bold text-navy">
                                    E-Court Services
                                </h2>
                            </div>
                            <p className="font-mono text-sm text-ink/70">
                                Direct links to court websites and case information systems
                            </p>
                        </div>

                        <div className="space-y-4">
                            {eCourtLinks.map((link, index) => (
                                <motion.a
                                    key={link.title}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="block legal-card group hover:border-navy hover:shadow-xl transition-all"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-grow">
                                            <h3 className="font-typewriter font-bold text-navy mb-2 group-hover:text-stamp transition-colors">
                                                {link.title}
                                            </h3>
                                            <p className="font-mono text-xs text-ink/70 leading-relaxed">
                                                {link.description}
                                            </p>
                                        </div>
                                        <ExternalLink className="w-5 h-5 text-navy group-hover:text-stamp transition-colors flex-shrink-0" />
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Column 2: Constitutional Resources */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <BookOpen className="w-8 h-8 text-stamp" />
                                <h2 className="text-2xl md:text-3xl font-typewriter font-bold text-navy">
                                    Constitutional Resources
                                </h2>
                            </div>
                            <p className="font-mono text-sm text-ink/70">
                                Access to fundamental legal texts and legislation
                            </p>
                        </div>

                        <div className="space-y-4">
                            {constitutionalResources.map((link, index) => (
                                <motion.a
                                    key={link.title}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="block legal-card group hover:border-navy hover:shadow-xl transition-all"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-grow">
                                            <h3 className="font-typewriter font-bold text-navy mb-2 group-hover:text-stamp transition-colors">
                                                {link.title}
                                            </h3>
                                            <p className="font-mono text-xs text-ink/70 leading-relaxed">
                                                {link.description}
                                            </p>
                                        </div>
                                        <ExternalLink className="w-5 h-5 text-navy group-hover:text-stamp transition-colors flex-shrink-0" />
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Disclaimer */}
            <section className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto p-6 bg-navy/5 border-2 border-navy/20"
                >
                    <p className="font-mono text-sm text-ink/70 text-center leading-relaxed">
                        <strong className="text-navy">Note:</strong> These links are provided for public information purposes only. A & A Legal Consultancy is not responsible for the content or availability of external websites. All links lead to official government and judicial platforms.
                    </p>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
}
