"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code, Cloud, Lightbulb, ChevronRight } from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const services = [
    { icon: <Code className="w-8 h-8 text-[#6366F1]" />, title: "Custom Software", desc: "Tailored enterprise solutions designed for your unique needs." },
    { icon: <Cloud className="w-8 h-8 text-[#06B6D4]" />, title: "Cloud Architecture", desc: "Scalable and secure cloud infrastructure setup and migration." },
    { icon: <Lightbulb className="w-8 h-8 text-[#FACC15]" />, title: "Digital Strategy", desc: "Comprehensive roadmap for your digital transformation journey." },
  ];

  const stats = [
    { value: "50+", label: "Enterprise Clients" },
    { value: "120+", label: "Projects Delivered" },
    { value: "99%", label: "Client Retention" },
    { value: "24/7", label: "Support Available" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-cyan-50 opacity-90" />
          {/* Animated Background Elements */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} 
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          />
          <motion.div 
            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }} 
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="initial" animate="animate" variants={fadeIn} className="max-w-3xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-[#0F172A] mb-6">
              Empowering Your <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">
                Digital Future
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Outpro India delivers enterprise-grade software solutions, seamless digital transformations, and scalable cloud architectures to accelerate your business growth.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="px-8 py-4 bg-gradient-primary text-white rounded-full font-semibold shadow-xl shadow-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-1 transition-all flex items-center justify-center">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/portfolio" className="px-8 py-4 bg-white text-[#0F172A] border border-gray-200 rounded-full font-semibold hover:bg-gray-50 hover:-translate-y-1 transition-all flex items-center justify-center shadow-sm">
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold text-[#6366F1] mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#6366F1] font-semibold tracking-wide uppercase mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#0F172A]">Next-Generation Solutions</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-16 h-16 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-[#0F172A] mb-4">{service.title}</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                <Link href="/services" className="text-[#6366F1] font-medium flex items-center hover:text-[#06B6D4] transition-colors">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-indigo-100 mb-10">
            Join industry leaders who trust Outpro India for their digital innovation.
          </p>
          <Link href="/contact" className="px-10 py-5 bg-white text-[#6366F1] rounded-full font-bold text-lg hover:bg-[#FACC15] hover:text-[#0F172A] hover:-translate-y-1 transition-all shadow-xl inline-block">
            Let&apos;s Talk
          </Link>
        </div>
      </section>
    </div>
  );
}
