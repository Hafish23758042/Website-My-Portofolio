import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Users, ImageOff } from 'lucide-react';
import { organizationalExperience } from '../data/portfolioData';
import { HorizontalSlider } from './HorizontalSlider';

const roleIcons: Record<string, string> = {
  'Head of PKR Division': '👔',
  'Chief Executive': '🎯',
  'Event Coordinator': '📋',
  'Speaker': '🎤',
  'Bootcamp Instructor': '👨‍🏫',
  'Event Organizer': '🎪',
};

const roleGradients: Record<string, string> = {
  'Head of PKR Division':  'from-purple-500  to-violet-700',
  'Chief Executive':       'from-blue-500    to-blue-700',
  'Event Coordinator':     'from-emerald-500 to-teal-700',
  'Speaker':               'from-orange-400  to-orange-600',
  'Bootcamp Instructor':   'from-pink-500    to-rose-600',
  'Event Organizer':       'from-cyan-500    to-sky-700',
};

const roleDotColors: Record<string, string> = {
  'Head of PKR Division':  'bg-purple-500',
  'Chief Executive':       'bg-blue-500',
  'Event Coordinator':     'bg-emerald-500',
  'Speaker':               'bg-orange-400',
  'Bootcamp Instructor':   'bg-pink-500',
  'Event Organizer':       'bg-cyan-500',
};

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-32 relative overflow-hidden">
      {/* ── Elegant gradient background ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg,
            rgba(255,255,255,0)       0%,
            rgba(219,234,254,0.45)   25%,
            rgba(191,219,254,0.55)   55%,
            rgba(224,242,254,0.35)   80%,
            rgba(255,255,255,0)      100%)`
        }}
      />

      {/* Decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb orb-blue-2 top-[60px]    right-[-120px] opacity-30" />
        <div className="orb orb-indigo bottom-[-60px] left-[-80px]   opacity-20" />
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
            <Users size={16} />
            <span>Leadership Journey</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Organizational & <span className="gradient-text">Leadership</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Leadership roles and organizational experiences that shaped my professional development.
          </p>
          <div className="section-divider w-24 mx-auto mt-6" />
        </motion.div>

        {/* Horizontal Slider */}
        <HorizontalSlider
          autoPlay={true}
          autoPlayInterval={4000}
          showDots={true}
          showArrows={true}
          itemsPerView={{ mobile: 1, tablet: 2, desktop: 3, wide: 3 }}
          gap={24}
        >
          {organizationalExperience.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </HorizontalSlider>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: <Briefcase size={24} />, value: '6+', label: 'Leadership Roles' },
            { icon: <Users size={24} />, value: '50+', label: 'Team Members Led' },
            { icon: <Calendar size={24} />, value: '3+', label: 'Years Experience' },
            { icon: '🎯', value: '10+', label: 'Events Organized', isEmoji: true },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center group hover:scale-105 transition-transform"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 mb-3 gradient-blue rounded-xl text-white group-hover:scale-110 transition-transform">
                {stat.isEmoji ? <span className="text-2xl">{stat.icon}</span> : stat.icon}
              </div>
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Individual Experience Card ─── */
function ExperienceCard({
  exp,
  index,
}: {
  exp: typeof organizationalExperience[0];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const gradient = roleGradients[exp.role] || 'from-blue-500 to-blue-700';
  const dotColor = roleDotColors[exp.role] || 'bg-blue-500';

  return (
    <div className="carousel-card carousel-card-glow h-full flex flex-col overflow-hidden group">

      {/* ── Photo Banner ── */}
      <div className="relative h-44 overflow-hidden flex-shrink-0 bg-gradient-to-br from-blue-100 to-blue-200">
        {!imgError ? (
          <img
            src={exp.photo}
            alt={exp.photoAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${gradient}`}>
            <ImageOff size={32} className="text-white/40 mb-2" />
            <span className="text-5xl">{roleIcons[exp.role] || '💼'}</span>
          </div>
        )}

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

        {/* Role icon pill */}
        <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-gradient-to-r ${gradient} backdrop-blur-sm flex items-center gap-1.5 shadow-lg`}>
          <span className="text-lg">{roleIcons[exp.role] || '💼'}</span>
          <span className="text-white text-xs font-bold truncate max-w-[120px]">{exp.role}</span>
        </div>

        {/* Index watermark */}
        <div className="absolute bottom-3 right-3 text-white/25 font-bold text-4xl leading-none select-none">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          {/* Role title */}
          <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1.5 line-clamp-1">
            {exp.role}
          </h3>

          {/* Organization */}
          <p className="text-blue-600 font-semibold text-sm mb-3 line-clamp-1">
            {exp.organization}
          </p>

          {/* Period */}
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-4">
            <div className="p-1 bg-blue-50 rounded-md">
              <Calendar size={12} className="text-blue-500" />
            </div>
            <span>{exp.period}</span>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
            {exp.description}
          </p>
        </div>

        {/* Bottom indicator */}
        <div className="mt-4 pt-4 border-t border-blue-100/60 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${dotColor} shadow`} />
          <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">
            Role #{index + 1}
          </span>
        </div>
      </div>

      {/* Bottom accent */}
      <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${gradient} transition-all duration-500 rounded-b-3xl`} />
    </div>
  );
}
