import { motion } from 'framer-motion';
import { Cpu, Sprout, Network, Globe, Brain } from 'lucide-react';
import { areasOfExpertise } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu size={22} className="text-white" />,
  Sprout: <Sprout size={22} className="text-white" />,
  Network: <Network size={22} className="text-white" />,
  Globe: <Globe size={22} className="text-white" />,
  Brain: <Brain size={22} className="text-white" />,
};

export function Expertise() {
  return (
    <section
      id="expertise"
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f0f7ff 0%, #e0effe 50%, #f0f7ff 100%)' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-blue-500 text-sm font-semibold uppercase tracking-widest mb-2">What I Do</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Areas of <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Expertise List — simple horizontal pill rows */}
        <div className="flex flex-col gap-3">
          {areasOfExpertise.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="flex items-center gap-5 px-6 py-4 rounded-2xl group cursor-default"
              style={{
                background: 'rgba(255,255,255,0.65)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(147,197,253,0.35)',
                boxShadow: '0 2px 12px rgba(59,130,246,0.06)',
                transition: 'box-shadow 0.3s, border-color 0.3s',
              }}
              whileHover={{ boxShadow: '0 4px 24px rgba(59,130,246,0.14)', borderColor: 'rgba(96,165,250,0.5)' }}
            >
              {/* Icon pill */}
              <div
                className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center gradient-blue group-hover:scale-110 transition-transform duration-300"
              >
                {iconMap[area.icon]}
              </div>

              {/* Title */}
              <span className="text-base font-semibold text-gray-800 w-48 shrink-0 group-hover:text-blue-600 transition-colors duration-300">
                {area.title}
              </span>

              {/* Divider */}
              <div className="hidden sm:block w-px h-6 bg-blue-100 shrink-0" />

              {/* Description */}
              <span className="hidden sm:block text-sm text-gray-500 leading-relaxed">
                {area.description}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '5+', label: 'Projects' },
            { value: '7+', label: 'Certifications' },
            { value: '3.91', label: 'GPA' },
            { value: '6+', label: 'Leadership Roles' },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center py-5 px-4 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(147,197,253,0.3)',
              }}
            >
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-400 text-xs font-medium tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
