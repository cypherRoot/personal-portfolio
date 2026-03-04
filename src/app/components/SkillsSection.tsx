import { motion } from 'motion/react';
import { useState } from 'react';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [glitchActive, setGlitchActive] = useState(false);

  const skills = {
    frontend: [
      { name: 'React/Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Motion/Animations', level: 88 },
    ],
    backend: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'Redis', level: 82 },
    ],
    tools: [
      { name: 'Git/GitHub', level: 93 },
      { name: 'Docker', level: 87 },
      { name: 'AWS/Cloud', level: 85 },
      { name: 'CI/CD', level: 88 },
    ],
  };

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center py-20 relative"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <div className="container mx-auto px-6 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 text-[#00ffff] mb-2">
              <span>$</span>
              <span>cat /etc/skills.conf</span>
            </div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-[#00ff41]"
              onMouseEnter={() => setGlitchActive(true)}
              onMouseLeave={() => setGlitchActive(false)}
              animate={
                glitchActive
                  ? {
                      x: [0, -2, 2, -2, 2, 0],
                      textShadow: [
                        '0 0 0px rgba(0, 255, 65, 0)',
                        '2px 2px 2px rgba(255, 0, 85, 0.8), -2px -2px 2px rgba(0, 255, 255, 0.8)',
                        '0 0 0px rgba(0, 255, 65, 0)',
                      ],
                    }
                  : {}
              }
              transition={{ duration: 0.3 }}
              style={{ willChange: 'transform, text-shadow' }}
            >
              # SKILLS
            </motion.h2>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-4 mb-8"
          >
            {Object.keys(skills).map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 border-2 transition-all ${
                  activeCategory === category
                    ? 'bg-[#00ff41] text-[#0a0e14] border-[#00ff41]'
                    : 'border-[#00ff41]/30 text-[#00ff41] hover:border-[#00ffff]'
                }`}
              >
                ./{category}
              </motion.button>
            ))}
          </motion.div>

          {/* Skills Display */}
          <div className="grid md:grid-cols-2 gap-6">
            {skills[activeCategory as keyof typeof skills].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-2 border-[#00ff41]/30 p-6 bg-[#0f1419]/50 backdrop-blur"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[#00ff41] font-bold">{skill.name}</h3>
                  <span className="text-[#00ffff]">{skill.level}%</span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-[#1a1f2e] border border-[#00ff41]/30 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className="h-full bg-gradient-to-r from-[#00ff41] to-[#00ffff] relative"
                  >
                    {/* Animated Glow */}
                    <motion.div
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>

                {/* Terminal Output */}
                <div className="mt-3 text-xs text-[#33ff66]">
                  <span className="text-[#00ffff]">$</span> --version {skill.level > 90 ? 'expert' : skill.level > 80 ? 'advanced' : 'proficient'}
                </div>
              </motion.div>
            ))}
          </div>

          {/* System Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12 border-2 border-[#00ff41]/30 p-6 bg-[#0f1419]/50 backdrop-blur"
          >
            <div className="text-sm text-[#33ff66] space-y-1">
              <p className="text-[#00ffff] mb-2">System Information:</p>
              <p>
                <span className="text-[#00ff41]">OS:</span> Full-Stack Development v5.0
              </p>
              <p>
                <span className="text-[#00ff41]">Kernel:</span> Problem-Solving Engine
              </p>
              <p>
                <span className="text-[#00ff41]">Shell:</span> Creative Solutions Shell (CSS)
              </p>
              <p>
                <span className="text-[#00ff41]">Uptime:</span> 5+ years
              </p>
              <p className="flex items-center gap-2 mt-3">
                <span className="text-[#00ff41]">Status:</span>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block w-2 h-2 rounded-full bg-[#00ff41]"
                />
                <span className="text-[#00ff41]">ONLINE</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
