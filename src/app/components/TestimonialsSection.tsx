import { motion } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Thompson',
    role: 'Network Administrator',
    company: 'TechCorp Solutions',
    image: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBJVCUyMHBlcnNvbnxlbnwxfHx8fDE3NzAwNDUxMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    quote: 'The automated scripts saved us countless hours. Setup that used to take days now takes minutes. Absolutely game-changing for our operations.',
    rating: 5,
  },
  {
    name: 'Sarah Chen',
    role: 'IT Manager',
    company: 'Global Networks Inc.',
    image: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBJVCUyMHBlcnNvbnxlbnwxfHx8fDE3NzAwNDUxMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    quote: 'Custom branding options made our guest network look professional. The security configurations give us peace of mind.',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Senior Systems Engineer',
    company: 'CloudWave Technologies',
    image: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBJVCUyMHBlcnNvbnxlbnwxfHx8fDE3NzAwNDUxMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    quote: 'Scalability is incredible. We deployed across 50+ locations without any issues. The support team is top-notch.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, #00FFFF 0px, transparent 1px, transparent 40px),
                            repeating-linear-gradient(90deg, #9D4EDD 0px, transparent 1px, transparent 40px)`,
        }} />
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
            Trusted by IT Professionals
          </h2>
          <p className="text-xl text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            See what our customers have to say about our solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-2xl border-2 border-transparent hover:border-[#00FFFF] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00FFFF] via-[#9D4EDD] to-[#00E5FF] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#00FFFF] to-[#00E5FF] rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.5)] mx-[0px] my-[-8px]">
                  <Quote className="w-6 h-6 text-black" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-[16px] mt-[0px] mr-[0px] ml-[43px]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#00FFFF] text-[#00FFFF]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#00FFFF]/30">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-[#00FFFF]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Corner glow */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-[#9D4EDD]/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
