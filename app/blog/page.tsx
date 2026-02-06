'use client';

import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, FileText, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    readTime: string;
    category: string;
}

export default function BlogPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Land Law', 'Criminal Law', 'Civil Rights', 'Property Law', 'Cyber Law'];

    const featuredPost: BlogPost = {
        id: 'sc-ancestral-property-2025',
        title: 'Key Supreme Court Judgments on Ancestral Property (2025)',
        excerpt:
            'Comprehensive analysis of recent landmark Supreme Court rulings on ancestral property rights, including daughters\' coparcenary rights under Hindu Succession Act, partition procedures, and the critical distinction between self-acquired and ancestral property.',
        author: 'Adv. Arun Kumar',
        date: 'January 28, 2026',
        readTime: '12 min read',
        category: 'Property Law',
    };

    const allPosts: BlogPost[] = [
        {
            id: 'land-revenue-bihar',
            title: 'A Guide to Land Revenue Records in Bihar',
            excerpt:
                'Complete guide to understanding land revenue records in Bihar, including Khatian, Khata, and mutation processes. Learn how to verify land ownership, obtain certified copies, and navigate the revenue administration system effectively.',
            author: 'Adv. Arun Kumar',
            date: 'February 3, 2026',
            readTime: '10 min read',
            category: 'Land Law',
        },
        {
            id: 'mutation-bihar',
            title: 'Understanding the Mutation Process of Land Records in Bihar',
            excerpt:
                'A comprehensive guide to the mutation (दाखिल ख़ारिज) process in Bihar, covering online application procedures, required documents, timeline, and common challenges faced by property owners.',
            author: 'Adv. Arun Kumar',
            date: 'February 5, 2026',
            readTime: '8 min read',
            category: 'Land Law',
        },
        {
            id: 'section-65b-evidence',
            title: 'Section 65B Compliance: Making Electronic Evidence Admissible in Court',
            excerpt:
                'Detailed guide on Section 65B of the Indian Evidence Act, electronic evidence certification requirements, and proper procedures for presenting digital evidence in civil and criminal proceedings.',
            author: 'Er. Aditya Raj',
            date: 'January 15, 2026',
            readTime: '7 min read',
            category: 'Cyber Law',
        },
        {
            id: 'constitutional-remedies',
            title: 'Understanding Constitutional Remedies and Fundamental Rights',
            excerpt:
                'An overview of constitutional remedies available to citizens under Articles 32 and 226, including writs of Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.',
            author: 'A & A Legal Team',
            date: 'December 10, 2025',
            readTime: '9 min read',
            category: 'Civil Rights',
        },
        {
            id: 'bail-procedures-criminal',
            title: 'Bail Procedures in Criminal Cases: A Practical Guide',
            excerpt:
                'Step-by-step explanation of bail procedures under CrPC, differences between regular bail, anticipatory bail, and interim bail, along with factors courts consider when granting bail.',
            author: 'Adv. Arun Kumar',
            date: 'November 22, 2025',
            readTime: '11 min read',
            category: 'Criminal Law',
        },
        {
            id: 'property-succession',
            title: 'Property Succession Laws: Hindu, Muslim, and Christian Perspectives',
            excerpt:
                'Comparative analysis of succession laws applicable to different communities in India, including intestate and testamentary succession rules and recent amendments.',
            author: 'A & A Legal Team',
            date: 'October 18, 2025',
            readTime: '14 min read',
            category: 'Property Law',
        },
    ];

    const filteredPosts = allPosts.filter((post) => {
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        const matchesSearch =
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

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
                    <h1 className="text-4xl md:text-6xl font-typewriter font-bold text-navy mb-6">
                        <span className="legal-underline">Legal Insights</span>
                    </h1>
                    <p className="text-lg md:text-xl font-mono text-ink/80 leading-relaxed">
                        Articles, guides, and updates on legal matters
                    </p>
                </motion.div>
            </section>

            {/* Search and Filter */}
            <section className="container mx-auto px-6 py-8">
                <div className="max-w-5xl mx-auto">
                    {/* Search Bar */}
                    <div className="mb-6">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/60" />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border-2 border-navy font-mono text-sm focus:outline-none focus:border-stamp transition-colors"
                            />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider transition-colors ${selectedCategory === category
                                        ? 'bg-navy text-paper'
                                        : 'bg-paper border-2 border-navy text-navy hover:bg-navy/10'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            <section className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="mb-6">
                        <span className="inline-block bg-stamp text-paper px-4 py-1 font-typewriter font-bold text-sm uppercase tracking-wider">
                            Featured Article
                        </span>
                    </div>

                    <div className="legal-card double-border bg-gradient-to-br from-paper to-paper-dark">
                        <div className="flex flex-col md:flex-row gap-8">
                            {/* Featured Post Icon/Image Placeholder */}
                            <div className="md:w-1/3 aspect-square bg-navy/10 border-2 border-navy flex items-center justify-center">
                                <FileText className="w-24 h-24 text-stamp" />
                            </div>

                            {/* Featured Post Content */}
                            <div className="md:w-2/3 flex flex-col">
                                <div className="flex flex-wrap gap-4 mb-4 text-sm font-mono text-ink/60">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        {featuredPost.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <User className="w-4 h-4" />
                                        {featuredPost.author}
                                    </span>
                                    <span className="px-2 py-1 bg-navy text-paper text-xs uppercase tracking-wider">
                                        {featuredPost.category}
                                    </span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-typewriter font-bold text-navy mb-4 leading-tight">
                                    {featuredPost.title}
                                </h2>

                                <p className="font-serif text-lg text-ink/80 leading-relaxed mb-6 flex-grow">
                                    {featuredPost.excerpt}
                                </p>

                                <Link href={`/blog/${featuredPost.id}`}>
                                    <button className="bg-navy text-paper px-6 py-3 font-typewriter font-bold uppercase tracking-wider hover:bg-navy/90 transition-colors group self-start">
                                        Read Full Article
                                        <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Recent Posts Grid */}
            <section className="container mx-auto px-6 py-12 pb-20">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-3xl md:text-4xl font-typewriter font-bold text-navy text-center mb-12">
                        <span className="legal-underline">Recent Articles</span>
                    </h3>

                    {filteredPosts.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="font-mono text-ink/60">No articles found matching your criteria.</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-3 gap-8">
                            {filteredPosts.map((post, index) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="legal-card group hover:shadow-xl hover:border-navy transition-all"
                                >
                                    {/* Category Badge */}
                                    <div className="mb-4">
                                        <span className="inline-block px-3 py-1 bg-navy/10 border border-navy font-mono text-xs text-navy uppercase tracking-wider">
                                            {post.category}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h4 className="text-xl font-typewriter font-bold text-navy mb-3 leading-tight min-h-[4rem] group-hover:text-stamp transition-colors">
                                        {post.title}
                                    </h4>

                                    {/* Meta Info */}
                                    <div className="flex flex-col gap-2 mb-4 text-xs font-mono text-ink/60">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {post.date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <User className="w-3 h-3" />
                                            {post.author}
                                        </span>
                                    </div>

                                    {/* Excerpt */}
                                    <p className="font-serif text-sm text-ink/70 leading-relaxed mb-4 line-clamp-4">
                                        {post.excerpt}
                                    </p>

                                    {/* Read More Link */}
                                    <Link href={`/blog/${post.id}`}>
                                        <button className="text-navy font-mono text-sm font-bold hover:text-stamp group-hover:translate-x-1 transition-all inline-flex items-center gap-1">
                                            Read More
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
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
                    <h3 className="text-3xl md:text-4xl font-typewriter font-bold mb-6 text-navy">
                        Need Specific Legal Guidance?
                    </h3>
                    <p className="font-mono text-lg text-ink/80 mb-8">
                        These articles are for informational purposes only. For personalized legal advice, schedule a consultation with our team.
                    </p>
                    <Link href="/contact">
                        <button className="bg-navy text-paper px-8 py-4 font-typewriter font-bold text-lg uppercase tracking-wider hover:bg-navy/90 transition-colors">
                            Schedule Consultation
                        </button>
                    </Link>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
}
