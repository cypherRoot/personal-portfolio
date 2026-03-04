import { motion } from 'motion/react';
import { useState } from 'react';
import { Folder, ExternalLink, Github, Terminal } from 'lucide-react';

export function ProjectsSection() {
  const [glitchActive, setGlitchActive] = useState(false);

  const projects = [
    {
      name: 'neural-net-viz',
      type: 'Machine Learning',
      description: 'Real-time neural network visualization tool with TensorFlow.js',
      tech: ['React', 'TensorFlow', 'D3.js'],
      github: '#',
      demo: '#',
      status: 'active',
    },
    {
      name: 'cli-dashboard',
      type: 'DevTools',
      description: 'Terminal-based system monitoring dashboard with live metrics',
      tech: ['Node.js', 'Blessed', 'Systeminformation'],
      github: '#',
      demo: '#',
      status: 'active',
    },
    {
      name: 'blockchain-explorer',
      type: 'Web3',
      description: 'Decentralized blockchain explorer with transaction analysis',
      tech: ['Next.js', 'Web3.js', 'Ethers'],
      github: '#',
      demo: '#',
      status: 'active',
    },
    {
      name: 'code-collab',
      type: 'Collaboration',
      description: 'Real-time collaborative code editor with video chat',
      tech: ['WebRTC', 'Socket.io', 'Monaco'],
      github: '#',
      demo: '#',
      status: 'archived',
    },
  ];

  return (
    <section
      id="projects"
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
              <span>ls -la ~/projects</span>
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
              # PROJECTS
            </motion.h2>
          </motion.div>

          {/* Projects List */}
          <div className="space-y-4">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  x: 10,
                }}
                className="border-2 border-[#00ff41]/30 hover:border-[#00ffff] p-6 bg-[#0f1419]/50 backdrop-blur cursor-pointer group transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  {/* Left Side - File Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Folder className="text-[#00ffff]" size={24} />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-[#00ff41] group-hover:text-[#00ffff] transition-colors">
                          ./{project.name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-[#33ff66]">{project.type}</span>
                          <span className="text-[#00ff41]">•</span>
                          <span
                            className={
                              project.status === 'active'
                                ? 'text-[#00ff41]'
                                : 'text-[#ffff00]'
                            }
                          >
                            [{project.status}]
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#33ff66] mb-4">{project.description}</p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm border border-[#00ff41]/50 text-[#00ff41] bg-[#00ff41]/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Side - Actions */}
                  <div className="flex md:flex-col gap-2">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-4 py-2 border border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-[#0a0e14] transition-all"
                    >
                      <Github size={16} />
                      <span className="text-sm">Source</span>
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-4 py-2 bg-[#00ff41] text-[#0a0e14] hover:bg-transparent hover:text-[#00ff41] border border-[#00ff41] transition-all"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Demo</span>
                    </motion.a>
                  </div>
                </div>

                {/* Terminal Output Simulation */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  whileHover={{ height: 'auto', opacity: 1 }}
                  className="overflow-hidden mt-4 pt-4 border-t border-[#00ff41]/20"
                >
                  <div className="text-xs text-[#33ff66] space-y-1">
                    <p>
                      <span className="text-[#00ffff]">$</span> npm run build
                    </p>
                    <p className="text-[#00ff41]">✓ Build successful</p>
                    <p>
                      <span className="text-[#00ffff]">$</span> npm test
                    </p>
                    <p className="text-[#00ff41]">✓ All tests passed</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Command Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex items-center gap-2 text-[#00ff41]"
          >
            <Terminal size={16} />
            <span className="text-sm">
              Total: {projects.length} projects | Active: {projects.filter(p => p.status === 'active').length}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}