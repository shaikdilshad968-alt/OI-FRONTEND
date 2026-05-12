"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Web App", "Mobile App", "Cloud"];

  const projects = [
    {
      title: "Fintech Dashboard",
      category: "Web App",
      desc: "A comprehensive financial dashboard with real-time analytics and predictive modeling.",
      tech: ["Next.js", "Tailwind", "Node.js"],
      image: "/images/fintech.png"
    },
    {
      title: "HealthCare Plus",
      category: "Mobile App",
      desc: "Telemedicine mobile application connecting patients with doctors instantly.",
      tech: ["React Native", "Firebase", "Redux"],
      image: "/images/healthcare.png"
    },
    {
      title: "Enterprise Cloud Migration",
      category: "Cloud",
      desc: "Seamless migration of legacy systems to AWS with zero downtime.",
      tech: ["AWS", "Docker", "Kubernetes"],
      image: "/images/cloud.png"
    },
    {
      title: "E-Commerce Platform",
      category: "Web App",
      desc: "High-performance ecommerce solution supporting millions of transactions.",
      tech: ["React", "Express", "MongoDB"],
      image: "/images/ecommerce.png"
    },
    {
      title: "Smart Logistics",
      category: "Mobile App",
      desc: "Real-time tracking and supply chain management application.",
      tech: ["Flutter", "Google Maps API", "Go"],
      image: "/images/logistics.png"
    },
    {
      title: "Data Warehouse Setup",
      category: "Cloud",
      desc: "Scalable data warehousing solution for a Fortune 500 company.",
      tech: ["Snowflake", "Azure", "Python"],
      image: "/images/warehouse.png"
    }
  ];

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 pb-16 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4"
          >
            Our <span className="text-gradient">Portfolio</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Explore some of our most impactful digital transformations and software engineering projects.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat 
                  ? "bg-gradient-primary text-white shadow-md" 
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={project.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="h-48 relative overflow-hidden flex items-center justify-center bg-gray-100">
                <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <Link href="#" className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-[#0F172A] hover:bg-[#6366F1] hover:text-white transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-bold text-[#6366F1] uppercase tracking-wider mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                      {t}
                    </span>
                  ))}
                </div>

                <Link href="#" className="flex items-center text-[#0F172A] font-semibold hover:text-[#06B6D4] transition-colors text-sm">
                  View Case Study <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
