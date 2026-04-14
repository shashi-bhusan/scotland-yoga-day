import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Heart, Users, Briefcase, Sparkles, Calendar, Globe, Mountain, Video } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import logoImage from 'figma:asset/520a70bc5e1c832169b3d9059fc77dd626b83e1d.png';

export default function App() {
  const [theme, setTheme] = useState<'traditional' | 'modern'>('traditional');
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'traditional' ? 'modern' : 'traditional');
  };

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'The Event', href: '#event' },
    { name: 'Corporate Wellness', href: '#corporate' },
    { name: 'Origins', href: '#origins' },
    { name: 'Impact', href: '#impact' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Get Involved', href: '#involved' }
  ];

  const pillars = [
    {
      icon: Heart,
      title: 'Community Vitality',
      description: 'Making wellness accessible to every corner of Scotland, regardless of age, ability, or background.'
    },
    {
      icon: Briefcase,
      title: 'Workplace Bliss',
      description: 'Partnering with Scotland\'s leading industries to tackle workplace stress and promote a culture of health.'
    },
    {
      icon: Sparkles,
      title: 'The Fun Pose',
      description: 'Bringing joy and playfulness to wellness through celebration and community connection.'
    }
  ];

  const events = [
    {
      icon: Mountain,
      title: 'The Great Scottish Sun Salutation',
      description: 'A massive, synchronized flow at the foot of Stirling Castle.'
    },
    {
      icon: Globe,
      title: 'The Wellness Symposium',
      description: 'A professional forum featuring experts on mindfulness, ergonomics, and mental health.'
    },
    {
      icon: Users,
      title: 'Forest Bathing & Flow',
      description: 'Immersive experiences in the Cairngorms and Trossachs.'
    },
    {
      icon: Video,
      title: 'Digital Sanctuary',
      description: 'A high-end virtual stream for those joining from remote areas or the office.'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Theme Switcher */}
      <motion.button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 px-6 py-3 rounded-full shadow-lg transition-colors"
        style={{
          backgroundColor: theme === 'traditional' ? '#6b4c9a' : '#d97706',
          color: 'white'
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Switch to {theme === 'traditional' ? 'Modern' : 'Traditional'} Theme
      </motion.button>

      {/* Sticky Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md border-b"
        style={{
          opacity: headerOpacity,
          borderColor: 'var(--border)',
          backgroundColor: 'rgba(255, 255, 255, 0.8)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoImage} alt="Scotland's International Yoga Day" className="h-12 w-auto" />
          </div>
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:opacity-70 transition-opacity"
                style={{ fontSize: '0.9rem' }}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1738084843875-48f8118c87af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx5b2dhJTIwcHJhY3RpY2UlMjBzdW5yaXNlJTIwbWVkaXRhdGlvbiUyMHBlYWNlZnVsfGVufDF8fHx8MTc3NTgzMzIzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Yoga practice at sunrise - peaceful meditation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-8"
            >
              <img src={logoImage} alt="Scotland's International Yoga Day" className="h-32 w-auto" />
            </motion.div>
            <motion.h1
              className="text-white mb-6"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 700, lineHeight: 1.1 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Scotland's International Yoga Day 2026
            </motion.h1>
            <motion.p
              className="text-white/90 mb-8"
              style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', lineHeight: 1.6 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              From the Highlands to the Lowlands, join thousands of practitioners, families, and community members for Scotland's largest celebration of Yoga and mental wellbeing.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <button
                className="px-8 py-4 rounded-lg text-white transition-transform hover:scale-105"
                style={{ backgroundColor: 'var(--primary)', fontSize: '1.1rem', fontWeight: 600 }}
              >
                Scottish Hindu Foundation
              </button>
              <button
                className="px-8 py-4 rounded-lg transition-transform hover:scale-105"
                style={{
                  backgroundColor: 'white',
                  color: 'var(--primary)',
                  fontSize: '1.1rem',
                  fontWeight: 600
                }}
              >
                The Shankaracharya Foundation
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Elevating Scotland Section */}
      <section id="event" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2
              className="mb-6"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 700,
                color: 'var(--primary)'
              }}
            >
              Elevating Scotland
            </h2>
            <p
              className="max-w-4xl mx-auto mb-6"
              style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--foreground)' }}
            >
              On June 20th, Scotland joins the global community to celebrate International Yoga Day. This isn't just a series of classes; it is a coordinated national movement designed to improve the physical and mental resilience for all.
            </p>
            <p
              className="max-w-4xl mx-auto"
              style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--foreground)' }}
            >
              Through our flagship event at The Pyramid, Glasgow alongside hundreds of community-led gatherings, we are bridging the gap between ancient tradition and modern Scottish life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-24 px-6" style={{ backgroundColor: 'var(--muted)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--primary)'
            }}
          >
            Our Three Pillars
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-12">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="text-center"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <pillar.icon size={36} style={{ color: 'var(--accent-foreground)' }} />
                </div>
                <h3
                  className="mb-4"
                  style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--foreground)' }}
                >
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--muted-foreground)' }}>
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor Spotlight */}
      <section id="corporate" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-center mb-8"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                color: 'var(--primary)'
              }}
            >
              Align with Wellbeing
            </h2>
            <p
              className="text-center max-w-3xl mx-auto mb-8"
              style={{ fontSize: '1.15rem', lineHeight: 1.7 }}
            >
              Showcase your organization's commitment to Corporate Social Responsibility (CSR) and employee health. Scotland's International Yoga Day offers a unique platform to reach an engaged, health-conscious audience.
            </p>
            <div
              className="text-center mb-12 p-8 rounded-2xl"
              style={{ backgroundColor: 'var(--muted)' }}
            >
              <p
                style={{
                  fontSize: '1.6rem',
                  fontStyle: 'italic',
                  color: 'var(--primary)',
                  fontWeight: 500
                }}
              >
                "Investing in the health of our nation is the most sustainable investment a business can make."
              </p>
            </div>

            <h3
              className="mb-8"
              style={{ fontSize: '1.8rem', fontWeight: 600, color: 'var(--foreground)' }}
            >
              Why Partner With Us?
            </h3>
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              {[
                {
                  title: 'Brand Visibility',
                  desc: 'National press coverage and high-traffic digital placement.'
                },
                {
                  title: 'Employee Engagement',
                  desc: 'Exclusive "Corporate Wellness Packages" for your staff.'
                },
                {
                  title: 'Social Impact',
                  desc: 'Support local mental health charities through our "Yoga for All" fund.'
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="p-6 rounded-xl"
                  style={{ backgroundColor: 'var(--background)', border: '2px solid var(--border)' }}
                >
                  <h4
                    className="mb-3"
                    style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--primary)' }}
                  >
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="text-center">
              <button
                className="px-10 py-4 rounded-lg text-white transition-transform hover:scale-105"
                style={{ backgroundColor: 'var(--secondary)', fontSize: '1.1rem', fontWeight: 600 }}
              >
                View Partnership Opportunities
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Highlights */}
      <section id="gallery" className="py-24 px-6" style={{ backgroundColor: 'var(--muted)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: 'var(--primary)'
            }}
          >
            Event Highlights
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="p-8 rounded-2xl"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <event.icon size={28} style={{ color: 'var(--accent-foreground)' }} />
                </div>
                <h3
                  className="mb-4"
                  style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--foreground)' }}
                >
                  {event.title}
                </h3>
                <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--muted-foreground)' }}>
                  {event.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Lead Capture */}
      <footer id="involved" className="py-20 px-6" style={{ backgroundColor: 'var(--primary)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
              Stay Informed
            </h2>
            <p className="text-white/90 mb-8" style={{ fontSize: '1.15rem', lineHeight: 1.7 }}>
              Sign up for the latest schedule releases, instructor announcements, and early-bird registration.
            </p>
            <div className="flex gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-lg"
                style={{ fontSize: '1rem' }}
              />
              <button
                className="px-8 py-4 rounded-lg transition-transform hover:scale-105"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-foreground)',
                  fontSize: '1rem',
                  fontWeight: 600
                }}
              >
                Subscribe
              </button>
            </div>
            <div className="mt-16 pt-8 border-t border-white/20 text-white/70">
              <p style={{ fontSize: '0.95rem' }}>
                © 2026 Scotland's International Yoga Day. All rights reserved.
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
