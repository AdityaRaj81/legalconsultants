'use client';

import { motion } from 'framer-motion';
import { Scale, Menu, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/services', label: 'Services' },
        { href: '/blog', label: 'Blog' },
        { href: '/links', label: 'Resources' },
        { href: '/contact', label: 'Contact' },
    ];

    const isActive = (path: string) => pathname === path;

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="sticky top-0 z-50 glass-effect"
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="group flex items-center space-x-3">
                        <Scale className="w-10 h-10 text-stamp flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />
                        <div className="flex flex-col leading-none">
                            <h1 className="text-2xl md:text-3xl font-typewriter font-bold text-navy tracking-tight">
                                A & A LEGAL
                            </h1>
                            <span
                                className="text-[10px] md:text-xs font-mono text-navy/70 uppercase"
                                style={{ letterSpacing: '0.42em' }}
                            >
                                CONSULTANCY
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href}>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider transition-colors ${isActive(link.href)
                                            ? 'text-paper bg-navy'
                                            : 'text-navy hover:text-stamp'
                                        }`}
                                >
                                    {link.label}
                                </motion.button>
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-navy hover:text-stamp transition-colors"
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden mt-4 pt-4 border-t-2 border-navy/20"
                    >
                        <div className="flex flex-col space-y-2">
                            {navLinks.map((link) => (
                                <Link key={link.href} href={link.href}>
                                    <button
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`w-full text-left px-4 py-3 font-mono text-sm font-bold uppercase tracking-wider transition-colors ${isActive(link.href)
                                                ? 'text-paper bg-navy'
                                                : 'text-navy hover:bg-navy/10'
                                            }`}
                                    >
                                        {link.label}
                                    </button>
                                </Link>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </div>
        </motion.header>
    );
}
