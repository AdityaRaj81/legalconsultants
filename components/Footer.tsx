import Link from 'next/link';
import { Scale } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-navy text-paper mt-20">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Column 1: Brand */}
                    <div>
                        <div className="flex flex-col mb-4">
                            <div className="flex items-center space-x-2">
                                <Scale className="w-8 h-8 text-stamp" />
                                <div>
                                    <h4 className="text-xl font-typewriter font-bold leading-none">A & A LEGAL</h4>
                                    <span
                                        className="text-[10px] font-mono uppercase text-paper/70"
                                        style={{ letterSpacing: '0.42em' }}
                                    >
                                        CONSULTANCY
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className="font-mono text-sm text-paper/70 leading-relaxed italic">
                            "Bridging the gap between the Gavel and the Code."
                        </p>
                        <p className="font-mono text-xs text-paper/60 mt-2">
                            Professional legal services in Barh, Patna.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="font-typewriter font-bold text-lg mb-4">Quick Links</h4>
                        <div className="space-y-2 font-mono text-sm">
                            <Link href="/" className="block hover:text-stamp transition-colors">Home</Link>
                            <Link href="/about" className="block hover:text-stamp transition-colors">About Us</Link>
                            <Link href="/services" className="block hover:text-stamp transition-colors">Services</Link>
                            <Link href="/blog" className="block hover:text-stamp transition-colors">Blog</Link>
                            <Link href="/links" className="block hover:text-stamp transition-colors">Resources</Link>
                            <Link href="/contact" className="block hover:text-stamp transition-colors">Contact</Link>
                            <Link href="/disclaimer" className="block hover:text-stamp transition-colors">Disclaimer</Link>
                        </div>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <h4 className="font-typewriter font-bold text-lg mb-4">Contact</h4>
                        <div className="space-y-2 font-mono text-sm">
                            <p>Civil Court Barh</p>
                            <p>District Patna, Bihar - 803213</p>
                            <p className="pt-2">
                                <a href="mailto:contact@arunlegalconsultants.in" className="hover:text-stamp transition-colors">
                                    contact@arunlegalconsultants.in
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-paper/20 mt-8 pt-8">
                    {/* BCI Mini Disclaimer */}
                    <div className="mb-6 p-4 bg-paper/5 border border-paper/20">
                        <p className="font-mono text-xs text-paper/70 leading-relaxed text-center">
                            <strong className="text-stamp">Disclaimer:</strong> This website is for informational purposes only and does not constitute legal advice or create an attorney-client relationship. As per Bar Council of India rules, we do not solicit work or advertise. The information is provided at your request.
                        </p>
                    </div>

                    {/* Copyright */}
                    <p className="font-mono text-sm text-paper/60 text-center">
                        © {new Date().getFullYear()} A & A Legal Consultancy. All rights reserved.
                    </p>
                    <p className="font-mono text-xs text-paper/50 mt-2 text-center">
                        Professional Legal Services | Civil Court Barh, Patna
                    </p>
                </div>
            </div>
        </footer>
    );
}
