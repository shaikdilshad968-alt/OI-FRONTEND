import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tighter inline-block mb-4">
              <span className="text-[#0F172A]">Outpro</span>
              <span className="text-gradient">India</span>
            </Link>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Transforming businesses through innovative digital solutions and enterprise-grade technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#6366F1] transition-colors">
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#6366F1] transition-colors">
                <FaTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#6366F1] transition-colors">
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#6366F1] transition-colors">
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#0F172A] font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-[#6366F1] transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-[#6366F1] transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-600 hover:text-[#6366F1] transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-[#6366F1] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#0F172A] font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services" className="text-gray-600 hover:text-[#6366F1] transition-colors">Web Development</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-[#6366F1] transition-colors">Cloud Solutions</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-[#6366F1] transition-colors">UI/UX Design</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-[#6366F1] transition-colors">Digital Transformation</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#0F172A] font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-[#6366F1] mr-3 mt-0.5" />
                <span className="text-gray-600">Tech Park, Phase 1, Bangalore, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-[#6366F1] mr-3" />
                <span className="text-gray-600">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-[#6366F1] mr-3" />
                <span className="text-gray-600">hello@outproindia.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Outpro India. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-[#6366F1] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#6366F1] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
