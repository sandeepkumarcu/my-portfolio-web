import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'Spring Boot — Complete Course',
    issuer: 'Udemy Business',
    year: '2024',
    colorClass: 'text-orange-400',
    bgClass: 'bg-orange-500/10',
    borderClass: 'border-orange-500/20',
    hoverBorder: 'hover:border-orange-500/40',
    glow: 'hover:shadow-orange-500/10',
    description: 'Comprehensive Spring Boot covering REST APIs, Microservices, JPA, and database integration for enterprise development.',
  },
  {
    title: 'Core Java Programming',
    issuer: 'Internshala',
    year: '2022',
    colorClass: 'text-blue-400',
    bgClass: 'bg-blue-500/10',
    borderClass: 'border-blue-500/20',
    hoverBorder: 'hover:border-blue-500/40',
    glow: 'hover:shadow-blue-500/10',
    description: 'Certified in Core Java fundamentals including OOP principles, data structures, algorithms, and multi-threading.',
  },
  {
    title: 'Android App Development',
    issuer: 'Internshala',
    year: '2021',
    colorClass: 'text-green-400',
    bgClass: 'bg-green-500/10',
    borderClass: 'border-green-500/20',
    hoverBorder: 'hover:border-green-500/40',
    glow: 'hover:shadow-green-500/10',
    description: 'Certified in Android application development using Java and Android Studio with UI/UX best practices.',
  },
  {
    title: 'Internship & Job Preparation',
    issuer: 'Ezimax Technologies',
    year: 'Sep 2020',
    colorClass: 'text-purple-400',
    bgClass: 'bg-purple-500/10',
    borderClass: 'border-purple-500/20',
    hoverBorder: 'hover:border-purple-500/40',
    glow: 'hover:shadow-purple-500/10',
    description: 'Professional development program focusing on software engineering best practices and career readiness.',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" data-testid="certifications-section" className="relative py-20 md:py-32 bg-[#030712]">
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 text-sm tracking-widest uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// certifications</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Certifications</h2>
          <div className="section-line mx-auto" style={{ background: 'linear-gradient(to right, #f97316, #8b5cf6)' }}></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              data-testid={`cert-card-${i}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`card-shine group relative bg-[#0f172a] rounded-2xl p-5 border border-white/5 ${cert.hoverBorder} hover:shadow-xl ${cert.glow} transition-all duration-300 flex flex-col`}
            >
              <div className={`inline-flex p-3 rounded-xl ${cert.bgClass} border ${cert.borderClass} mb-4 w-fit`}>
                <Award size={22} className={cert.colorClass} />
              </div>

              <h3 className="font-bold text-white text-sm leading-snug mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>{cert.title}</h3>
              <p className={`text-xs font-semibold ${cert.colorClass} mb-2`}>{cert.issuer}</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-1">{cert.description}</p>

              <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${cert.bgClass} ${cert.colorClass} text-xs border ${cert.borderClass} w-fit font-mono`}>
                {cert.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
