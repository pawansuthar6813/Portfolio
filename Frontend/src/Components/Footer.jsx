import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Twitter, Mail, Heart, Sparkles } from 'lucide-react';
import data from '../data.json';

const iconMap = {
  Github: Github,
  Linkedin: Linkedin,
  Twitter: Twitter,
  Mail: Mail,
};

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const currentYear = new Date().getFullYear();
  const { brand, quickLinks, social, copyright } = data.footer;

  return (
    <footer
      ref={ref}
      className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white py-20 relative overflow-hidden border-t border-gray-800"
    >
      {/* Animated Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand Section */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`text-4xl font-black bg-gradient-to-r ${brand.gradient} bg-clip-text text-transparent`}>
                {brand.name}
              </div>
              <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {brand.tagline}
            </p>
            <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
          </div>

          {/* Quick Links Section */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              {quickLinks.title}
              <div className="h-px flex-grow bg-gradient-to-r from-gray-700 to-transparent"></div>
            </h4>
            <ul className="space-y-3">
              {quickLinks.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-blue-400 group-hover:w-4 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Section */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              {social.title}
              <div className="h-px flex-grow bg-gradient-to-r from-gray-700 to-transparent"></div>
            </h4>
            <div className="flex flex-wrap gap-4">
              {social.links.map((socialLink, idx) => {
                const Icon = iconMap[socialLink.icon];
                return (
                  <a
                    key={idx}
                    href={socialLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative w-12 h-12 bg-gray-800/50 backdrop-blur-sm ${socialLink.hoverColor} rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 border border-gray-700 hover:border-transparent`}
                    title={socialLink.platform}
                  >
                    {/* Glow effect */}
                    <div className={`absolute inset-0 ${socialLink.color} opacity-0 group-hover:opacity-20 rounded-xl blur-xl transition-all duration-300`}></div>
                    
                    <Icon className={`w-5 h-5 ${socialLink.color} group-hover:text-white transition-colors duration-300 relative z-10`} strokeWidth={2} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-gray-950 px-4">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          <p className="text-gray-500 text-sm flex items-center justify-center gap-2 flex-wrap">
            <span>© {currentYear} {copyright.name}.</span>
            <span>{copyright.text}</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse inline-block" fill="currentColor" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;