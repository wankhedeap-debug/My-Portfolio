'use client';

import { motion, type Variants } from 'framer-motion';
import { FileText, Download, ExternalLink, ShieldCheck } from 'lucide-react';

const shimmerLineVariants: Variants = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: {
      duration: 3,
      ease: 'easeInOut' as const,
      repeat: Infinity,
    },
  },
};

export default function Resume() {
  return (
    <section id="resume" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading gradient-text">Resume</h2>
        </motion.div>

        {/* Centered Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass-card p-10 text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-6 w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              }}
            >
              <FileText className="w-10 h-10 text-white" />
            </motion.div>

            {/* Title & Subtitle */}
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-2xl font-bold text-foreground mb-2"
            >
              Aditya Wankhede
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-text-muted mb-6"
            >
              Data Analyst | B.Tech CSE
            </motion.p>

            {/* Decorative Shimmer Line */}
            <motion.div
              className="mx-auto mb-6 h-[2px] w-48 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <motion.div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, var(--primary) 30%, var(--secondary) 50%, var(--primary) 70%, transparent 100%)',
                  backgroundSize: '200% 100%',
                }}
                variants={shimmerLineVariants}
                animate="animate"
              />
            </motion.div>

            {/* ATS Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{
                background: 'rgba(34, 197, 94, 0.08)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <ShieldCheck className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400 font-medium">
                ATS Optimized Resume
              </span>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
            >
              <a
                href="/resume.pdf"
                download
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3 text-sm"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Resume
                </span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 px-6 py-3 text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                View Resume
              </a>
            </motion.div>

            {/* Last Updated */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-sm text-text-muted"
            >
              Last updated: June 2026
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
