import React from "react";
import { motion } from "framer-motion";
import type { Service } from "../types";

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: "Web Development",
      description: "Kode yang bersih, performa yang kilat, dan user experience yang memukau.",
      icon: "⚡",
      features: ["React/Next.js", "TypeScript", "Performance Optimization", "SEO Ready"],
    },
    {
      id: 2,
      title: "UI/UX Design",
      description: "Desain yang tidak hanya cantik, tapi juga solve real problems.",
      icon: "🎨",
      features: ["User Research", "Prototype", "Design System", "Usability Testing"],
    },
    {
      id: 3,
      title: "E-commerce",
      description: "Toko online yang converts visitors menjadi paying customers.",
      icon: "🛒",
      features: ["Payment Integration", "Inventory System", "Analytics", "Mobile-first"],
    },
    {
      id: 4,
      title: "Brand Identity",
      description: "Visual identity yang memorable dan consistently applied.",
      icon: "✨",
      features: ["Logo Design", "Brand Guidelines", "Color Palette", "Typography"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute top-20 right-20 w-64 h-64 bg-orange-500/5 organic-shape" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute bottom-20 left-20 w-48 h-48 bg-green-500/5 organic-shape-2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
            What we do best
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-none">
            Services yang
            <span className="block text-orange-500">Bikin Beda</span>
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="text-xl text-gray-600 leading-relaxed max-w-2xl">
            Kami ga cuma ngerjain project, tapi partnership jangka panjang. Setiap line of code, setiap pixel, setiap interaction dirancang untuk maximize impact bisnis Anda.
          </motion.p>
        </div>

        {/* Services Grid - Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
              className={`group relative ${index === 1 ? "lg:mt-12" : index === 2 ? "lg:mt-24" : index === 3 ? "lg:mt-8" : ""}`}
            >
              <div className="bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                  <div className={`w-full h-full ${index % 2 === 0 ? "dot-pattern" : "bg-gradient-to-br from-orange-500 to-green-500"}`} />
                </div>

                {/* Icon */}
                <motion.div whileHover={{ scale: 1.2, rotate: 10 }} className="text-6xl mb-6 relative z-10">
                  {service.icon}
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">{service.title}</h3>

                  <p className="text-gray-600 mb-8 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                        className="flex items-center text-sm text-gray-700"
                      >
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 group-hover:bg-green-500 transition-colors duration-300"></div>
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gray-50 text-gray-700 py-3 px-6 rounded-2xl hover:bg-orange-50 hover:text-orange-600 transition-all duration-300 font-medium group-hover:bg-orange-500 group-hover:text-white"
                  >
                    Learn More →
                  </motion.button>
                </div>
              </div>

              {/* Floating accent */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute -top-2 -right-2 w-6 h-6 rounded-full ${index % 2 === 0 ? "bg-orange-500" : "bg-green-500"} opacity-20 group-hover:opacity-60 transition-opacity duration-300`}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 }} className="text-center mt-20">
          <div className="bg-gray-50 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Punya project dalam pikiran?</h3>
            <p className="text-xl text-gray-600 mb-8">Let's discuss dan lihat bagaimana kita bisa help your vision jadi reality.</p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              Start Conversation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
