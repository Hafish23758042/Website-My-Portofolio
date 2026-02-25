import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy, Award, BookOpen, Medal,
  BadgeCheck, Star, Sparkles, ImageOff,
} from 'lucide-react';
import { achievements, certifications } from '../data/portfolioData';
import { HorizontalSlider } from './HorizontalSlider';

/* ── Type mappings ── */
const achievementColors: Record<string, string> = {
  Competition: 'from-yellow-400 to-amber-500',
  Conference:  'from-blue-400   to-blue-600',
  Scholarship: 'from-green-400  to-emerald-600',
  Publication: 'from-purple-400 to-purple-600',
};

const achievementIconMap: Record<string, React.ReactNode> = {
  Competition: <Trophy  size={22} className="text-yellow-500" />,
  Conference:  <Award   size={22} className="text-blue-500" />,
  Scholarship: <Medal   size={22} className="text-green-500" />,
  Publication: <BookOpen size={22} className="text-purple-500" />,
};

const achievementBadge: Record<string, string> = {
  Competition: 'bg-yellow-100  text-yellow-700',
  Conference:  'bg-blue-100    text-blue-700',
  Scholarship: 'bg-green-100   text-green-700',
  Publication: 'bg-purple-100  text-purple-700',
};

const categoryGradient: Record<string, string> = {
  Cloud:       'from-orange-400 to-orange-600',
  Networking:  'from-blue-400   to-blue-600',
  Development: 'from-green-400  to-green-600',
  Systems:     'from-red-400    to-red-600',
  Security:    'from-purple-400 to-purple-600',
  Database:    'from-teal-400   to-teal-600',
};

const categoryBadge: Record<string, string> = {
  Cloud:       'bg-orange-50  text-orange-600 border-orange-200',
  Networking:  'bg-blue-50    text-blue-600   border-blue-200',
  Development: 'bg-green-50   text-green-600  border-green-200',
  Systems:     'bg-red-50     text-red-600    border-red-200',
  Security:    'bg-purple-50  text-purple-600 border-purple-200',
  Database:    'bg-teal-50    text-teal-600   border-teal-200',
};

const issuerLogos: Record<string, string> = {
  'Amazon Web Services': '🔶',
  'Cisco Systems':       '🔷',
  'Cisco':               '🔷',
  'Red Hat':             '🔴',
  'Microsoft':           '🟦',
  'Oracle':              '🟥',
};

/* ════════════════════════════════════════════ */
export function Achievements() {
  return (
    <section id="achievements" className="py-20 lg:py-32 relative overflow-hidden">

      {/* ── Elegant gradient background ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg,
            rgba(255,255,255,0)       0%,
            rgba(255,247,205,0.25)   15%,
            rgba(219,234,254,0.40)   45%,
            rgba(220,252,231,0.25)   75%,
            rgba(255,255,255,0)      100%)`
        }}
      />

      {/* Decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb orb-sky     top-[-80px]   left-[-100px]  opacity-25" />
        <div className="orb orb-indigo  bottom-[-60px] right-[-80px]  opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ══ ACHIEVEMENTS ══ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100/80 text-yellow-700 font-medium text-sm mb-4 backdrop-blur-sm border border-yellow-200/60">
            <Trophy size={16} />
            <span>Recognition</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Achievements & <span className="gradient-text">Awards</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Recognition for excellence in technology innovation and academic achievement.
          </p>
          <div className="section-divider w-24 mx-auto mt-6" />
        </motion.div>

        <HorizontalSlider
          autoPlay={true}
          autoPlayInterval={4500}
          showDots={true}
          showArrows={true}
          itemsPerView={{ mobile: 1, tablet: 2, desktop: 2, wide: 4 }}
          gap={20}
        >
          {achievements.map((item, i) => (
            <AchievementCard key={i} item={item} index={i} />
          ))}
        </HorizontalSlider>

        {/* ══ CERTIFICATIONS ══ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 mt-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100/80 text-green-700 font-medium text-sm mb-4 backdrop-blur-sm border border-green-200/60">
            <BadgeCheck size={16} />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Certifications & <span className="gradient-text">Training</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Professional certifications demonstrating expertise across multiple technology domains.
          </p>
          <div className="section-divider w-24 mx-auto mt-6" />
        </motion.div>

        <HorizontalSlider
          autoPlay={true}
          autoPlayInterval={3500}
          showDots={true}
          showArrows={true}
          itemsPerView={{ mobile: 1, tablet: 2, desktop: 3, wide: 4 }}
          gap={20}
        >
          {certifications.map((cert, i) => (
            <CertCard key={i} cert={cert} index={i} />
          ))}
        </HorizontalSlider>

        {/* ══ Summary Stats ══ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card rounded-3xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: <Trophy size={24} />,    value: '4', label: 'Awards' },
              { icon: <BadgeCheck size={24} />, value: '7', label: 'Certifications' },
              { icon: <BookOpen size={24} />,   value: '1', label: 'Publications' },
              { icon: <Star size={24} />,        value: '1', label: 'Scholarships' },
            ].map((s, i) => (
              <div key={i} className="group">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-3 gradient-blue rounded-xl text-white group-hover:scale-110 transition-transform">
                  {s.icon}
                </div>
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Achievement Card ─── */
function AchievementCard({
  item,
}: {
  item: typeof achievements[0];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const gradient = achievementColors[item.type] || 'from-blue-400 to-blue-600';
  const badge    = achievementBadge[item.type]  || 'bg-blue-100 text-blue-700';

  return (
    <div className="carousel-card carousel-card-glow h-full flex flex-col overflow-hidden group">

      {/* Photo */}
      <div className="relative h-44 overflow-hidden flex-shrink-0 bg-gradient-to-br from-gray-100 to-gray-200">
        {!imgError ? (
          <img
            src={item.photo}
            alt={item.photoAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${gradient}`}>
            <ImageOff size={28} className="text-white/40 mb-2" />
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              {achievementIconMap[item.type]}
            </div>
          </div>
        )}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Decorative icon top-right */}
        <div className={`absolute top-3 right-3 p-2 rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>
          {achievementIconMap[item.type]}
        </div>

        {/* Sparkle */}
        <Sparkles className="absolute top-4 left-4 text-white/40" size={18} />

        {/* Year bottom-left */}
        <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold border border-white/30">
          {item.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badge}`}>
            {item.type}
          </span>
          <Star size={14} className="text-yellow-400 fill-yellow-300" />
        </div>

        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-sm leading-snug mb-2 line-clamp-2 flex-1">
          {item.title}
        </h3>

        <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
          {item.description}
        </p>
      </div>

      {/* Bottom accent */}
      <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${gradient} transition-all duration-500 rounded-b-3xl`} />
    </div>
  );
}

/* ─── Certification Card ─── */
function CertCard({
  cert,
}: {
  cert: typeof certifications[0];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const gradient = categoryGradient[cert.category] || 'from-blue-400 to-blue-600';
  const badge    = categoryBadge[cert.category]    || 'bg-blue-50 text-blue-600 border-blue-200';

  return (
    <div className="carousel-card carousel-card-glow h-full flex flex-col overflow-hidden group relative">

      {/* Top colour bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`} />

      {/* Photo */}
      <div className="relative h-36 overflow-hidden flex-shrink-0 bg-gradient-to-br from-gray-100 to-gray-200 mt-1">
        {!imgError ? (
          <img
            src={cert.photo}
            alt={cert.photoAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${gradient}`}>
            <ImageOff size={28} className="text-white/40" />
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {/* Issuer logo bottom-right */}
        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 text-xl shadow">
          {issuerLogos[cert.issuer] || '🏅'}
        </div>

        {/* Category badge top-left */}
        <div className={`absolute top-3 left-3 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold border border-white/30`}>
          {cert.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h4 className="font-bold text-gray-900 text-sm leading-snug mb-1.5 group-hover:text-blue-600 transition-colors line-clamp-2 flex-1">
          {cert.name}
        </h4>
        <p className="text-gray-400 text-xs mb-4">{cert.issuer}</p>

        <div className="flex items-center justify-between pt-3 border-t border-blue-100/60">
          <span className="text-xs font-medium text-gray-400">Issued {cert.year}</span>
          <BadgeCheck size={18} className={`${badge.split(' ')[1]}`} />
        </div>
      </div>

      {/* Bottom accent */}
      <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${gradient} transition-all duration-500 rounded-b-3xl`} />
    </div>
  );
}
