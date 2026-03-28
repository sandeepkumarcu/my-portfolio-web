import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: 'Capgemini Pvt. Ltd.',
    role: 'Software Engineer',
    duration: 'Oct 2024 – Present',
    location: 'Hyderabad, Telangana, India',
    current: true,
    colorClass: 'text-blue-400',
    dotClass: 'bg-blue-500',
    borderHover: 'hover:border-blue-500/30',
    badgeClass: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    description: [
      'Built and maintained a scalable middleware backend handling integrations between multiple enterprise systems.',
      'Developed and optimized REST APIs using Node.js for smooth, reliable communication between services.',
      'Used AWS Lambda for serverless backend processing and Amazon S3 for secure file and data storage.',
      'Implemented event-driven architecture using SNS, SQS, and EventBridge for asynchronous service communication.',
      'Improved system reliability by configuring Dead Letter Queues (DLQ) and resolving production incidents.',
      'Built Electricity Bill Payment System (Java, Spring Boot, PostgreSQL, Microservices) and Hotel Management System (Spring Boot, Angular).',
    ],
    techs: ['Node.js', 'AWS Lambda', 'Amazon S3', 'SQS', 'SNS', 'EventBridge', 'REST APIs', 'Java', 'Spring Boot', 'Angular'],
  },
  {
    company: 'GreenSupply Agro Pvt Ltd',
    role: 'Full Stack Mobile Application Developer',
    duration: 'July 2023 – Oct 2024',
    location: 'Remote',
    current: false,
    colorClass: 'text-purple-400',
    dotClass: 'bg-purple-500',
    borderHover: 'hover:border-purple-500/30',
    badgeClass: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    description: [
      'Spearheaded development of the GreenSupply Partner App using Flutter/Dart (frontend) and Node.js/Express (backend).',
      'Built secure RESTful APIs with Node.js, Express, and Knex for seamless data management.',
      'Engineered web applications including admin panel and soil testing app using AngularJS.',
      'Led cross-functional collaboration to design scalable, efficient, and performant solutions.',
    ],
    techs: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'AngularJS', 'Knex', 'REST APIs', 'MySQL'],
  },
];

export default function Experience() {
  return (
    <section id="experience" data-testid="experience-section" className="relative py-20 md:py-32 bg-[#030712]">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 text-sm tracking-widest uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// work_experience</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Work Experience</h2>
          <div className="section-line mx-auto"></div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px timeline-connector" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                data-testid={`experience-card-${i}`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-20"
              >
                <div className={`absolute left-5 top-6 w-6 h-6 rounded-full ${exp.dotClass} border-4 border-[#030712] timeline-dot z-10 flex items-center justify-center`}>
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>

                <div className={`card-shine bg-[#0f172a] rounded-2xl p-6 border border-white/5 ${exp.borderHover} hover:shadow-xl transition-all duration-300`}>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <Briefcase size={16} className={exp.colorClass} />
                        <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>{exp.company}</h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 text-xs rounded-full bg-green-500/15 text-green-400 border border-green-500/20 animate-pulse">
                            Current
                          </span>
                        )}
                      </div>
                      <p className={`font-medium text-sm ${exp.colorClass}`}>{exp.role}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={11} />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.description.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-slate-400">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${exp.dotClass}`}></span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.techs.map((tech) => (
                      <span key={tech} className={`px-2.5 py-1 text-xs rounded-lg ${exp.badgeClass} border`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
