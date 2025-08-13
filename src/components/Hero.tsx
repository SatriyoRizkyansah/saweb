import React from "react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-green-50 relative overflow-hidden">
      {/* Unique Background Elements */}
      <div className="absolute inset-0">
        {/* Large organic shape */}
        <motion.div initial={{ scale: 0, rotate: 0 }} animate={{ scale: 1, rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-20 right-20 w-96 h-96 bg-orange-500/10 organic-shape" />

        {/* Floating geometric elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-40 left-20 w-24 h-24 bg-green-500/20 rounded-2xl"
        />

        <motion.div
          animate={{
            y: [0, 15, 0],
            x: [0, 10, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-40 right-40 w-16 h-16 bg-orange-600/30 organic-shape-2"
        />

        {/* Dot pattern overlay */}
        <div className="absolute inset-0 dot-pattern" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-screen">
          {/* Left side - Text content */}
          <div className="lg:col-span-7 pt-20">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></span>
                Available for new projects
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-6xl md:text-8xl font-black text-gray-900 mb-8 leading-none">
                WEB
                <span className="block text-orange-500">CRAFT</span>
                <span className="block text-2xl md:text-3xl font-normal text-gray-600 mt-4">yang memorable</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed max-w-2xl">
                Kami tidak sekedar membuat website. Kami menciptakan
                <span className="text-orange-600 font-semibold"> pengalaman digital </span>
                yang membuat audiens Anda berhenti scroll dan mulai engage.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="flex flex-col sm:flex-row gap-6">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-2xl"
                >
                  Mulai Project
                  <motion.span className="inline-block ml-2" animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    →
                  </motion.span>
                </motion.button>

                <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-orange-50 transition-all duration-300">
                  Lihat Portfolio
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right side - Visual element */}
          <div className="lg:col-span-5 relative">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.4 }} className="relative">
              {/* Main visual card */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-xs text-gray-400">saweb.studio</div>
                  </div>

                  <div className="h-40 bg-gradient-to-br from-orange-400 to-green-400 rounded-2xl relative overflow-hidden">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute inset-4 bg-white/20 rounded-xl backdrop-blur-sm"
                    />
                    <div className="absolute bottom-4 left-4 text-white font-bold">Creative Web Solutions</div>
                  </div>

                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded-lg w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
                  </div>
                </div>
              </div>

              {/* Floating elements around the card */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -top-4 -right-4 bg-orange-500 text-white p-3 rounded-2xl shadow-lg z-20">
                <span className="text-2xl">⚡</span>
              </motion.div>

              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -bottom-4 -left-4 bg-green-500 text-white p-3 rounded-2xl shadow-lg z-20">
                <span className="text-2xl">🎨</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator - redesigned */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
          <span className="text-sm text-gray-500 mb-2">Scroll untuk explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-6 h-10 border-2 border-orange-500 rounded-full flex justify-center">
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-1 h-3 bg-orange-500 rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
