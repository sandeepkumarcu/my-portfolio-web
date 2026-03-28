import React from 'react';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

export default function Objective() {
  return (
    <section id="objective" data-testid="objective-section" className="relative py-14 bg-[#030712]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#0f172a] rounded-2xl px-8 py-7 border border-white/5 overflow-hidden"
        >
          {/* Top gradient accent bar */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-t-2xl" />

          <div className="flex items-start gap-5">
            <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 flex-shrink-0 mt-0.5">
              <Target size={20} className="text-blue-400" />
            </div>
            <div>
              <h3
                className="text-base font-bold text-white mb-2.5 tracking-wide"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Professional Objective
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                Enthusiastic, self-motivated, reliable, and hardworking Software Engineer with a strong sense of
                ownership and responsibility. A mature team player who adapts well to challenging situations —
                capable of working effectively both in collaborative team environments and independently.
                Consistently delivers quality solutions under pressure while adhering to strict deadlines.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
