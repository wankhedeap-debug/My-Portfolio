'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Sparkles,
  Download,
  ArrowRight,
  Mail,
  ChevronDown,
  BarChart3,
  Code2,
  Users,
} from 'lucide-react';

/* ──────────────────────── Brand SVG Icons ──────────────────────── */

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ──────────────────────── Data ──────────────────────── */

const roles = [
  'Data Analyst',
  'Power BI Developer',
  'Data Visualization Enthusiast',
  'Python Developer',
  'Problem Solver',
];

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:adiwankhede01@gmail.com', label: 'Email' },
];

/* ──────────────────────── Motion Variants ──────────────────────── */

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const roleVariants: Variants = {
  enter: { opacity: 0, y: 20, filter: 'blur(4px)' },
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.45, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(4px)',
    transition: { duration: 0.3, ease: EASE },
  },
};

const cardEntrance = (delay: number): Variants => ({
  hidden: { opacity: 0, scale: 0.8, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: EASE,
    },
  },
});

/* ──────────────────────── Mini Charts ──────────────────────── */

function MiniLineChart() {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="areaGrad" x1="60" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M10 45 L30 35 L55 38 L75 22 L95 28 L110 12 L110 55 L10 55 Z"
        fill="url(#areaGrad)"
      />
      <path
        d="M10 45 L30 35 L55 38 L75 22 L95 28 L110 12"
        stroke="url(#lineGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {([[10, 45], [30, 35], [55, 38], [75, 22], [95, 28], [110, 12]] as const).map(
        ([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="3"
            fill="#fff"
            stroke="url(#lineGrad)"
            strokeWidth="1.5"
          />
        )
      )}
    </svg>
  );
}

function MiniBarChart() {
  const bars = [
    { x: 10, h: 22 },
    { x: 28, h: 32 },
    { x: 46, h: 18 },
    { x: 64, h: 40 },
    { x: 82, h: 28 },
  ];
  return (
    <svg
      viewBox="0 0 110 55"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="55" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {bars.map((bar, i) => (
        <rect
          key={i}
          x={bar.x}
          y={55 - bar.h}
          width="14"
          height={bar.h}
          rx="3"
          fill="url(#barGrad)"
          opacity={0.6 + i * 0.08}
        />
      ))}
    </svg>
  );
}

/* ──────────────────────── Stat Card ──────────────────────── */

function StatCard({
  icon: Icon,
  label,
  animationClass,
  className,
  motionDelay,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  animationClass: string;
  className?: string;
  motionDelay: number;
}) {
  return (
    <motion.div
      variants={cardEntrance(motionDelay)}
      className={`absolute glass-card p-4 flex items-center gap-3 ${animationClass} ${className ?? ''}`}
    >
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-primary-light" />
      </div>
      <span className="text-sm font-medium text-foreground/90 whitespace-nowrap">{label}</span>
    </motion.div>
  );
}

/* ──────────────────────── Hero Section ──────────────────────── */

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/[0.07] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-secondary/[0.07] blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 md:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* ────── Left: Text Content ────── */}
          <motion.div
            className="flex-[3] flex flex-col gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeSlideUp} className="self-start">
              <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm text-foreground/80">
                <Sparkles className="w-4 h-4 text-secondary-light" />
                <span className="relative flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  Available for Opportunities
                </span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeSlideUp}>
              <p className="text-lg text-text-muted mb-2">Hi, I&apos;m</p>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
                <span className="gradient-text">Aditya Wankhede</span>
              </h1>
            </motion.div>

            {/* Role Rotator */}
            <motion.div
              variants={fadeSlideUp}
              className="h-10 md:h-12 flex items-center overflow-hidden"
            >
              <span className="text-xl md:text-2xl font-medium text-text-muted mr-2">
                I&apos;m a
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  variants={roleVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="text-xl md:text-2xl font-semibold gradient-text-blue"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeSlideUp}
              className="text-text-muted leading-relaxed max-w-xl text-base md:text-lg"
            >
              Transforming raw data into actionable insights and data-driven
              solutions. Currently pursuing B.Tech in Computer Science
              Engineering, passionate about leveraging analytics to solve
              real-world business problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeSlideUp}
              className="flex flex-wrap gap-3 md:gap-4"
            >
              <a
                href="/resume.pdf"
                download
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base rounded-xl"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Resume
                </span>
              </a>
              <button
                onClick={() => scrollTo('projects')}
                className="btn-outline inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base rounded-xl"
              >
                <ArrowRight className="w-4 h-4" />
                View Projects
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="btn-outline inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base rounded-xl"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeSlideUp}
              className="flex items-center gap-3 pt-2"
            >
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className="glass w-11 h-11 rounded-full flex items-center justify-center text-foreground/60 hover:text-primary-light hover:border-primary/40 transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ────── Right: Floating Dashboard Cards ────── */}
          <motion.div
            className="flex-[2] relative w-full h-[400px] lg:h-[500px] hidden lg:block"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <StatCard
              icon={BarChart3}
              label="5+ Projects"
              animationClass="animate-float"
              className="top-[10%] left-[5%]"
              motionDelay={0.5}
            />
            <StatCard
              icon={Code2}
              label="6+ Technologies"
              animationClass="animate-float-slow"
              className="top-[5%] right-[10%]"
              motionDelay={0.7}
            />
            <StatCard
              icon={Users}
              label="Leadership"
              animationClass="animate-float-delayed"
              className="bottom-[20%] left-[10%]"
              motionDelay={0.9}
            />

            {/* Mini line chart card */}
            <motion.div
              variants={cardEntrance(0.6)}
              className="absolute glass-card p-3 w-[200px] h-[110px] top-[38%] right-[0%] animate-float-slow"
            >
              <MiniLineChart />
            </motion.div>

            {/* Mini bar chart card */}
            <motion.div
              variants={cardEntrance(0.8)}
              className="absolute glass-card p-3 w-[160px] h-[100px] bottom-[10%] right-[25%] animate-float-delayed"
            >
              <MiniBarChart />
            </motion.div>

            {/* Central decorative glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-br from-primary/[0.08] to-secondary/[0.08] blur-[80px] pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* ────── Scroll Indicator ────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="text-xs text-text-muted tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
