'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderKanban, LayoutDashboard, Crown, Award } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Achievement {
  value: number;
  label: string;
  Icon: LucideIcon;
  suffix: string;
  gradientFrom: string;
  gradientTo: string;
  iconColor: string;
}

const achievements: Achievement[] = [
  {
    value: 5,
    label: 'Projects Completed',
    Icon: FolderKanban,
    suffix: '+',
    gradientFrom: 'from-blue-500/20',
    gradientTo: 'to-blue-600/5',
    iconColor: 'text-blue-400',
  },
  {
    value: 3,
    label: 'Dashboards Created',
    Icon: LayoutDashboard,
    suffix: '+',
    gradientFrom: 'from-purple-500/20',
    gradientTo: 'to-purple-600/5',
    iconColor: 'text-purple-400',
  },
  {
    value: 1,
    label: 'Leadership Roles',
    Icon: Crown,
    suffix: '',
    gradientFrom: 'from-amber-500/20',
    gradientTo: 'to-amber-600/5',
    iconColor: 'text-amber-400',
  },
  {
    value: 4,
    label: 'Certifications',
    Icon: Award,
    suffix: '+',
    gradientFrom: 'from-cyan-500/20',
    gradientTo: 'to-cyan-600/5',
    iconColor: 'text-cyan-400',
  },
];

function AnimatedCounter({
  target,
  suffix,
  shouldAnimate,
}: {
  target: number;
  suffix: string;
  shouldAnimate: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(eased * target);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target]);

  useEffect(() => {
    if (shouldAnimate) {
      animate();
    }
  }, [shouldAnimate, animate]);

  return (
    <span className="text-4xl font-bold gradient-text tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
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

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-7xl mx-auto px-6" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading gradient-text">Achievements</h2>
        </motion.div>

        {/* Counter Cards */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-8 text-center group"
            >
              {/* Icon in gradient circle */}
              <div
                className={`w-14 h-14 mx-auto mb-5 rounded-full bg-gradient-to-br ${achievement.gradientFrom} ${achievement.gradientTo} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
              >
                <achievement.Icon
                  className={`w-6 h-6 ${achievement.iconColor}`}
                />
              </div>

              {/* Animated Number */}
              <div className="mb-2">
                <AnimatedCounter
                  target={achievement.value}
                  suffix={achievement.suffix}
                  shouldAnimate={isInView}
                />
              </div>

              {/* Label */}
              <p className="text-text-muted text-sm">{achievement.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
