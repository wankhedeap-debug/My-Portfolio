'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Trophy, Target } from 'lucide-react';
import type { ReactNode } from 'react';

interface TimelineItem {
  icon: ReactNode;
  title: string;
  subtitle: string;
  date: string;
}

const timelineItems: TimelineItem[] = [
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: 'B.Tech in CSE',
    subtitle: 'JD College of Engineering & Management, Nagpur',
    date: '2023 - 2027 (Expected)',
  },
  {
    icon: <Trophy className="w-5 h-5" />,
    title: 'Technical Head',
    subtitle: 'SkullGama Forum - Led technical initiatives & mentored teams',
    date: '2024 - Present',
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: 'Career Goal',
    subtitle: 'Data Analyst at a top technology company',
    date: '2027 Target',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const timelineItemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const },
  },
};

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading gradient-text">About Me</h2>
          <p className="section-subheading mx-auto">
            A glimpse into my journey, education, and aspirations in the world of
            data analytics.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* LEFT - Professional Story */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6"
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-foreground/80 text-lg leading-relaxed"
            >
              I&apos;m a Data Analytics enthusiast pursuing B.Tech in Computer
              Science Engineering at JD College of Engineering and Management,
              Nagpur. My passion lies in transforming raw data into actionable
              insights that drive business decisions.
            </motion.p>

            <motion.p
              variants={fadeUpVariants}
              className="text-foreground/80 text-lg leading-relaxed"
            >
              With expertise in Python, SQL, Power BI, and data visualization, I
              specialize in building interactive dashboards and analytical
              solutions. As Technical Head of SkullGama Forum, I&apos;ve led
              technical initiatives and mentored fellow students.
            </motion.p>

            <motion.p
              variants={fadeUpVariants}
              className="text-foreground/80 text-lg leading-relaxed"
            >
              I&apos;m actively seeking opportunities to apply my analytical
              skills in real-world scenarios, contributing to data-driven
              decision making at innovative organizations.
            </motion.p>
          </motion.div>

          {/* RIGHT - Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative pl-8"
          >
            {/* Vertical Gradient Line */}
            <div
              className="absolute left-0 top-2 bottom-2 w-[2px]"
              style={{
                background:
                  'linear-gradient(to bottom, #3b82f6, #8b5cf6)',
              }}
            />

            <div className="space-y-8">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={timelineItemVariants}
                  className="relative"
                >
                  {/* Dot on the line */}
                  <div
                    className="absolute -left-8 top-4 w-4 h-4 rounded-full border-2 border-primary"
                    style={{
                      background:
                        'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      transform: 'translateX(-50%)',
                      left: '-2rem',
                      marginLeft: '1px',
                    }}
                  />

                  {/* Card */}
                  <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
                          border: '1px solid rgba(59,130,246,0.3)',
                        }}
                      >
                        <span className="text-primary">{item.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-text-muted text-sm mb-2 ml-[52px]">
                      {item.subtitle}
                    </p>
                    <span className="ml-[52px] inline-block text-xs font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary-light">
                      {item.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
