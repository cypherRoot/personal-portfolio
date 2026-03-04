import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const socials = [
    { icon: Github, label: 'github.com/alexjohnson', link: '#', username: '@alexjohnson' },
    { icon: Linkedin, label: 'linkedin.com/in/alexjohnson', link: '#', username: '/alexjohnson' },
    { icon: Twitter, label: 'twitter.com/alexjohnson', link: '#', username: '@alexjohnson' },
    { icon: Mail, label: 'alex@example.com', link: '#', username: 'alex@example.com' },
  ];

  return (
    <section
      id="contact"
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
              <span>./contact.sh --init</span>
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
              # GET_IN_TOUCH
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Side - Contact Form */}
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
                  <span className="text-[#00ff41]"> * Send a message</span>
                  <br />
                  <span className="text-[#00ff41]"> */</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[#00ff41] mb-2 text-sm">
                      <span className="text-[#00ffff]">$</span> --name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0a0e14] border-2 border-[#00ff41]/30 text-[#00ff41] px-4 py-3 focus:border-[#00ffff] focus:outline-none transition-colors"
                      placeholder="your_name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[#00ff41] mb-2 text-sm">
                      <span className="text-[#00ffff]">$</span> --email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0a0e14] border-2 border-[#00ff41]/30 text-[#00ff41] px-4 py-3 focus:border-[#00ffff] focus:outline-none transition-colors"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[#00ff41] mb-2 text-sm">
                      <span className="text-[#00ffff]">$</span> --message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full bg-[#0a0e14] border-2 border-[#00ff41]/30 text-[#00ff41] px-4 py-3 focus:border-[#00ffff] focus:outline-none transition-colors resize-none"
                      placeholder="Your message here..."
                      required
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 255, 65, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    disabled={submitted}
                    className={`w-full py-3 border-2 font-bold flex items-center justify-center gap-2 transition-all ${
                      submitted
                        ? 'bg-[#00ffff] text-[#0a0e14] border-[#00ffff]'
                        : 'bg-[#00ff41] text-[#0a0e14] border-[#00ff41] hover:bg-transparent hover:text-[#00ff41]'
                    }`}
                  >
                    {submitted ? (
                      <>
                        <CheckCircle size={20} />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        ./send.sh
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Terminal Output */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 p-3 bg-[#0a0e14] border border-[#00ff41]/30 text-xs"
                  >
                    <p className="text-[#00ff41]">✓ Message successfully sent</p>
                    <p className="text-[#00ffff]">→ Response expected within 24h</p>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Right Side - Social Links */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {/* Social Links */}
              <div className="space-y-4">
                {socials.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      whileHover={{
                        x: 10,
                      }}
                      className="block border-2 border-[#00ff41]/30 hover:border-[#00ffff] p-4 bg-[#0f1419]/50 backdrop-blur group transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="text-[#00ffff]" size={24} />
                        </motion.div>
                        <div className="flex-1">
                          <div className="text-[#00ff41] font-bold group-hover:text-[#00ffff] transition-colors">
                            {social.username}
                          </div>
                          <div className="text-[#33ff66] text-sm">{social.label}</div>
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Availability Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
                className="border-2 border-[#00ff41]/30 p-6 bg-[#0f1419]/50 backdrop-blur"
              >
                <div className="text-sm text-[#33ff66] space-y-2">
                  <p className="text-[#00ffff] mb-3">Current Status:</p>
                  <div className="flex items-center gap-2">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="inline-block w-3 h-3 rounded-full bg-[#00ff41]"
                    />
                    <span className="text-[#00ff41] font-bold">AVAILABLE FOR PROJECTS</span>
                  </div>
                  <p className="text-[#33ff66] mt-3">
                    Open to freelance work, collaborations, and full-time opportunities.
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#00ff41]/20">
                    <p>
                      <span className="text-[#00ff41]">Response Time:</span> &lt; 24 hours
                    </p>
                    <p>
                      <span className="text-[#00ff41]">Time Zone:</span> PST (UTC-8)
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}