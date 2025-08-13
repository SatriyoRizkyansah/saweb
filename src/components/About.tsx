import React from "react";
import { motion } from "framer-motion";

const About: React.FC = () => {
  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "3+", label: "Years Experience" },
    { number: "99%", label: "Client Satisfaction" },
  ];

  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description: "We stay ahead of the curve with the latest technologies and design trends.",
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description: "We work closely with our clients to ensure their vision becomes reality.",
    },
    {
      icon: "⚡",
      title: "Performance",
      description: "We build fast, efficient websites that deliver exceptional user experiences.",
    },
    {
      icon: "🎯",
      title: "Results",
      description: "We focus on delivering measurable results that drive your business forward.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About SAWEB</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">We're a passionate team of developers and designers dedicated to creating exceptional digital experiences that help businesses grow and succeed online.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded with a vision to bridge the gap between cutting-edge technology and beautiful design, SAWEB has been helping businesses establish their digital presence for over three years.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We believe that every business deserves a website that not only looks amazing but also performs exceptionally. Our team combines technical expertise with creative vision to deliver solutions that exceed expectations.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From startups to established enterprises, we've had the privilege of working with diverse clients across various industries, helping them achieve their digital goals and drive meaningful results.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6">Why Choose Us?</h4>
              <ul className="space-y-4">
                {["Modern, responsive designs", "Clean, maintainable code", "SEO-optimized websites", "Fast loading times", "Ongoing support & maintenance", "Competitive pricing"].map((item, index) => (
                  <motion.li key={index} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-300 rounded-full mr-3"></span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Values</h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">These core values guide everything we do and shape how we work with our clients.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
