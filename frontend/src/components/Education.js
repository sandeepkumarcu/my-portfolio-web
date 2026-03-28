import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const education = [
  {
    degree: 'MCA — Master of Computer Applications',
    institution: 'Chandigarh University',
    duration: '2021 – 2023',
    location: 'Mohali, Punjab, India',
    gpa: '7.5 / 10.0',
    colorClass: 'text-blue-400',
    bgClass: 'bg-blue-500/10',
    borderClass: 'border-blue-500/20',
    hoverBorder: 'hover:border-blue-500/40',
    dotClass: 'bg-blue-500',
    highlights: [
      'Specialized in Software Engineering & Computer Science',
      'Project-based learning with enterprise technologies',
      'Strong foundation in algorithms, databases, and system design',
    ],
  },
  {
    degree: 'BCA — Bachelor of Computer Applications',
    institution: 'Sahibganj College, S.K.M. University',
    duration: '2017 – 2020',
    location: 'Sahibganj, Jharkhand, India',
    gpa: '8.39 / 10.0',
    colorClass: 'text-purple-400',
    bgClass: 'bg-purple-500/10',
    borderClass: 'border-purple-500/20',
    hoverBorder: 'hover:border-purple-500/40',
    dotClass: 'bg-purple-500',
    highlights: [
      'Distinction in Programming and Database courses',
      'Active participant in technical workshops',
      'Built strong CS fundamentals and problem-solving skills',
    ],
  },
];

export default function Education() {
  return (
    <section id="education" data-testid="education-section" className="relative py-20 md:py-32 bg-[#030712]">
      <div className="absolute inset-0 grid-pattern opacity-25" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm tracking-widest uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// education</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Academic Background</h2>
          <div className="section-line mx-auto" style={{ background: 'linear-gradient(to right, #8b5cf6, #3b82f6)' }}></div>
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              data-testid={`education-card-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`card-shine relative bg-[#0f172a] rounded-2xl p-6 border border-white/5 ${edu.hoverBorder} transition-all duration-300`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                <div className="flex gap-4 flex-1">
                  <div className={`p-3 rounded-xl ${edu.bgClass} border ${edu.borderClass} flex-shrink-0 h-fit`}>
                    <GraduationCap size={24} className={edu.colorClass} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg leading-tight mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>{edu.degree}</h3>
                    <p className={`font-semibold text-sm ${edu.colorClass} mb-3`}>{edu.institution}</p>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={11} />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-1.5">
                      {edu.highlights.map((h, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-slate-400">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${edu.dotClass}`}></span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`flex flex-col items-center justify-center px-5 py-4 rounded-xl ${edu.bgClass} border ${edu.borderClass} flex-shrink-0 text-center min-w-[90px]`}>
                  <Award size={18} className={edu.colorClass} />
                  <div className={`text-xl font-bold ${edu.colorClass} mt-1.5`} style={{ fontFamily: 'Outfit, sans-serif' }}>{edu.gpa}</div>
                  <div className="text-xs text-slate-500 mt-0.5">GPA</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
