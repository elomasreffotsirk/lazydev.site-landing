import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'Perfect for small offices and startups',
    features: [
      'Up to 5 network locations',
      'Basic captive portal templates',
      'Email support',
      'Standard security features',
      'Monthly updates',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/month',
    description: 'Ideal for growing businesses',
    features: [
      'Up to 25 network locations',
      'Custom branding & design',
      'Priority support',
      'Advanced security features',
      'Automated deployment scripts',
      'Real-time analytics',
      'Weekly updates',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$499',
    period: '/month',
    description: 'For large-scale deployments',
    features: [
      'Unlimited network locations',
      'Full white-label solution',
      '24/7 dedicated support',
      'Enterprise security suite',
      'Custom script development',
      'Advanced analytics & reporting',
      'SLA guarantee',
      'Daily updates',
    ],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0d0d0d] to-[#0A0A0A] overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-[#00FFFF] rounded-full blur-[150px] opacity-10"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#9D4EDD] rounded-full blur-[150px] opacity-10"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-[#9D4EDD] to-[#00FFFF] bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            Flexible pricing for networks of all sizes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] border-[#00FFFF] shadow-[0_0_50px_rgba(0,255,255,0.3)] scale-105'
                  : 'bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] border-[#2a2a2a] hover:border-[#9D4EDD] hover:shadow-[0_0_30px_rgba(157,78,221,0.2)]'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: plan.popular ? 0 : -10 }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-6 py-2 bg-gradient-to-r from-[#00FFFF] to-[#00E5FF] rounded-full flex items-center gap-2 shadow-[0_0_20px_rgba(0,255,255,0.5)]">
                    <Sparkles className="w-4 h-4 text-black" />
                    <span className="text-black text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              <div className="relative z-10">
                {/* Plan Name */}
                <h3 className="text-3xl mb-2 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {plan.name}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-5xl bg-gradient-to-r from-[#00FFFF] to-[#00E5FF] bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400 ml-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {plan.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-[#00FFFF]' : 'bg-[#2a2a2a]'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-black' : 'text-[#00FFFF]'}`} />
                      </div>
                      <span className="text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-4 rounded-lg transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#00FFFF] to-[#00E5FF] text-black hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] hover:scale-105'
                      : 'bg-transparent border-2 border-[#9D4EDD] text-white hover:bg-[#9D4EDD]/20 hover:shadow-[0_0_20px_rgba(157,78,221,0.3)]'
                  }`}
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  Get Started
                </button>
              </div>

              {/* Glow Effect */}
              {plan.popular && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#00FFFF]/10 to-transparent opacity-50" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
