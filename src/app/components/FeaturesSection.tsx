import { motion } from 'motion/react';
import { Zap, Shield, Palette, Layers } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Automated Scripts',
    description: 'Save time with ready-to-deploy solutions that streamline your network configuration process.',
  },
  {
    icon: Shield,
    title: 'Secure Configurations',
    description: 'Hardened setups for reliability and protection against vulnerabilities.',
  },
  {
    icon: Palette,
    title: 'Custom Branding',
    description: 'Captive portals designed for your business with your logo, colors, and messaging.',
  },
  {
    icon: Layers,
    title: 'Scalable Solutions',
    description: 'From small offices to enterprise networks, our solutions grow with your business.',
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-[#00FFFF] to-[#9D4EDD] bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Powerful Features
          </h2>
          <p className="text-xl text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            Everything you need to manage your MikroTik captive portals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="group relative p-8 bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] rounded-2xl border border-[#2a2a2a] hover:border-[#00FFFF] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.2)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#00FFFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-[#00FFFF] to-[#00E5FF] p-[2px] group-hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-shadow duration-300">
                    <div className="w-full h-full bg-[#0d0d0d] rounded-xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-[#00FFFF]" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl mb-3 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {feature.description}
                  </p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#9D4EDD]/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
