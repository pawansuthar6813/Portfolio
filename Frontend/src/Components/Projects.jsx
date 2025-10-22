import React, { useState, useEffect, useRef } from "react";
import data from "../data.json";
import { Car, Link } from "lucide-react";

const iconMap = {
  Car: Car,
  Link: Link,
};

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { title, underlineGradient, items } = data.projects;

  return (
    <section id="projects" ref={ref} className="py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-5xl font-black text-white mb-4">{title}</h2>
          <div
            className={`h-1 w-24 bg-gradient-to-r ${underlineGradient} mx-auto rounded-full`}
          ></div>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((project, idx) => {
            const Icon = iconMap[project.icon];
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
                className={`group relative transition-all duration-1000 ${isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                  }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-30 rounded-2xl blur-2xl transition-all duration-500`}
                ></div>

                {/* Card */}
                <div className="relative bg-gray-800 rounded-2xl overflow-hidden border-2 border-gray-700 hover:border-gray-600 transition-all duration-300 group-hover:shadow-2xl h-full flex flex-col">
                  <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-8 h-8 bg-gradient-to-br ${project.gradient} rounded-lg p-1.5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                        <Icon className="w-full h-full text-white" strokeWidth={2.5} />
                      </div>
                      <div
                        className={`px-3 py-1 bg-gradient-to-r ${project.gradient} text-white text-xs font-bold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300`}
                      >
                        Featured
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">
                      {project.title}
                    </h3>

                    <p className="text-gray-300 mb-6 flex-grow leading-relaxed">
                      {project.description}
                    </p>

                    {/* Hover Features */}
                    <div
                      className={`mb-6 overflow-hidden transition-all duration-500 max-h-0 group-hover:max-h-12 ${hoveredProject === idx ? "max-h-12" : ""
                        }`}
                    >
                      <div className="flex flex-wrap gap-2">
                        {project.features.map((feature, i) => (
                          <span
                            key={i}
                            className="text-xs px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full"
                          >
                            ✓ {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack + Link */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className="text-xs font-semibold px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.link}
                        target="new"
                        className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 opacity-0 group-hover:opacity-100`}
                      >
                        View Project{" "}
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </a>
                    </div>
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

export default Projects;
