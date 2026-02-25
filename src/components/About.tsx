import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, FlaskConical } from 'lucide-react';
import { education } from '../data/portfolioData';

const interests = [
  { icon: '🔌', label: 'IoT Engineering' },
  { icon: '🌾', label: 'Smart Farming' },
  { icon: '🤖', label: 'AI Systems' },
  { icon: '🌐', label: 'Network Engineering' },
  { icon: '💻', label: 'Web Development' },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f0f7ff 40%, #e8f3ff 70%, #ffffff 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Passionate about creating innovative technology solutions that bridge the gap between digital systems and real-world applications.
          </p>
          <div className="section-divider w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl p-8 card-hover"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 gradient-blue rounded-2xl">
                <GraduationCap size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Education</h3>
                <p className="text-blue-600 font-medium">{education.status}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 text-lg">{education.institution}</h4>
                <p className="text-gray-600">{education.degree}</p>
              </div>

              <div className="flex items-center gap-3">
                <Award size={20} className="text-blue-600" />
                <span className="font-bold text-2xl gradient-text">{education.gpa}</span>
                <span className="text-gray-500">GPA</span>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen size={18} className="text-blue-600" />
                  Academic Highlights
                </h5>
                <ul className="space-y-2">
                  {education.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Interests & Research */}
          <div className="space-y-8">
            {/* Core Interests */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-3xl p-8 card-hover"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Core Interests</h3>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-xl border border-blue-100"
                  >
                    <span className="text-xl">{interest.icon}</span>
                    <span className="font-medium text-gray-700">{interest.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Research Experience */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-3xl p-8 card-hover"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <FlaskConical size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Research Experience</h3>
                  <p className="text-blue-600 font-medium">Research Assistant</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Currently serving as a Research Assistant focusing on <span className="font-semibold text-gray-900">Greenhouse IoT Systems</span>. 
                Developing innovative sensor networks and data analytics solutions for controlled environment agriculture, 
                contributing to cutting-edge research in precision farming technologies.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
