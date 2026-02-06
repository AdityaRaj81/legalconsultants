'use client';

import { motion } from 'framer-motion';
import { Scale, AlertTriangle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function DisclaimerPage() {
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
                    <Scale className="w-16 h-16 text-stamp  mx-auto mb-6" />
                    <h1 className="text-4xl md:text-6xl font-typewriter font-bold text-ink mb-6">
                        <span className="legal-underline">Legal Disclaimer</span>
                    </h1>
                    <p className="text-lg md:text-xl font-mono text-ink/80 leading-relaxed">
                        Important information regarding the use of this website
                    </p>
                </motion.div>
            </section>

            {/* Disclaimer Content */}
            <section className="container mx-auto px-6 py-12 pb-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="legal-card double-border space-y-8">
                        {/* Notice Box */}
                        <div className="p-4 bg-stamp/10 border-2 border-stamp flex gap-4 items-start">
                            <AlertTriangle className="w-6 h-6 text-stamp flex-shrink-0 mt-1" />
                            <p className="font-mono text-sm text-ink leading-relaxed">
                                <strong>Please read this disclaimer carefully before using this website.</strong> By accessing and using this website, you acknowledge that you have read, understood, and agree to be bound by the terms of this disclaimer.
                            </p>
                        </div>

                        {/* Bar Council of India Compliance */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                Bar Council of India Compliance
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    This website has been created only for the purposes of dissemination of basic information on <strong>A & A Legal Consultancy</strong>; information which is otherwise available on the internet, various public platforms and social media.
                                </p>
                                <p>
                                    As per the rules of the <strong>Bar Council of India</strong>, we are not permitted to solicit work or advertise. By accessing this website, you acknowledge that:
                                </p>
                                <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li>You have sought information about A & A Legal Consultancy of your own free will</li>
                                    <li>There is no solicitation, advertisement, or inducement by A & A Legal Consultancy</li>
                                    <li>The information is provided at your specific request</li>
                                    <li>Your use of this website is entirely voluntary</li>
                                </ul>
                            </div>
                        </div>

                        {/* No Attorney-Client Relationship */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                No Attorney-Client Relationship
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    The information provided on this website does not, and is not intended to, constitute legal advice. All information, content, and materials available on this site are for <strong>general informational purposes only</strong>.
                                </p>
                                <p>
                                    Merely visiting this website, sending us an email, or filling out a contact form does <strong>NOT</strong> create an attorney-client relationship between you and A & A Legal Consultancy.
                                </p>
                                <p>
                                    An attorney-client relationship is established only after:
                                </p>
                                <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li>A formal consultation</li>
                                    <li>Mutual agreement on the scope of representation</li>
                                    <li>Execution of a written engagement agreement</li>
                                    <li>Payment of agreed consultation fees (if applicable)</li>
                                </ul>
                            </div>
                        </div>

                        {/* Accuracy of Information */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                Accuracy and Currency of Information
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    Careful attention has been given to ensure that the information provided herein is accurate and up-to-date. However, <strong>A & A Legal Consultancy</strong> is not responsible for any reliance that a reader places on such information and shall not be liable for any loss or damage caused due to any inaccuracy or error in any of the information so provided.
                                </p>
                                <p>
                                    Laws, regulations, and judicial interpretations are subject to change. The information on this website may not reflect the most current legal developments. We recommend consulting with a qualified legal professional before taking any action based on information found on this website.
                                </p>
                            </div>
                        </div>

                        {/* No Guarantees or Warranties */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                No Guarantees or Warranties
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    <strong>A & A Legal Consultancy</strong> makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information, services, or related graphics contained on this website.
                                </p>
                                <p>
                                    We do not guarantee:
                                </p>
                                <ul className="list-disc list-inside space-y-2 pl-4">
                                    <li>Any specific outcome or result in legal matters</li>
                                    <li>That our services will meet your specific requirements</li>
                                    <li>That our website will be uninterrupted or error-free</li>
                                    <li>The accuracy of any information obtained through this website</li>
                                </ul>
                            </div>
                        </div>

                        {/* Limitation of Liability */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                Limitation of Liability
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    <strong>A & A Legal Consultancy</strong> is not liable for any consequence of any action taken by the user relying on material/information provided under this website.
                                </p>
                                <p>
                                    In no event shall A & A Legal Consultancy be liable for any direct, indirect, incidental, special, consequential, or exemplary damages arising from your use of this website or reliance on any information provided.
                                </p>
                            </div>
                        </div>

                        {/* Third-Party Links */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                Third-Party Links and Resources
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    This website may contain links to third-party websites or resources. These links are provided for your convenience only. <strong>A & A Legal Consultancy</strong> has no control over the content of those sites or resources and accepts no responsibility for them or for any loss or damage that may arise from your use of them.
                                </p>
                            </div>
                        </div>

                        {/* Jurisdiction */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                Jurisdiction
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    This disclaimer and any disputes arising from the use of this website shall be governed by and construed in accordance with the laws of India.
                                </p>
                                <p>
                                    Any legal action or proceeding related to this website shall be brought exclusively in the courts located in Patna, Bihar, and you consent to the jurisdiction of such courts.
                                </p>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div>
                            <h2 className="text-2xl font-typewriter font-bold text-ink mb-4 border-b-2 border-stamp pb-2">
                                Questions About This Disclaimer
                            </h2>
                            <div className="font-mono text-base text-ink/80 leading-relaxed space-y-4">
                                <p>
                                    If you have any questions about this disclaimer or need clarification on any point, please contact us at:
                                </p>
                                <div className="p-4 bg-navy/5 border border-navy/20">
                                    <p className="font-bold">A & A Legal Consultancy</p>
                                    <p>Civil Court Barh, District Patna, Bihar - 803213</p>
                                    <p>Email: contact@arunlegalconsultants.in</p>
                                </div>
                            </div>
                        </div>

                        {/* Last Updated */}
                        <div className="pt-6 border-t-2 border-navy/20">
                            <p className="font-mono text-sm text-ink/60 italic text-center">
                                Last Updated: February 6, 2026
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
}
