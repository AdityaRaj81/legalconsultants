'use client';

import { motion } from 'framer-motion';
import {
    Scale,
    Code,
    Briefcase,
    GraduationCap,
    Award,
    Shield,
    FileText,
    Users,
    Mail,
    Phone
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface TeamMember {
    name: string;
    role: string;
    tagline: string;
    icon: any;
    enrollmentDetails?: {
        number: string;
        barAssociation: string;
        courtOfPractice: string;
        yearsOfPractice: string;
    };
    technicalDetails?: {
        qualification: string;
        specialization: string;
        experience: string;
    };
    expertise: string[];
    email: string;
    phone: string;
    bio: string;
}

export default function AboutPage() {
    const teamMembers: TeamMember[] = [
        {
            name: 'Adv. Arun Kumar',
            role: 'Senior Advocate & Founding Partner',
            tagline: 'The Experience',
            icon: Scale,
            enrollmentDetails: {
                number: 'BAR/XXXX/XXXX',
                barAssociation: 'Bar Council of Bihar',
                courtOfPractice: 'Civil Court Barh, Patna',
                yearsOfPractice: '30+ Years (Since 1990s)',
            },
            expertise: [
                'Civil Litigation',
                'Property Disputes',
                'Family Law',
                'Land Revenue Cases',
                'Succession & Inheritance',
                'Contract Disputes',
            ],
            email: 'arun@arunlegalconsultants.in',
            phone: '+91 XXXXX XXXXX',
            bio: 'Adv. Arun Kumar brings over three decades of courtroom experience representing clients in civil matters across Barh and Patna. With deep expertise in property law and land revenue disputes, he has successfully handled complex title verification cases, partition suits, and family settlements. His traditional approach combined with meticulous case preparation has earned him a reputation for reliability and thoroughness in the legal community.',
        },
        {
            name: 'Er. Aditya Raj',
            role: 'Tech & Operations Director',
            tagline: 'The Innovation',
            icon: Code,
            technicalDetails: {
                qualification: 'B.Tech (Computer Science/IT)',
                specialization: 'Cyber Law & Digital Forensics',
                experience: 'Full-Stack Development & Legal Tech',
            },
            expertise: [
                'Cyber Law Consultation',
                'Digital Evidence Handling',
                'Section 65B Compliance',
                'Legal Tech Development',
                'Case Management Systems',
                'Automation Solutions',
            ],
            email: 'aditya@arunlegalconsultants.in',
            phone: '+91 XXXXX XXXXX',
            bio: 'Er. Aditya Raj is a software engineer specializing in Cyber Law and legal technology solutions. With expertise in digital forensics and electronic evidence, he provides consultation on cyber crimes, online fraud, and IT Act compliance. He also leads the development of proprietary legal tech products including case diary management apps, document automation systems, and client communication tools that modernize traditional legal practice.',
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
                    <h1 className="text-4xl md:text-6xl font-typewriter font-bold text-navy mb-6">
                        <span className="legal-underline">About Us</span>
                    </h1>
                    <p className="text-lg md:text-xl font-mono text-ink/80 leading-relaxed mb-4">
                        Two professionals. One vision.
                    </p>
                    <p className="text-base font-mono text-ink/70 leading-relaxed italic">
                        "Bridging the gap between the Gavel and the Code."
                    </p>
                </motion.div>
            </section>

            {/* Mission Statement */}
            <section className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto legal-card double-border bg-gradient-to-br from-paper to-paper-dark text-center"
                >
                    <Scale className="w-16 h-16 text-stamp mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl font-typewriter font-bold text-navy mb-6">
                        Our Mission
                    </h2>
                    <p className="font-mono text-lg text-ink/80 leading-relaxed mb-4">
                        Our unique combination of courtroom experience and technological expertise allows us to offer services that are both traditional and innovative.
                    </p>
                    <div className="w-24 h-1 bg-stamp mx-auto my-6"></div>
                    <p className="text-2xl font-typewriter font-bold text-navy italic">
                        "Bridging the gap between the Gavel and the Code"
                    </p>
                    <p className="font-mono text-sm text-ink/60 mt-4">
                        — A & A Legal Consultancy
                    </p>
                </motion.div>
            </section>

            {/* Team Profiles */}
            <section className="container mx-auto px-6 py-12 pb-20">
                <div className="max-w-6xl mx-auto space-y-12">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-typewriter font-bold text-navy mb-4">
                            Our Team
                        </h2>
                        <p className="font-mono text-ink/70">
                            Meet the professionals behind A & A Legal Consultancy
                        </p>
                    </motion.div>

                    {teamMembers.map((member, index) => {
                        const Icon = member.icon;
                        return (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="legal-card double-border"
                            >
                                <div className="grid md:grid-cols-3 gap-8">
                                    {/* Left Column: Photo & Basic Info */}
                                    <div className="md:col-span-1">
                                        {/* Photo Placeholder */}
                                        <div className="aspect-square bg-navy/10 border-4 border-navy flex items-center justify-center mb-6">
                                            <Icon className="w-24 h-24 text-stamp" />
                                        </div>

                                        {/* Tag Badge */}
                                        <div className="mb-6 text-center">
                                            <span className="inline-block bg-stamp text-paper px-4 py-2 font-typewriter font-bold text-sm uppercase rotate-[-2deg]">
                                                {member.tagline}
                                            </span>
                                        </div>

                                        {/* Contact Info */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 text-sm font-mono text-ink/80">
                                                <Mail className="w-4 h-4 text-navy flex-shrink-0" />
                                                <a href={`mailto:${member.email}`} className="hover:text-navy transition-colors break-all">
                                                    {member.email}
                                                </a>
                                            </div>
                                            <div className="flex items-center gap-3 text-sm font-mono text-ink/80">
                                                <Phone className="w-4 h-4 text-navy flex-shrink-0" />
                                                <a href={`tel:${member.phone}`} className="hover:text-navy transition-colors">
                                                    {member.phone}
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column: Details */}
                                    <div className="md:col-span-2 space-y-6">
                                        {/* Name & Role */}
                                        <div>
                                            <h2 className="text-3xl md:text-4xl font-typewriter font-bold text-navy mb-2">
                                                {member.name}
                                            </h2>
                                            <p className="text-lg font-mono text-stamp">
                                                {member.role}
                                            </p>
                                        </div>

                                        {/* Enrollment Details (for Advocates) */}
                                        {member.enrollmentDetails && (
                                            <div className="p-4 bg-navy/5 border-2 border-navy/20">
                                                <h3 className="font-typewriter font-bold text-navy mb-3 flex items-center gap-2">
                                                    <Briefcase className="w-5 h-5 text-stamp" />
                                                    Professional Credentials
                                                </h3>
                                                <div className="grid sm:grid-cols-2 gap-3 font-mono text-sm">
                                                    <div>
                                                        <span className="text-ink/60">Enrollment No:</span>
                                                        <p className="font-bold text-stamp">{member.enrollmentDetails.number}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-ink/60">Bar Association:</span>
                                                        <p className="font-bold text-navy">{member.enrollmentDetails.barAssociation}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-ink/60">Court of Practice:</span>
                                                        <p className="font-bold text-navy">{member.enrollmentDetails.courtOfPractice}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-ink/60">Years of Practice:</span>
                                                        <p className="font-bold text-navy">{member.enrollmentDetails.yearsOfPractice}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Technical Details (for Tech Team) */}
                                        {member.technicalDetails && (
                                            <div className="p-4 bg-navy/5 border-2 border-navy/20">
                                                <h3 className="font-typewriter font-bold text-navy mb-3 flex items-center gap-2">
                                                    <GraduationCap className="w-5 h-5 text-stamp" />
                                                    Technical Qualifications
                                                </h3>
                                                <div className="grid sm:grid-cols-2 gap-3 font-mono text-sm">
                                                    <div>
                                                        <span className="text-ink/60">Qualification:</span>
                                                        <p className="font-bold text-navy">{member.technicalDetails.qualification}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-ink/60">Specialization:</span>
                                                        <p className="font-bold text-navy">{member.technicalDetails.specialization}</p>
                                                    </div>
                                                    <div className="sm:col-span-2">
                                                        <span className="text-ink/60">Experience:</span>
                                                        <p className="font-bold text-navy">{member.technicalDetails.experience}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Bio */}
                                        <div>
                                            <h3 className="font-typewriter font-bold text-navy mb-3">About</h3>
                                            <p className="font-mono text-base text-ink/80 leading-relaxed">
                                                {member.bio}
                                            </p>
                                        </div>

                                        {/* Expertise Tags */}
                                        <div>
                                            <h3 className="font-typewriter font-bold text-navy mb-3 flex items-center gap-2">
                                                <Award className="w-5 h-5 text-stamp" />
                                                Practice Areas
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {member.expertise.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-3 py-1 bg-paper border-2 border-navy font-mono text-xs text-navy uppercase tracking-wider"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>



            <Footer />
        </div>
    );
}
