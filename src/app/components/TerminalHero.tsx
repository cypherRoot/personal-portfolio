import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Terminal, Code2, Zap } from 'lucide-react';

export function TerminalHero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Full-Stack Developer';
  const [showCursor, setShowCursor] = useState(true);
  const [commandIndex, setCommandIndex] = useState(0);

  const bootSequence = [
    '> Initializing system...',
    '> Loading modules... [OK]',
    '> Establishing connection... [OK]',
    '> Portfolio ready █',
  ];

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const commandInterval = setInterval(() => {
      setCommandIndex((prev) => (prev + 1) % bootSequence.length);
    }, 2000);

    return () => clearInterval(commandInterval);
  }, []);

  const asciiArt = `
  █▀ █░█ █▀█ ▄▀█ ░░█   █▀ █ █▄░█ █▀▀ █░█
  ▄█ █▄█ █▀▄ █▀█ █▄█   ▄█ █ █░▀█ █▄█ █▀█
`;

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">


      <div className="container mx-auto px-6 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {/* Floating Terminal Icon */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.div
              className="relative"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="absolute inset-0 bg-[#00ff41] blur-xl opacity-50 rounded-full" />
              <Terminal className="relative text-[#00ff41] w-16 h-16" strokeWidth={1.5} />
            </motion.div>
          </motion.div>

          {/* Boot Sequence */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6 text-[#33ff66] text-sm overflow-hidden"
          >
            <motion.div
              key={commandIndex}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <ChevronRight size={14} className="text-[#00ffff]" />
              {bootSequence[commandIndex]}
            </motion.div>
          </motion.div>

          {/* ASCII Art Name */}
          <motion.pre
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-[#00ff41] text-[10px] md:text-xs mb-8 leading-tight hidden sm:block"
            style={{
              textShadow: '0 0 20px rgba(0, 255, 65, 0.5), 0 0 40px rgba(0, 255, 65, 0.2)',
            }}
          >
            {asciiArt}
          </motion.pre>

          {/* Main Title with Glow */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold text-[#00ff41] mb-6 leading-tight sm:hidden"
            style={{
              textShadow: '0 0 30px rgba(0, 255, 65, 0.4), 0 0 60px rgba(0, 255, 65, 0.2)',
            }}
          >
            ALEX<br />JOHNSON
          </motion.h1>

          {/* Typing Animation with Enhanced Style */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-3 text-[#00ffff] text-sm">
              <ChevronRight size={16} />
              <span className="opacity-70">whoami --verbose</span>
            </div>
            
            <div 
              className="text-3xl md:text-5xl text-[#00ffff] flex items-center gap-2 flex-wrap"
              style={{
                textShadow: '0 0 20px rgba(0, 255, 255, 0.3)',
              }}
            >
              <Code2 className="text-[#00ff41]" size={40} />
              <span>{displayText}</span>
              <motion.span
                className="inline-block w-1 h-8 md:h-12 bg-[#00ffff]"
                animate={{
                  opacity: showCursor ? 1 : 0,
                }}
                style={{
                  boxShadow: showCursor ? '0 0 10px rgba(0, 255, 255, 0.8)' : 'none',
                }}
              />
            </div>
          </motion.div>

          {/* Enhanced Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mb-10 max-w-3xl"
          >
            <div className="bg-[#0f1419]/60 backdrop-blur border-l-4 border-[#00ff41] p-6 rounded-r relative overflow-hidden">
              {/* Animated glow line */}
              <motion.div
                className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[#00ff41] via-[#00ffff] to-[#00ff41]"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              
              <p className="text-[#33ff66] text-lg md:text-xl leading-relaxed">
                Building <span className="text-[#00ffff] font-semibold">immersive digital experiences</span> with clean code and creative solutions.
                Passionate about <span className="text-[#00ff41] font-semibold">open source</span>, CLI tools, and pushing the boundaries of web technology.
              </p>
              
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                {['React', 'Node.js', 'TypeScript', 'UI/UX'].map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.6 + i * 0.1 }}
                    className="px-3 py-1 bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41] rounded"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 0 30px rgba(0, 255, 65, 0.6), 0 0 60px rgba(0, 255, 65, 0.3)' 
              }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-[#00ff41] text-[#0a0e14] font-bold border-2 border-[#00ff41] hover:bg-transparent hover:text-[#00ff41] transition-all relative overflow-hidden"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="flex items-center gap-2 relative z-10">
                <Zap size={18} className="group-hover:animate-pulse" />
                ./view_projects.sh
              </span>
            </motion.button>

            <motion.button
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 0 30px rgba(0, 255, 255, 0.6), 0 0 60px rgba(0, 255, 255, 0.3)' 
              }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-[#0a0e14] transition-all relative overflow-hidden"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="flex items-center gap-2 relative z-10">
                <ChevronRight size={18} />
                ./contact.sh
              </span>
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-[#33ff66] text-sm">scroll to explore</span>
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <ChevronRight className="text-[#00ff41] rotate-90" size={20} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </section>
  );
}