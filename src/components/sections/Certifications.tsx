'use client';

import { motion } from 'framer-motion';
import {
  BarChart3,
  LineChart,
  Database,
  Code2,
  Award,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Certification {
  title: string;
  Icon: LucideIcon;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  glowColor: string;
}

const certifications: Certification[] = [
  {
    title: 'Data Analytics Fundamentals',
    Icon: BarChart3,
    color: 'text-blue-400',
    gradientFrom: 'from-blue-500/20',
    gradientTo: 'to-blue-600/5',
    glowColor: 'group-hover:shadow-blue-500/20',
  },
  {
    title: 'Power BI for Data Analysis',
    Icon: LineChart,
    color: 'text-purple-400',
    gradientFrom: 'from-purple-500/20',
    gradientTo: 'to-purple-600/5',
    glowColor: 'group-hover:shadow-purple-500/20',
  },
  {
    title: 'SQL for Data Analytics',
    Icon: Database,
    color: 'text-cyan-400',
    gradientFrom: 'from-cyan-500/20',
    gradientTo: 'to-cyan-600/5',
    glowColor: 'group-hover:shadow-cyan-500/20',
  },
  {
    title: 'Python for Data Science',
    Icon: Code2,
    color: 'text-green-400',
    gradientFrom: 'from-green-500/20',
    gradientTo: 'to-green-600/5',
    glowColor: 'group-hover:shadow-green-500/20',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading gradient-text">Certifications</h2>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`glass-card p-8 text-center group relative cursor-default transition-shadow duration-400 ${cert.glowColor} group-hover:shadow-lg`}
            >
              {/* Award badge icon – top right */}
              <Award className="absolute top-4 right-4 w-5 h-5 text-text-muted opacity-60" />

              {/* Colored icon in gradient circle */}
              <div
                className={`w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br ${cert.gradientFrom} ${cert.gradientTo} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
              >
                <cert.Icon className={`w-7 h-7 ${cert.color}`} />
              </div>

              {/* Title */}
              <h3 className="font-semibold text-white mb-4 leading-snug">
                {cert.title}
              </h3>

              {/* Verified badge */}
              <div className="flex items-center justify-center gap-1.5 text-green-400 text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-medium">Verified</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
