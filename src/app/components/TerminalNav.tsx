import { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Menu, X } from 'lucide-react';

export function TerminalNav() {
  const navItems = ['about', 'projects', 'skills', 'contact'];

  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[#00ff41]/20"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <motion.div
            className="flex items-center gap-2 text-[#00ff41]"
            whileHover={{ scale: 1.05 }}
          >
            <Terminal size={20} />
            <span className="font-bold">guest@portfolio:~$</span>
          </motion.div>

          {/* Desktop navigation */}
          <div className="hidden md:flex gap-6">
            {navItems.map((item, index) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item)}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{
                  scale: 1.1,
                }}
                className="text-[#00ff41] hover:text-[#00ffff] transition-colors relative group"
              >
                <span className="text-[#00ffff]">./</span>
                {item}
                <motion.span
                  className="absolute -bottom-1 left-0 h-[2px] bg-[#00ffff]"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            ))}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md border border-[#00ff41]/40 px-2 py-1 text-[#00ff41] hover:text-[#00ffff] hover:border-[#00ffff] transition-colors"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="mt-3 flex flex-col gap-2 md:hidden">
            {navItems.map((item, index) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 + 0.2 }}
                whileHover={{
                  scale: 1.02,
                }}
                className="flex w-full items-center gap-2 rounded-md border border-[#00ff41]/20 bg-black/40 px-3 py-2 text-left text-[#00ff41] hover:text-[#00ffff] hover:border-[#00ffff] transition-colors"
              >
                <span className="text-[#00ffff]">./</span>
                <span className="uppercase tracking-wide text-xs">{item}</span>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </motion.nav>
  );
}