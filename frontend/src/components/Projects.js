import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Globe, Server } from 'lucide-react';

const projects = [
  {
    title: 'Enterprise Middleware Backend',
    type: 'Backend / Cloud (AWS)',
    icon: Server,
    description: 'Built a scalable middleware backend at Capgemini integrating multiple enterprise systems. Implemented event-driven architecture with SNS, SQS, and EventBridge. Used AWS Lambda for serverless processing and S3 for storage.',
    techs: ['Node.js', 'AWS Lambda', 'Amazon S3', 'SQS', 'SNS', 'EventBridge', 'REST APIs'],
    colorClass: 'text-blue-400',
    bgGrad: 'from-blue-500/15 to-blue-600/5',
    borderClass: 'border-blue-500/20',
    hoverBorder: 'hover:border-blue-500/40',
    tagClass: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    category: 'Enterprise',
    glow: 'hover:shadow-blue-500/10',
  },
  {
    title: 'GreenSupply Partner App',
    type: 'Mobile + Backend',
    icon: Smartphone,
    description: 'A comprehensive supply chain partner app for GreenSupply Agro. Built for farmers and supply chain partners with real-time data syncing, order management, and seamless UX across Android and iOS.',
    techs: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'Knex', 'REST APIs', 'MySQL'],
    colorClass: 'text-green-400',
    bgGrad: 'from-green-500/15 to-green-600/5',
    borderClass: 'border-green-500/20',
    hoverBorder: 'hover:border-green-500/40',
    tagClass: 'bg-green-500/10 text-green-400 border-green-500/20',
    category: 'Mobile App',
    glow: 'hover:shadow-green-500/10',
  },
  {
    title: 'Electricity Bill Payment',
    type: 'Backend / Microservices',
    icon: Server,
    description: 'Enterprise-grade billing and payment processing system with robust microservices architecture, secure payment gateway integration, and seamless billing cycles at Capgemini.',
    techs: ['Java', 'Spring Boot', 'PostgreSQL', 'Microservices', 'REST APIs'],
    colorClass: 'text-purple-400',
    bgGrad: 'from-purple-500/15 to-purple-600/5',
    borderClass: 'border-purple-500/20',
    hoverBorder: 'hover:border-purple-500/40',
    tagClass: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    category: 'Enterprise',
    glow: 'hover:shadow-purple-500/10',
  },
  {
    title: 'Hotel Management System',
    type: 'Full Stack',
    icon: Globe,
    description: 'Full-stack hotel management with Angular frontend and Spring Boot backend. Features reservation management, room availability tracking, and staff management.',
    techs: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'REST APIs'],
    colorClass: 'text-cyan-400',
    bgGrad: 'from-cyan-500/15 to-cyan-600/5',
    borderClass: 'border-cyan-500/20',
    hoverBorder: 'hover:border-cyan-500/40',
    tagClass: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    category: 'Full Stack',
    glow: 'hover:shadow-cyan-500/10',
  },
  {
    title: 'Enrich Me — Health & Fitness',
    type: 'Mobile App',
    icon: Smartphone,
    description: 'A feature-rich health & fitness app for Android and iOS. Includes appointment booking, health tracking, and secure user authentication powered by a Node.js backend with MySQL.',
    techs: ['Flutter', 'Dart', 'Node.js', 'MySQL', 'REST APIs'],
    colorClass: 'text-orange-400',
    bgGrad: 'from-orange-500/15 to-orange-600/5',
    borderClass: 'border-orange-500/20',
    hoverBorder: 'hover:border-orange-500/40',
    tagClass: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    category: 'Mobile App',
    glow: 'hover:shadow-orange-500/10',
  },
  {
    title: 'WabiSabi Web App',
    type: 'Frontend',
    icon: Globe,
    description: 'A responsive and dynamic web application built with AngularJS. Optimized performance, seamless backend API integration, and consistent UI/UX across all screen sizes and devices.',
    techs: ['AngularJS', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    colorClass: 'text-pink-400',
    bgGrad: 'from-pink-500/15 to-pink-600/5',
    borderClass: 'border-pink-500/20',
    hoverBorder: 'hover:border-pink-500/40',
    tagClass: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    category: 'Web App',
    glow: 'hover:shadow-pink-500/10',
  },
];

export default function Projects() {
  return (
    <section id="projects" data-testid="projects-section" className="relative py-20 md:py-32 bg-[#030712]">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// featured_projects</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Featured Projects</h2>
          <div className="section-line mx-auto" style={{ background: 'linear-gradient(to right, #06b6d4, #8b5cf6)' }}></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={i}
                data-testid={`project-card-${i}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className={`card-shine group relative bg-[#0f172a] rounded-2xl border border-white/5 ${project.hoverBorder} hover:shadow-2xl ${project.glow} transition-all duration-300 overflow-hidden flex flex-col`}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${project.bgGrad}`}></div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${project.bgGrad} border ${project.borderClass}`}>
                      <Icon size={22} className={project.colorClass} />
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-lg border ${project.tagClass}`}>
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-white transition-colors" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {project.title}
                  </h3>
                  <p className={`text-xs font-mono mb-3 ${project.colorClass}`}>{project.type}</p>

                  <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techs.map((tech) => (
                      <span key={tech} className={`px-2 py-0.5 text-xs rounded border ${project.tagClass}`}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-3 border-t border-white/5">
                    <button
                      className={`flex-1 py-2 text-xs font-medium ${project.colorClass} hover:text-white transition-colors flex items-center justify-center gap-1.5 rounded-lg hover:bg-white/5`}
                      data-testid={`project-view-${i}`}
                    >
                      <ExternalLink size={13} />
                      View Project
                    </button>
                    <button
                      className="flex-1 py-2 text-xs font-medium text-slate-500 hover:text-white transition-colors flex items-center justify-center gap-1.5 rounded-lg hover:bg-white/5"
                      data-testid={`project-code-${i}`}
                    >
                      <Github size={13} />
                      Source Code
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
