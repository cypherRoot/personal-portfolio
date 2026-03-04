import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer
      className="border-t border-[#00ff41]/20 py-8 relative z-10"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#33ff66] text-sm flex items-center gap-2"
          >
            <span>$</span>
            <span>© 2026 Alex Johnson.</span>
            <span className="flex items-center gap-1">
              Built with <Heart className="text-[#ff0055]" size={14} fill="#ff0055" /> and <span className="text-[#00ff41]">code</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#00ffff] text-sm"
          >
            <span className="text-[#00ff41]">v1.0.0</span> | Last updated: March 2026
          </motion.div>
        </div>

        {/* ASCII Art Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center text-[#00ff41]/30 text-xs"
        >
          <pre>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</pre>
        </motion.div>
      </div>
    </footer>
  );
}
