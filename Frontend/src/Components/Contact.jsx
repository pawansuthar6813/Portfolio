import React, { useState, useEffect, useRef } from "react";
import * as Icons from "lucide-react";
import data from "../data.json";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  const contact = data.contact;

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500"></div>
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-5xl font-black text-white mb-4">{contact.heading}</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 text-lg">{contact.subheading}</p>
        </div>

        {/* Contact Info Cards */}
        <div
          className={`grid md:grid-cols-3 gap-6 mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          {contact.methods.map((method, i) => {
            const Icon = Icons[method.icon];
            const isLink = method.link ? true : false;

            const cardContent = (
              <div className={`bg-gradient-to-br ${method.color}/20 to-gray-900/5 border border-gray-700 p-8 min-h-[200px] rounded-2xl text-center hover:border-opacity-60 transition-all duration-300 transform hover:scale-105 flex flex-col justify-center break-words`}>
                <Icon size={40} className={`${method.color} mb-3 mx-auto`} />
                <p className="text-gray-300 text-sm">{method.title}</p>
                <p className="text-white font-bold mt-2 text-sm sm:text-base leading-snug break-words">{method.value}</p>
              </div>
            );

            return isLink ? (
              <a key={i} href={method.link} target="_blank" rel="noopener noreferrer">
                {cardContent}
              </a>
            ) : (
              <div key={i}>{cardContent}</div>
            );
          })}

        </div>

        {/* Contact Form */}
        <div
          className={`bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-700 rounded-2xl p-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <div className="space-y-6">
            <div>
              <label className="block text-white font-semibold mb-3">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows="5"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-400 resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg"
            >
              Send Message ✨
            </button>

            {submitted && (
              <div className="p-4 bg-green-500/20 border border-green-500/50 text-green-300 rounded-lg text-center font-semibold animate-pulse">
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
