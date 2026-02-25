import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, ExternalLink, Layers, ImageOff } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { HorizontalSlider } from './HorizontalSlider';

export function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* ── Elegant gradient background ── */}
      <div className="absolute inset-0 section-alt pointer-events-none" />

      {/* Decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb orb-blue-1 top-[-120px] left-[-180px] opacity-30" />
        <div className="orb orb-sky    bottom-[-80px]  right-[-120px] opacity-25" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/80 text-blue-600 font-medium text-sm mb-4 backdrop-blur-sm border border-blue-200/50">
            <Layers size={16} />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Project <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A showcase of innovative projects demonstrating expertise in IoT, AI, and web development.
          </p>
          <div className="section-divider w-24 mx-auto mt-6" />
        </motion.div>

        {/* Horizontal Slider */}
        <HorizontalSlider
          autoPlay={true}
          autoPlayInterval={5000}
          showDots={true}
          showArrows={true}
          itemsPerView={{ mobile: 1, tablet: 2, desktop: 2, wide: 3 }}
          gap={24}
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </HorizontalSlider>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Hafish23758042"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-secondary"
          >
            <span>View More on GitHub</span>
            <ExternalLink size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Individual Project Card ─── */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="carousel-card carousel-card-glow h-full flex flex-col overflow-hidden group">

      {/* ── Photo Banner ── */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-blue-200 flex-shrink-0">
        {!imgError ? (
          <img
            src={project.photo}
            alt={project.photoAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50">
            <ImageOff size={36} className="text-blue-300 mb-2" />
            <span className="text-4xl">{project.image}</span>
          </div>
        )}

        {/* Photo overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Emoji badge on photo */}
        <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-xl border border-white/30 shadow">
          {project.image}
        </div>

        {/* Role badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white text-xs font-semibold shadow">
          <User size={11} />
          {project.role}
        </div>

        {/* Index number watermark */}
        <div className="absolute bottom-3 right-3 text-white/30 font-bold text-4xl leading-none select-none">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex-1">
          {/* Title */}
          <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug mb-2 line-clamp-2">
            {project.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
            <MapPin size={12} className="text-blue-400 flex-shrink-0" />
            <span>{project.location}</span>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
            {project.description}
          </p>

          {/* Key Contributions */}
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Key Contributions
            </h4>
            <ul className="space-y-1">
              {project.contributions.slice(0, 2).map((c, i) => (
                <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                  <span className="line-clamp-1">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-blue-100/60">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 text-xs font-semibold bg-blue-50/80 text-blue-600 rounded-md border border-blue-100"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-gray-50 text-gray-400 rounded-md">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Bottom accent line on hover */}
      <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-blue-400 to-indigo-600 transition-all duration-500 rounded-b-3xl" />
    </div>
  );
}
