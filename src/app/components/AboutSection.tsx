import { motion } from 'motion/react';
import { Code, Database, Zap, Cpu } from 'lucide-react';
import { useState } from 'react';

export function AboutSection() {
  const [glitchActive, setGlitchActive] = useState(false);

  const features = [
    { icon: Code, title: 'Clean Code', desc: 'Writing maintainable & scalable solutions' },
    { icon: Database, title: 'Full-Stack', desc: 'Frontend to backend expertise' },
    { icon: Zap, title: 'Performance', desc: 'Optimized for speed & efficiency' },
    { icon: Cpu, title: 'Innovation', desc: 'Cutting-edge tech & methodologies' },
  ];

  return (
    <section
      id="about"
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
              <span>cat about.md</span>
            </div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-[#00ff41]"
              onMouseEnter={() => setGlitchActive(true)}
              onMouseLeave={() => setGlitchActive(false)}
              animate={glitchActive ? {
                x: [0, -2, 2, -2, 2, 0],
                textShadow: [
                  '0 0 0px rgba(0, 255, 65, 0)',
                  '2px 2px 2px rgba(255, 0, 85, 0.8), -2px -2px 2px rgba(0, 255, 255, 0.8)',
                  '0 0 0px rgba(0, 255, 65, 0)',
                ],
              } : {}}
              transition={{ duration: 0.3 }}
              style={{ willChange: 'transform, text-shadow' }}
            >
              # ABOUT_ME
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Bio */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="border-2 border-[#00ff41]/30 p-6 bg-[#0f1419]/50 backdrop-blur">
                <div className="text-[#00ffff] mb-4 text-sm">
                  <span className="text-[#00ff41]">/**</span>
                  <br />
                  <span className="text-[#00ff41]"> * Developer Profile</span>
                  <br />
                  <span className="text-[#00ff41]"> */</span>
                </div>
                
                <div className="space-y-3 text-[#33ff66]">
                  <p>
                    <span className="text-[#00ffff]">const</span>{' '}
                    <span className="text-[#00ff41]">passion</span> = [
                  </p>
                  <p className="pl-4">
                    <span className="text-[#ffff00]">"Building products that matter"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#ffff00]">"Open source contribution"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#ffff00]">"Learning new technologies"</span>,
                  </p>
                  <p>];</p>
                </div>

                <div className="mt-6 space-y-2 text-[#33ff66]">
                  <p>
                    <span className="text-[#00ffff]">location</span>: <span className="text-[#ffff00]">"San Francisco, CA"</span>
                  </p>
                  <p>
                    <span className="text-[#00ffff]">experience</span>: <span className="text-[#ffff00]">"5+ years"</span>
                  </p>
                  <p>
                    <span className="text-[#00ffff]">availability</span>: <span className="text-[#00ff41]">true</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Features Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="group border-2 border-[#00ff41]/30 p-4 bg-[#0f1419]/50 backdrop-blur cursor-pointer transform transition-transform duration-150 hover:scale-105 hover:border-[#00ffff] hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                  >
                    <div className="mb-2">
                      <Icon
                        className="text-[#00ffff] group-hover:text-[#00ff41] transition-colors"
                        size={24}
                      />
                    </div>
                    <h3 className="text-[#00ff41] font-bold mb-1">{feature.title}</h3>
                    <p className="text-[#33ff66] text-sm">{feature.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { label: 'Projects', value: '50+' },
              { label: 'Commits', value: '10K+' },
              { label: 'Coffee', value: '∞' },
              { label: 'Uptime', value: '99.9%' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="text-center border border-[#00ff41]/30 py-4 bg-[#0f1419]/30"
              >
                <div className="text-3xl font-bold text-[#00ffff]">{stat.value}</div>
                <div className="text-[#00ff41] text-sm mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}