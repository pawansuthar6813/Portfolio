import React, { useState, useEffect, useRef } from "react";
import data from "../data.json";
import { GraduationCap, MapPin, Phone } from "lucide-react";

const About = () => {
    const about = data.about;
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.1 });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="about" ref={ref} className="py-24 bg-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                    <h2 className="text-5xl font-black text-white mb-4">{about.title}</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className={`space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                        {about.paragraphs.map((p, i) => (
                            <p key={i} className="text-lg text-gray-300 leading-relaxed">{p}</p>
                        ))}
                        <div className="flex gap-4 flex-wrap pt-4">
                            {about.tags.map((tag, i) => (
                                <div
                                    key={i}
                                    className="px-4 py-2 bg-blue-900/30 rounded-lg text-blue-300 font-medium"
                                >
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                        <div className="space-y-4">
                            <div className="group p-6 bg-gray-800 rounded-2xl border-2 border-gray-700 hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 transform hover:scale-105">
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-3xl">
                                        <GraduationCap size={30} className="text-blue-400" />
                                    </span>
                                    <div>
                                        <p className="text-sm text-gray-400">CGPA</p>
                                        <p className="text-2xl font-black text-white">{about.details.cgpa}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="group p-6 bg-gray-800 rounded-2xl border-2 border-gray-700 hover:border-purple-400 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 transform hover:scale-105">
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-3xl">
                                        <MapPin size={30} className="text-purple-400" />
                                    </span>
                                    <div>
                                        <p className="text-sm text-gray-400">Location</p>
                                        <p className="text-2xl font-black text-white">{about.details.location}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="group p-6 bg-gray-800 rounded-2xl border-2 border-gray-700 hover:border-pink-400 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20 transform hover:scale-105">
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-3xl">
                                        <Phone size={30} strokeWidth={2} className="text-pink-400 group-hover:text-pink-300 transition-colors duration-300" />

                                    </span>
                                    <div>
                                        <p className="text-sm text-gray-400">Phone</p>
                                        <p className="text-2xl font-black text-white">{about.details.phone}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
