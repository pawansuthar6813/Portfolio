import React, { useState, useEffect, useRef } from "react";
import * as Icons from "lucide-react";
import data from "../data.json";

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const skillsData = data.skills;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="py-24 bg-gray-950 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-5xl font-black text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category, idx) => {
            const Icon = Icons[category.icon];
            return (
              <div
                key={idx}
                className={`group relative transition-all duration-1000 cursor-pointer flex flex-col
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                `}
                style={{ transitionDelay: `${idx * 100}ms` }}
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
              >
                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-all duration-300`}
                ></div>

                {/* Card */}
                <div className="relative bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 group-hover:shadow-2xl flex-1 overflow-hidden">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon
                      size={32}
                      strokeWidth={2}
                      className={`text-transparent bg-clip-text bg-gradient-to-r ${category.color}`}
                    />
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>

                  <div
                    className={`space-y-3 transition-[max-height] duration-500 ease-in-out overflow-hidden ${expanded ? "max-h-[400px]" : "max-h-[150px]"
                      }`}
                  >
                    {category.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-gray-300 group-hover:text-white transition-colors"
                      >
                        <div
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        ></div>
                        <span className="text-sm font-medium">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
