import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Globe, Coffee } from 'lucide-react';

const stats = [
  { icon: Code2, value: '2+', label: 'Years Experience', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  { icon: Smartphone, value: '5+', label: 'Apps Built', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  { icon: Globe, value: '10+', label: 'Technologies', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  { icon: Coffee, value: '∞', label: 'Lines of Code', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
];

const PROFILE_PHOTO = 'https://customer-assets.emergentagent.com/job_hey-platform-80/artifacts/xubsfjrf_WhatsApp%20Image%202026-03-08%20at%2012.12.24.jpeg';

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="relative py-20 md:py-32 bg-[#030712]">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 text-sm tracking-widest uppercase mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// about_me</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Who Am I?</h2>
          <div className="section-line mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-blue-500/30 flex-shrink-0">
                <img src={PROFILE_PHOTO} alt="Sandeep Kumar" className="w-full h-full object-cover object-top" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Sandeep Kumar</h3>
                <p className="text-blue-400 text-sm">Analyst @ Capgemini</p>
              </div>
            </div>

            <h3 className="text-2xl font-semibold text-white mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Building the Future, <span className="gradient-text">One Line at a Time</span>
            </h3>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I'm a passionate Software Engineer currently working at <strong className="text-slate-200">Capgemini Pvt. Ltd.</strong> in Hyderabad. I specialize in building scalable backend systems using <strong className="text-slate-200">Node.js</strong>, serverless architectures on <strong className="text-slate-200">AWS (Lambda, S3, SQS, SNS)</strong>, and enterprise applications with Java & Spring Boot.
              </p>
              <p>
                My academic journey — <strong className="text-slate-200">MCA from Chandigarh University</strong> and <strong className="text-slate-200">BCA from S.K.M. University</strong> — gave me a solid foundation that I continue to build upon every day.
              </p>
              <p>
                From Flutter mobile apps to cloud-native microservices and Angular web apps, I love crafting solutions that are fast, reliable, and elegant. I thrive in cross-functional teams and enjoy solving complex problems at scale.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-6">
              {[
                { label: 'Java Developer', cls: 'tag-blue' },
                { label: 'Flutter Enthusiast', cls: 'tag-purple' },
                { label: 'Team Player', cls: 'tag-cyan' },
                { label: 'Fast Learner', cls: 'tag-green' },
                { label: 'Problem Solver', cls: 'tag-orange' },
              ].map((tag) => (
                <span key={tag.label} className={`px-3 py-1 text-sm rounded-full ${tag.cls}`}>{tag.label}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                data-testid={`about-stat-${i}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.04, y: -4, transition: { duration: 0.2 } }}
                className={`card-shine relative p-6 rounded-2xl bg-[#0f172a] border ${stat.bg} transition-all duration-300 cursor-default`}
              >
                <stat.icon size={28} className={`${stat.color} mb-3`} />
                <div className={`text-3xl font-bold ${stat.color} mb-1`} style={{ fontFamily: 'Outfit, sans-serif' }}>{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
