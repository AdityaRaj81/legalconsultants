'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Scale,
  Shield,
  FileText,
  Smartphone
} from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const texts = ['Tradition', 'Technology'];

  // Typewriter Effect
  useEffect(() => {
    const handleType = () => {
      const i = loopNum % texts.length;
      const fullText = texts[i];

      setDisplayText(
        isDeleting
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, typingSpeed, texts]);

  const services = [
    {
      icon: Scale,
      title: 'Smart Advocacy',
      description: 'Tech-enabled representation in civil courts',
    },
    {
      icon: FileText,
      title: 'Documentation',
      description: 'Expert legal drafting & compliance',
    },
    {
      icon: Shield,
      title: 'Cyber Law',
      description: 'Digital crime defense & forensics',
    },
    {
      icon: Smartphone,
      title: 'Legal Tech',
      description: 'Custom software for legal professionals',
    },
  ];

  return (
    <div className="min-h-screen bg-paper bg-paper-texture">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-typewriter font-bold text-ink mb-6 leading-tight">
              Justice delivered
              <br />
              <span className="inline-block" style={{ minHeight: '1.2em' }}>
                with{' '}
                <span className="text-stamp inline-block min-w-[200px] md:min-w-[280px] text-left border-r-4 border-stamp">
                  {displayText.trim()}
                </span>
                <span className="animate-pulse">_</span>
              </span>
            </h2>

            <p className="text-xl md:text-2xl font-mono text-ink/80 mb-4">
              Barh&apos;s First Tech-Enabled Legal Firm
            </p>

            <p className="text-lg font-mono text-ink/70 mb-8">
              Founded by <span className="font-bold">Adv. Arun Kumar</span> &{' '}
              <span className="font-bold">Er. Aditya Raj</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="btn-primary">
                  Get Legal Consultation
                </button>
              </Link>
              <Link href="/services">
                <button className="btn-secondary">
                  Explore Services
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider container mx-auto px-6"></div>

      {/* About Teaser */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Photo Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="legal-card double-border aspect-square flex items-center justify-center"
            >
              <div className="text-center">
                <Scale className="w-24 h-24 text-stamp mx-auto mb-4" />
                <p className="font-typewriter text-lg text-ink/70">The Duo</p>
                <p className="font-mono text-sm text-ink/50 mt-2">
                  Legacy × Innovation
                </p>
              </div>
            </motion.div>

            {/* Right: Teaser Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl md:text-4xl font-typewriter font-bold mb-6 text-ink">
                <span className="legal-underline">The Perfect Blend</span>
              </h3>

              <p className="font-mono text-lg text-ink/80 leading-relaxed mb-6">
                Combining <span className="font-bold text-stamp">30+ years</span> of Barh Civil Court
                experience with cutting-edge <span className="font-bold text-stamp">Cyber Law</span> expertise.
                Where traditional advocacy meets modern technology.
              </p>

              <p className="font-mono text-base text-ink/70 leading-relaxed mb-8">
                From property disputes in the corridors of Barh Court to defending cyber crimes
                in the digital realm—we bridge the gap between the gavel and the code.
              </p>

              <Link href="/about">
                <button className="btn-primary group">
                  Read Full Profile
                  <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <div className="section-divider container mx-auto px-6"></div>

      {/* Services Teaser */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl md:text-4xl font-typewriter font-bold text-center mb-12">
            <span className="legal-underline">Our Core Services</span>
          </h3>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="legal-card text-center group cursor-pointer hover:scale-105 transition-transform duration-300"
                >
                  <Icon className="w-12 h-12 text-stamp mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="text-lg font-typewriter font-bold mb-2 text-ink">
                    {service.title}
                  </h4>
                  <p className="font-mono text-sm text-ink/70">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <Link href="/services">
              <button className="btn-primary group">
                View All Services
                <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      <div className="section-divider container mx-auto px-6"></div>

      {/* Contact Teaser */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto legal-card double-border text-center"
        >
          <h3 className="text-3xl md:text-4xl font-typewriter font-bold mb-6 text-ink">
            Ready to Discuss Your Case?
          </h3>
          <p className="font-mono text-lg text-ink/80 mb-8">
            Schedule your consultation today and experience the perfect blend of traditional advocacy and modern technology.
          </p>
          <Link href="/contact">
            <button className="btn-primary text-lg px-8 py-4 group">
              Book Your Consultation Now
              <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
