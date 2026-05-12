"use client";

import { motion } from "framer-motion";
import { Target, Rocket, Award } from "lucide-react";
import Image from "next/image";

export default function About() {
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "500+", label: "Projects Completed" },
    { value: "50+", label: "Expert Developers" },
    { value: "99%", label: "Client Satisfaction" },
  ];

  const values = [
    { icon: <Target className="w-8 h-8 text-[#6366F1]" />, title: "Mission", desc: "To empower businesses with cutting-edge digital solutions that drive growth and operational excellence." },
    { icon: <Rocket className="w-8 h-8 text-[#06B6D4]" />, title: "Vision", desc: "To be the leading global technology partner for digital transformation and enterprise software." },
    { icon: <Award className="w-8 h-8 text-[#FACC15]" />, title: "Values", desc: "Innovation, Integrity, Customer Success, and Continuous Excellence in everything we do." },
  ];

  return (
    <div className="pt-24 pb-16 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4"
          >
            About <span className="text-gradient">Outpro India</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            We are a team of passionate technologists dedicated to crafting exceptional digital experiences.
          </motion.p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-[#0F172A]">Our Story</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Founded with a vision to bridge the gap between business needs and technological possibilities, Outpro India has grown from a small startup to an enterprise-grade digital transformation partner.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Over the years, we have successfully delivered high-performance web applications, cloud solutions, and strategic digital consulting to businesses across the globe. Our approach is deeply rooted in understanding your unique challenges and delivering tailored solutions that provide a competitive edge.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="text-3xl font-bold text-[#6366F1] mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-gray-500 uppercase">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Mission/Vision/Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {values.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Leadership Team (Placeholder) */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-12">Our Leadership</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((num, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
              >
                <div className="h-64 relative bg-gray-200 overflow-hidden">
                  <Image src={`/images/leader${num}.png`} alt={`Leader ${num}`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0F172A]">Leadership Name</h3>
                  <p className="text-[#6366F1] font-medium mb-3">Position</p>
                  <p className="text-gray-500 text-sm">Brief description of the leader&apos;s experience and role in the company.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
