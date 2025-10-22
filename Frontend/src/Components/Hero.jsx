import React, { useState } from "react";
import data from "../data.json";
import AnimatedBg from "./AnimatedBg.jsx";
import { Github, Linkedin, Mail } from "lucide-react";

const icons = { Github, Linkedin, Mail };

const Hero = () => {
  const hero = data.hero;
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      className="min-h-screen relative overflow-hidden pt-20 flex items-center justify-center bg-gray-950 text-white"
      onMouseMove={handleMouseMove}
    >
      <AnimatedBg />

      {/* Light following cursor */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="w-64 h-64 bg-blue-500/20 rounded-full blur-3xl transition-all duration-200"
          style={{
            left: `${mousePosition.x - 128}px`,
            top: `${mousePosition.y - 128}px`,
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Welcome Text */}
        <div className="mb-6 inline-block">
          <div className="px-6 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold backdrop-blur-sm hover:border-blue-400 transition-all duration-300">
            {hero.welcomeText}
          </div>
        </div>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient">
          {hero.name}
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
          {hero.subtitle}
        </p>

        {/* Description */}
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          {hero.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href={hero.buttons.primary.link}
            className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 font-semibold flex items-center gap-2"
          >
            {hero.buttons.primary.text}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>

          <a
            href={hero.buttons.secondary.link}
            className="px-8 py-4 border-2 border-blue-500 text-blue-400 rounded-xl hover:bg-blue-900/30 transition-all duration-300 font-semibold"
          >
            {hero.buttons.secondary.text}
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-16 flex justify-center gap-8 flex-wrap">
          {hero.socials.map((social, i) => {
            const Icon = icons[social.icon];
            return (
              <div key={i} className="flex flex-col items-center">
                <a
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 rounded-xl hover:bg-blue-900/30 transition-all duration-300 transform hover:scale-110"
                >
                  <Icon
                    size={25}
                    strokeWidth={2}
                    className={`${social.color} drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300`}
                  />
                </a>
                <span className="text-sm font-semibold text-gray-400 mt-2">{social.icon}</span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Local Styles */}
      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradient 8s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
