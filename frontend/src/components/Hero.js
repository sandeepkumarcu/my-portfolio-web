import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Mail, ArrowDown, Github, Linkedin, MapPin, ExternalLink, Download } from 'lucide-react';

const PROFILE_PHOTO = 'https://customer-assets.emergentagent.com/job_hey-platform-80/artifacts/xubsfjrf_WhatsApp%20Image%202026-03-08%20at%2012.12.24.jpeg';

const particles = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  delay: Math.random() * 8,
  duration: Math.random() * 12 + 8,
}));

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030712]"
    >
      <div className="absolute inset-0 grid-pattern" />
      <div className="hero-orb-1" />
      <div className="hero-orb-2" />
      <div className="hero-orb-3" />

      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -40, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-12 xl:gap-20">

          {/* Left: Text */}
          <motion.div
            className="w-full lg:max-w-[580px] text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-slate-400 text-lg mb-2"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
              data-testid="hero-name"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Sandeep
              <br />
              <span className="gradient-text">Kumar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl text-slate-300 mb-6 h-9"
              data-testid="hero-typewriter"
            >
              <TypeAnimation
                sequence={[
                  'Software Engineer | Full Stack Developer',
                  2500,
                  'Mobile App Developer',
                  2000,
                  'Cloud & AWS Engineer',
                  2000,
                  'Flutter Developer',
                  2000,
                  'Node.js Backend Developer',
                  2000,
                ]}
                wrapper="span"
                speed={55}
                deletionSpeed={70}
                repeat={Infinity}
                className="text-blue-400 font-medium"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-slate-400 text-base md:text-lg max-w-lg mx-auto lg:mx-0 mb-6 leading-relaxed"
            >
              Software engineer building scalable cloud-native backends and full-stack applications.
              Currently at <span className="text-white font-medium">Capgemini</span>, delivering
              enterprise solutions with Node.js, AWS, Angular, and Flutter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center lg:justify-start gap-1.5 text-slate-500 text-sm mb-8"
            >
              <MapPin size={14} />
              <span>Hyderabad, Telangana, India</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => scrollTo('#contact')}
                data-testid="hero-contact-btn"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 text-white font-medium rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 transition-all duration-300"
              >
                <Mail size={18} />
                Get In Touch
              </motion.button>

              <motion.a
                href="/Sandeep_Kumar_Resume.pdf"
                download="Sandeep_Kumar_Resume.pdf"
                data-testid="hero-download-cv-btn"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 text-white font-medium rounded-xl border border-blue-500/40 bg-blue-500/10 hover:bg-blue-500/20 hover:border-blue-500/60 transition-all duration-300"
              >
                <Download size={18} />
                Download CV
              </motion.a>

              <motion.button
                onClick={() => scrollTo('#projects')}
                data-testid="hero-projects-btn"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 text-white font-medium rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <ExternalLink size={18} />
                View Projects
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex items-center gap-5 justify-center lg:justify-start mt-8"
            >
              <a href="mailto:sandeepkumarcu@hotmail.com" data-testid="hero-email-link"
                className="text-slate-500 hover:text-blue-400 transition-colors duration-200" title="Email">
                <Mail size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" data-testid="hero-linkedin-link"
                className="text-slate-500 hover:text-blue-400 transition-colors duration-200" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" data-testid="hero-github-link"
                className="text-slate-500 hover:text-blue-400 transition-colors duration-200" title="GitHub">
                <Github size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Profile */}
          <motion.div
            className="flex-shrink-0 flex flex-col items-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          >
            <motion.div
              className="relative float-anim"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/40 to-purple-500/40 blur-3xl scale-110 pointer-events-none" />

              <div className="profile-border relative">
                <div className="bg-[#030712] p-1 rounded-full">
                  <img
                    src={PROFILE_PHOTO}
                    alt="Sandeep Kumar"
                    data-testid="hero-profile-photo"
                    className="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full object-cover object-top"
                  />
                </div>
              </div>

              <motion.div
                className="absolute -top-3 -right-2 bg-[#0f172a] border border-green-500/30 rounded-xl px-3 py-2 text-xs font-mono text-green-400 shadow-lg float-anim-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: 'spring' }}
              >
                Node.js
              </motion.div>

              <motion.div
                className="absolute -bottom-3 -left-4 bg-[#0f172a] border border-purple-500/30 rounded-xl px-3 py-2 text-xs font-mono text-purple-400 shadow-lg float-anim-3"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, type: 'spring' }}
              >
                Flutter
              </motion.div>

              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -right-20 bg-[#0f172a] border border-orange-500/30 rounded-xl px-3 py-2 text-xs font-mono text-orange-400 shadow-lg hidden lg:flex items-center gap-1.5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
              >
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
                AWS
              </motion.div>

              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -left-20 bg-[#0f172a] border border-orange-500/30 rounded-xl px-3 py-2 text-xs font-mono text-orange-400 shadow-lg hidden lg:flex"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6 }}
              >
                Angular
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="flex gap-8 mt-10"
            >
              {[
                { value: '2+', label: 'Years Exp' },
                { value: '5+', label: 'Projects' },
                { value: '10+', label: 'Technologies' },
              ].map((stat) => (
                <div key={stat.label} className="text-center" data-testid={`hero-stat-${stat.label}`}>
                  <div className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Outfit, sans-serif' }}>{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          onClick={() => scrollTo('#objective')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors"
          data-testid="scroll-indicator"
        >
          <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
          <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={18} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
