import { motion } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Wifi, Lock, Check } from "lucide-react";

export function ShowcaseSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0A0A0A] to-[#0d0d0d] overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, #00FFFF 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-[#9D4EDD] to-[#00FFFF] bg-clip-text text-transparent"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Captive Portal Showcase
          </h2>
          <p
            className="text-xl text-gray-400"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Modern, responsive designs that enhance user
            experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Portal Preview */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#00FFFF]/30 shadow-[0_0_50px_rgba(0,255,255,0.3)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1641567535859-c58187ac4954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb2dpbiUyMHNjcmVlbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzAwNDUxMjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Login Interface"
                className="w-full h-auto"
              />

              {/* Mock Portal UI Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent flex items-end p-8">
                <div className="w-full bg-[#1a1a1a]/90 backdrop-blur-sm rounded-xl p-6 border border-[#00FFFF]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Wifi className="w-6 h-6 text-[#00FFFF]" />
                    <span
                      className="text-white text-lg"
                      style={{
                        fontFamily: "Orbitron, sans-serif",
                      }}
                    >
                      Guest WiFi Portal
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-10 bg-[#2a2a2a] rounded-lg border border-[#00FFFF]/30" />
                    <button
                      className="w-full h-10 bg-gradient-to-r from-[#00FFFF] to-[#00E5FF] text-black rounded-lg"
                      style={{
                        fontFamily: "Orbitron, sans-serif",
                      }}
                    >
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#00FFFF] to-[#00E5FF] rounded-full blur-xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>

          {/* Features List */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00FFFF] to-[#00E5FF] flex items-center justify-center flex-shrink-0">
                <Check className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3
                  className="text-2xl mb-2 text-white"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  Responsive Design
                </h3>
                <p
                  className="text-gray-400"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Seamlessly adapts to any device - desktop,
                  tablet, or mobile. Your users enjoy a
                  consistent experience everywhere.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#9D4EDD] to-[#7B2CBF] flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3
                  className="text-2xl mb-2 text-white"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  Secure Authentication
                </h3>
                <p
                  className="text-gray-400"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Built-in security features ensure your network
                  stays protected with encrypted connections and
                  access controls.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#9D4EDD] flex items-center justify-center flex-shrink-0">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3
                  className="text-2xl mb-2 text-white"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  MikroTik Integration
                </h3>
                <p
                  className="text-gray-400"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Optimized for MikroTik RouterOS with easy
                  deployment scripts and configuration
                  templates.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}