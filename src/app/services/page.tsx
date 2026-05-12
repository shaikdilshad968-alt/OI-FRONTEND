"use client";

import { motion } from "framer-motion";
import { Code, Cloud, Lightbulb, Smartphone, Shield, Database } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Code className="w-10 h-10 text-[#6366F1]" />,
      title: "Web Development",
      desc: "Custom web applications built with modern frameworks like Next.js and React, delivering high performance and scalability."
    },
    {
      icon: <Smartphone className="w-10 h-10 text-[#06B6D4]" />,
      title: "Mobile Apps",
      desc: "Native and cross-platform mobile applications that provide seamless user experiences across iOS and Android."
    },
    {
      icon: <Cloud className="w-10 h-10 text-[#FACC15]" />,
      title: "Cloud Solutions",
      desc: "Cloud infrastructure setup, migration, and management on AWS, Azure, and Google Cloud."
    },
    {
      icon: <Shield className="w-10 h-10 text-[#6366F1]" />,
      title: "Cybersecurity",
      desc: "Comprehensive security audits, implementation, and monitoring to protect your digital assets."
    },
    {
      icon: <Database className="w-10 h-10 text-[#06B6D4]" />,
      title: "Data Engineering",
      desc: "Robust data pipelines, analytics, and visualization solutions to drive data-informed decisions."
    },
    {
      icon: <Lightbulb className="w-10 h-10 text-[#FACC15]" />,
      title: "Digital Strategy",
      desc: "Consulting services to align your technology investments with your business objectives."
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
            Our <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Comprehensive technology solutions designed to accelerate your digital transformation and drive growth.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
