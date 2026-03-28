import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Languages',
    colorClass: 'text-blue-400',
    dotClass: 'bg-blue-400',
    borderClass: 'border-blue-500/20',
    bgClass: 'bg-blue-500/10',
    hoverBorder: 'hover:border-blue-500/40',
    skills: ['Java', 'JavaScript', 'Flutter (Dart)', 'Python', 'C++'],
  },
  {
    title: 'Frontend',
    colorClass: 'text-purple-400',
    dotClass: 'bg-purple-400',
    borderClass: 'border-purple-500/20',
    bgClass: 'bg-purple-500/10',
    hoverBorder: 'hover:border-purple-500/40',
    skills: ['Angular', 'AngularJS', 'HTML5', 'CSS3', 'Responsive UI'],
  },
  {
    title: 'Backend',
    colorClass: 'text-cyan-400',
    dotClass: 'bg-cyan-400',
    borderClass: 'border-cyan-500/20',
    bgClass: 'bg-cyan-500/10',
    hoverBorder: 'hover:border-cyan-500/40',
    skills: ['Node.js', 'REST APIs', 'Spring Boot', 'Express.js', 'Microservices', 'Knex.js'],
  },
  {
    title: 'Mobile',
    colorClass: 'text-green-400',
    dotClass: 'bg-green-400',
    borderClass: 'border-green-500/20',
    bgClass: 'bg-green-500/10',
    hoverBorder: 'hover:border-green-500/40',
    skills: ['Flutter', 'Dart', 'Android Dev', 'Cross-Platform'],
  },
  {
    title: 'Databases',
    colorClass: 'text-orange-400',
    dotClass: 'bg-orange-400',
    borderClass: 'border-orange-500/20',
    bgClass: 'bg-orange-500/10',
    hoverBorder: 'hover:border-orange-500/40',
    skills: ['DynamoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    title: 'Cloud & AWS',
    colorClass: 'text-pink-400',
    dotClass: 'bg-pink-400',
    borderClass: 'border-pink-500/20',
    bgClass: 'bg-pink-500/10',
    hoverBorder: 'hover:border-pink-500/40',
    skills: ['AWS Lambda', 'Amazon S3', 'Amazon EC2', 'SQS', 'SNS', 'EventBridge', 'Serverless'],
  },
];

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="relative py-20 md:py-32 bg-[#030712]">
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm tracking-widest uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// tech_stack</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Skills & Expertise</h2>
          <div className="section-line mx-auto" style={{ background: 'linear-gradient(to right, #8b5cf6, #06b6d4)' }}></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              data-testid={`skill-category-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`card-shine relative p-6 rounded-2xl bg-[#0f172a] border border-white/5 ${category.hoverBorder} transition-all duration-300`}
            >
              <div className="flex items-center gap-2 mb-5">
                <div className={`w-2.5 h-2.5 rounded-full ${category.dotClass} shadow-lg`} style={{ boxShadow: 'var(--tw-shadow)' }}></div>
                <h3 className={`font-semibold text-sm uppercase tracking-widest ${category.colorClass}`} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className={`px-3 py-1.5 rounded-lg text-sm ${category.bgClass} ${category.colorClass} border ${category.borderClass} cursor-default transition-all duration-200`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
