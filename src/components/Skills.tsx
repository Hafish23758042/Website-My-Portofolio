import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Globe, Cpu, Network, Brain, Wrench, Cloud, ChevronLeft, ChevronRight } from 'lucide-react';
import { technicalSkills } from '../data/portfolioData';

const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    icon: <Code2 size={20} />,
    skills: technicalSkills.programming,
    gradient: 'from-violet-500 to-purple-600',
    bgLight: 'bg-violet-50',
    proficiency: [
      { name: 'Python', level: 95, icon: '🐍' },
      { name: 'C/C++', level: 85, icon: '⚙️' },
      { name: 'JavaScript', level: 88, icon: '🟨' },
      { name: 'PHP', level: 75, icon: '🐘' },
    ],
  },
  {
    id: 'web',
    title: 'Web Dev',
    icon: <Globe size={20} />,
    skills: technicalSkills.web,
    gradient: 'from-blue-500 to-cyan-600',
    bgLight: 'bg-blue-50',
    proficiency: [
      { name: 'HTML', level: 95, icon: '🌐' },
      { name: 'CSS', level: 90, icon: '🎨' },
      { name: 'WordPress', level: 88, icon: '📝' },
      { name: 'React', level: 82, icon: '⚛️' },
      { name: 'Node.js', level: 78, icon: '🟢' },
    ],
  },
  {
    id: 'iot',
    title: 'IoT',
    icon: <Cpu size={20} />,
    skills: technicalSkills.iot,
    gradient: 'from-green-500 to-emerald-600',
    bgLight: 'bg-green-50',
    proficiency: [
      { name: 'ESP32', level: 95, icon: '📟' },
      { name: 'NodeMCU', level: 92, icon: '🔌' },
      { name: 'RFID', level: 90, icon: '📡' },
      { name: 'Arduino', level: 88, icon: '🤖' },
      { name: 'MQTT', level: 85, icon: '📨' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: <Network size={20} />,
    skills: technicalSkills.networking,
    gradient: 'from-orange-500 to-red-600',
    bgLight: 'bg-orange-50',
    proficiency: [
      { name: 'IP Addressing', level: 92, icon: '🌐' },
      { name: 'Subnetting', level: 90, icon: '🔢' },
      { name: 'NAT', level: 88, icon: '🔄' },
      { name: 'Firewall', level: 85, icon: '🛡️' },
      { name: 'Mikrotik', level: 92, icon: '📶' },
      { name: 'VLAN', level: 85, icon: '🔗' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Data',
    icon: <Brain size={20} />,
    skills: technicalSkills.aiData,
    gradient: 'from-pink-500 to-rose-600',
    bgLight: 'bg-pink-50',
    proficiency: [
      { name: 'Random Forest', level: 88, icon: '🌲' },
      { name: 'Data Preprocessing', level: 85, icon: '📊' },
      { name: 'Scikit-learn', level: 82, icon: '📈' },
      { name: 'TensorFlow', level: 75, icon: '🧠' },
      { name: 'Pandas', level: 85, icon: '🐼' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: <Wrench size={20} />,
    skills: technicalSkills.tools,
    gradient: 'from-gray-500 to-gray-700',
    bgLight: 'bg-gray-50',
    proficiency: [
      { name: 'Arduino IDE', level: 95, icon: '🔧' },
      { name: 'Winbox', level: 90, icon: '🖥️' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'QGIS', level: 75, icon: '🗺️' },
      { name: 'Figma', level: 78, icon: '🎨' },
      { name: 'Postman', level: 85, icon: '📬' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    icon: <Cloud size={20} />,
    skills: technicalSkills.cloudVersionControl,
    gradient: 'from-indigo-500 to-blue-600',
    bgLight: 'bg-indigo-50',
    proficiency: [
      { name: 'Azure', level: 80, icon: '☁️' },
      { name: 'AWS', level: 78, icon: '🔶' },
      { name: 'Git', level: 90, icon: '📦' },
      { name: 'GitHub', level: 92, icon: '🐙' },
      { name: 'Docker', level: 75, icon: '🐳' },
    ],
  },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState('programming');
  const tabContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activeCategory = skillCategories.find(cat => cat.id === activeTab) || skillCategories[0];

  // Check scroll position
  const checkScroll = () => {
    if (tabContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabContainerRef.current) {
      const scrollAmount = 200;
      tabContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #ede9fe 30%, #dbeafe 55%, #ede9fe 80%, #ffffff 100%)' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-violet-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 text-violet-600 font-medium text-sm mb-4">
            <Code2 size={16} />
            <span>Tech Stack</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A comprehensive toolkit of technologies and frameworks for building innovative solutions.
          </p>
          <div className="section-divider w-24 mx-auto mt-6" />
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-8"
        >
          {/* Scroll buttons */}
          {canScrollLeft && (
            <button
              onClick={() => scrollTabs('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 glass-card rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <ChevronLeft size={20} className="text-blue-600" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scrollTabs('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 glass-card rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <ChevronRight size={20} className="text-blue-600" />
            </button>
          )}

          {/* Tabs container */}
          <div
            ref={tabContainerRef}
            onScroll={checkScroll}
            className="flex gap-2 overflow-x-auto scrollbar-hide px-8 py-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {skillCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`skill-tab flex items-center gap-2 ${
                  activeTab === category.id ? 'active' : ''
                }`}
              >
                {category.icon}
                <span>{category.title}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skill Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-3xl p-6 md:p-8 overflow-hidden"
          >
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${activeCategory.gradient} text-white shadow-lg`}>
                {activeCategory.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{activeCategory.title}</h3>
                <p className="text-gray-500 text-sm">{activeCategory.proficiency.length} technologies</p>
              </div>
            </div>

            {/* Skills Horizontal Scroll */}
            <div className="relative">
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {activeCategory.proficiency.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="skill-icon-card min-w-[140px] group"
                  >
                    <span className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300">
                      {skill.icon}
                    </span>
                    <span className="font-medium text-gray-800 text-sm text-center mb-2">
                      {skill.name}
                    </span>
                    <div className="w-full progress-bar-container">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="progress-bar-fill"
                      />
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{skill.level}%</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* All Skills Tags */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                All {activeCategory.title} Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeCategory.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="skill-badge hover:scale-105 transition-transform cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Core Competencies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Core Competencies Overview</h3>
          
          {/* Horizontal scrolling competencies */}
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {[
                { skill: 'IoT System Development', level: 95, icon: '🔌', color: 'from-green-400 to-emerald-600' },
                { skill: 'Network Engineering', level: 90, icon: '🌐', color: 'from-blue-400 to-blue-600' },
                { skill: 'Python Programming', level: 88, icon: '🐍', color: 'from-yellow-400 to-yellow-600' },
                { skill: 'Web Development', level: 85, icon: '💻', color: 'from-purple-400 to-purple-600' },
                { skill: 'AI/ML Implementation', level: 82, icon: '🧠', color: 'from-pink-400 to-pink-600' },
                { skill: 'Cloud Architecture', level: 80, icon: '☁️', color: 'from-indigo-400 to-indigo-600' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-shrink-0 w-64 glass-card rounded-2xl p-5 group hover:scale-105 transition-transform"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                      <span className="text-xl">{item.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 text-sm truncate">{item.skill}</h4>
                    </div>
                    <span className="text-lg font-bold gradient-text">{item.level}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: index * 0.1 }}
                      className="progress-bar-fill"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '7', label: 'Tech Categories', icon: '📁' },
            { value: '30+', label: 'Technologies', icon: '⚡' },
            { value: '5+', label: 'Years Coding', icon: '💻' },
            { value: '∞', label: 'Learning', icon: '🚀' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl p-4 text-center group hover:scale-105 transition-transform"
            >
              <span className="text-2xl mb-2 block group-hover:scale-125 transition-transform">{stat.icon}</span>
              <div className="text-xl font-bold gradient-text">{stat.value}</div>
              <div className="text-gray-500 text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
