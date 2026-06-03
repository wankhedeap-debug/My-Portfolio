'use client';

import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';

const responsibilities = [
  'Led technical initiatives and coordinated student project teams',
  'Managed project planning, task allocation, and technical mentoring',
  'Organized technical events and collaborative development activities',
  'Facilitated communication between team members and faculty coordinators',
  'Mentored junior students in technical skills and project execution',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading gradient-text">Experience</h2>
          <p className="section-subheading mx-auto">
            My professional journey and contributions so far.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative group">
            {/* Gradient border glow */}
            <div
              className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
              style={{
                background:
                  'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)',
              }}
            />
            <div
              className="absolute -inset-[1px] rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
              style={{
                background:
                  'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)',
              }}
            />

            {/* Main Card */}
            <div className="relative glass-card p-8 md:p-10 rounded-2xl">
              {/* Top Row: Icon + Title */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
                {/* Icon Badge */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
                    border: '1px solid rgba(59,130,246,0.3)',
                  }}
                >
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    Technical Head
                  </h3>
                  <p className="gradient-text text-xl font-semibold mb-3">
                    SkullGama Forum
                  </p>
                  <span className="inline-block text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary-light">
                    2024 - Present
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-text-muted text-base leading-relaxed mb-8">
                Leading technical initiatives and coordinating student project
                teams at SkullGama Forum, driving innovation and collaborative
                development.
              </p>

              {/* Responsibilities */}
              <motion.ul
                className="space-y-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
              >
                {responsibilities.map((item, index) => (
                  <motion.li
                    key={index}
                    variants={itemVariants}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: '#22c55e' }}
                    />
                    <span className="text-foreground/80 text-sm leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
