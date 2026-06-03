'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Eye, CheckCircle2 } from 'lucide-react';

interface Project {
  image: string;
  title: string;
  description: string;
  techBadges: string[];
  features: string[];
}

const projects: Project[] = [
  {
    image: '/healthcare-dashboard.png',
    title: 'Healthcare Analytics Dashboard',
    description:
      'Comprehensive analytics platform analyzing patient admission trends, departmental performance metrics, and operational KPIs to support data-driven healthcare decisions.',
    techBadges: ['Power BI', 'Excel', 'Data Analysis', 'KPI Monitoring'],
    features: [
      'Patient trend analysis',
      'KPI monitoring dashboards',
      'Operational insights',
    ],
  },
  {
    image: '/ecommerce-analytics.png',
    title: 'E-Commerce Sales & Customer Analytics',
    description:
      'End-to-end analysis of customer purchase behavior, sales transactions, and seasonal trends to drive inventory optimization and marketing strategy.',
    techBadges: ['Python', 'SQL', 'Power BI', 'Data Analysis'],
    features: [
      'Customer behavior insights',
      'Revenue forecasting',
      'Business intelligence reporting',
    ],
  },
  {
    image: '/traffic-analytics.png',
    title: 'Smart City Traffic Analytics',
    description:
      'Data-driven traffic analysis platform identifying congestion patterns, peak-hour bottlenecks, and urban mobility insights for smart city planning.',
    techBadges: ['Python', 'Tableau', 'Data Visualization'],
    features: [
      'Traffic congestion analysis',
      'Urban mobility insights',
      'Data-driven recommendations',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading gradient-text">Featured Projects</h2>
          <p className="section-subheading mx-auto">
            Showcasing data-driven solutions and analytical dashboards
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card overflow-hidden group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark overlay gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techBadges.map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-primary-light"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-1">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-text-muted"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  <a
                    href="#"
                    className="btn-outline flex items-center justify-center gap-2 px-4 py-2 text-sm flex-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View on GitHub
                  </a>
                  <a
                    href="#"
                    className="btn-gradient flex items-center justify-center gap-2 px-4 py-2 text-sm flex-1"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Live Demo
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
