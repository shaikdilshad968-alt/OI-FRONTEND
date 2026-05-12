"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CTO, TechNova Solutions",
      content: "Outpro India delivered our complex enterprise architecture ahead of schedule. Their technical expertise and proactive communication made the entire digital transformation seamless.",
      rating: 5,
      company: "TechNova"
    },
    {
      name: "Michael Chang",
      role: "Founder, HealthSync",
      content: "The mobile app they built for us completely revolutionized how we interact with our patients. The UI is incredibly intuitive and performance is top-notch.",
      rating: 5,
      company: "HealthSync"
    },
    {
      name: "Priya Sharma",
      role: "VP Engineering, GlobalFin",
      content: "Migrating to AWS with Outpro India was the best decision we made. They ensured zero downtime and optimized our infrastructure to reduce costs by 30%.",
      rating: 5,
      company: "GlobalFin"
    },
    {
      name: "David Roberts",
      role: "CEO, E-Commerce Pro",
      content: "Their React and Node.js developers are exceptional. Our ecommerce platform can now handle 5x more traffic during peak sales without breaking a sweat.",
      rating: 5,
      company: "E-Commerce Pro"
    },
    {
      name: "Anita Desai",
      role: "Director of IT, LogisticsHub",
      content: "From the initial discovery phase to final deployment, Outpro India acted as a true partner. The quality of their code and documentation is world-class.",
      rating: 4,
      company: "LogisticsHub"
    },
    {
      name: "James Wilson",
      role: "Product Manager, InnovateEdu",
      content: "What impressed me most was their attention to detail and UI/UX design. They didn't just build software; they built a product that our users genuinely love.",
      rating: 5,
      company: "InnovateEdu"
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4"
          >
            Client <span className="text-gradient">Testimonials</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Don&apos;t just take our word for it. Hear what our partners and clients have to say about working with us.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-indigo-50 opacity-50" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? "text-[#FACC15] fill-[#FACC15]" : "text-gray-300"}`} 
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8 relative z-10 italic">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-100 to-cyan-100 rounded-full flex items-center justify-center text-[#6366F1] font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h4 className="text-[#0F172A] font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
