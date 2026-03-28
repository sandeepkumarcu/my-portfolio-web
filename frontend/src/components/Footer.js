import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer data-testid="footer" className="relative bg-[#020810] border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm font-mono">SK</span>
            </div>
            <div>
              <div className="font-bold text-white text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>Sandeep Kumar</div>
              <div className="text-xs text-slate-500">Full Stack Developer</div>
            </div>
          </div>

          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            Made with <Heart size={13} className="text-red-500 fill-red-500 mx-0.5" /> in Hyderabad, India
          </p>

          <div className="flex items-center gap-4">
            <a
              href="mailto:sandeepkumarcu@hotmail.com"
              data-testid="footer-email"
              className="text-slate-600 hover:text-blue-400 transition-colors duration-200 p-1.5 rounded-lg hover:bg-blue-500/10"
              title="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              data-testid="footer-linkedin"
              className="text-slate-600 hover:text-blue-400 transition-colors duration-200 p-1.5 rounded-lg hover:bg-blue-500/10"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              data-testid="footer-github"
              className="text-slate-600 hover:text-blue-400 transition-colors duration-200 p-1.5 rounded-lg hover:bg-blue-500/10"
              title="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">© 2025 Sandeep Kumar. All rights reserved.</p>
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="back-to-top"
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5 border border-white/5 hover:border-white/10"
          >
            <ArrowUp size={13} />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
