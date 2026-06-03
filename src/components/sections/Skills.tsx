'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  BarChart3,
  LineChart,
  Wrench,
  Users,
} from 'lucide-react';
import type { ReactNode } from 'react';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: ReactNode;
  accentColor: string;
  accentRgb: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: <Code2 className="w-6 h-6" />,
    accentColor: '#3b82f6',
    accentRgb: '59, 130, 246',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    title: 'Data Analytics',
    icon: <BarChart3 className="w-6 h-6" />,
    accentColor: '#8b5cf6',
    accentRgb: '139, 92, 246',
    skills: [
      { name: 'Data Analysis', level: 90 },
      { name: 'Data Cleaning', level: 88 },
      { name: 'EDA', level: 85 },
      { name: 'Statistical Analysis', level: 82 },
    ],
  },
  {
    title: 'Visualization',
    icon: <LineChart className="w-6 h-6" />,
    accentColor: '#06b6d4',
    accentRgb: '6, 182, 212',
    skills: [
      { name: 'Power BI', level: 92 },
      { name: 'Tableau', level: 80 },
      { name: 'Microsoft Excel', level: 88 },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: <Wrench className="w-6 h-6" />,
    accentColor: '#22c55e',
    accentRgb: '34, 197, 94',
    skills: [
      { name: 'Git & GitHub', level: 82 },
      { name: 'Jupyter Notebook', level: 88 },
      { name: 'MySQL/PostgreSQL', level: 80 },
      { name: 'Pandas/NumPy', level: 85 },
    ],
  },
  {
    title: 'Soft Skills',
    icon: <Users className="w-6 h-6" />,
    accentColor: '#f97316',
    accentRgb: '249, 115, 22',
    skills: [
      { name: 'Leadership', level: 95 },
      { name: 'Team Management', level: 90 },
      { name: 'Communication', level: 88 },
      { name: 'Problem Solving', level: 92 },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
};

function SkillBar({
  skill,
  accentColor,
  delay,
}: {
  skill: Skill;
  accentColor: string;
  delay: number;
}) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-foreground/80">{skill.name}</span>
        <span className="text-xs font-medium text-text-muted">
          {skill.level}%
        </span>
      </div>
      <div
        className="w-full h-1 rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accentColor}, ${accentColor}cc)`,
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: delay,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading gradient-text">
            Skills &amp; Expertise
          </h2>
          <p className="section-subheading mx-auto">
            A comprehensive overview of my technical and professional skill set.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass-card p-6 group"
              style={
                {
                  '--accent-rgb': category.accentRgb,
                } as React.CSSProperties
              }
              whileHover={{
                y: -6,
                boxShadow: `0 20px 60px -15px rgba(${category.accentRgb}, 0.2), 0 10px 30px -10px rgba(${category.accentRgb}, 0.1)`,
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: `rgba(${category.accentRgb}, 0.15)`,
                    border: `1px solid rgba(${category.accentRgb}, 0.3)`,
                    color: category.accentColor,
                  }}
                >
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skill Bars */}
              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  accentColor={category.accentColor}
                  delay={skillIndex * 0.1}
                />
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
