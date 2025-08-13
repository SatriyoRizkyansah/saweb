import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Palette, Smartphone, Zap, Shield, Headphones, Sparkles, Rocket, Play, Upload } from 'lucide-react';

const Services: React.FC = () => {
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Palette, Smartphone, Zap, Shield, Headphones, Sparkles, Rocket, Play, Upload, MousePointer2, CheckCircle } from 'lucide-react';

const Services: React.FC = () => {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dropZoneActive, setDropZoneActive] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Website modern dengan teknologi terdepan yang cepat, aman, dan mudah dikelola.',
      icon: <Code2 className="w-8 h-8" />,
      features: ['React/Next.js', 'TypeScript', 'Optimasi SEO', 'Performance Tinggi'],
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 2,
      title: 'UI/UX Design',
      description: 'Desain yang tidak hanya cantik, tapi juga solve masalah dan tingkatkan konversi.',
      icon: <Palette className="w-8 h-8" />,
      features: ['User Research', 'Prototype Interaktif', 'Design System', 'Usability Testing'],
      color: 'from-green-400 to-emerald-500'
    },
    {
      id: 3,
      title: 'Responsive Design',
      description: 'Website yang tampil sempurna di semua perangkat, dari mobile hingga desktop.',
      icon: <Smartphone className="w-8 h-8" />,
      features: ['Mobile-First', 'Cross-Browser', 'Touch Optimization', 'Adaptive Layout'],
      color: 'from-yellow-500 to-green-500'
    },
    {
      id: 4,
      title: 'Performance Optimization',
      description: 'Website yang loading cepat dan performa optimal untuk pengalaman terbaik.',
      icon: <Zap className="w-8 h-8" />,
      features: ['Fast Loading', 'Core Web Vitals', 'Image Optimization', 'CDN Integration'],
      color: 'from-orange-400 to-yellow-500'
    },
    {
      id: 5,
      title: 'Security & Maintenance',
      description: 'Keamanan tingkat enterprise dan maintenance rutin untuk menjaga website tetap optimal.',
      icon: <Shield className="w-8 h-8" />,
      features: ['SSL Certificate', 'Security Updates', 'Backup Otomatis', 'Monitoring 24/7'],
      color: 'from-emerald-400 to-green-500'
    },
    {
      id: 6,
      title: 'Support & Training',
      description: 'Dukungan teknis dan pelatihan untuk memastikan Anda bisa mengelola website dengan mudah.',
      icon: <Headphones className="w-8 h-8" />,
      features: ['Training Session', 'Dokumentasi Lengkap', 'Support Via WhatsApp', 'Video Tutorial'],
      color: 'from-green-500 to-yellow-500'
    }
  ];

  const draggableFeatures = [
    { id: 'responsive', label: 'Responsive Design', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'fast', label: 'Loading Cepat', icon: <Zap className="w-5 h-5" /> },
    { id: 'secure', label: 'Keamanan Tinggi', icon: <Shield className="w-5 h-5" /> },
    { id: 'modern', label: 'Design Modern', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'seo', label: 'SEO Optimized', icon: <Rocket className="w-5 h-5" /> },
    { id: 'support', label: 'Support 24/7', icon: <Headphones className="w-5 h-5" /> }
  ];

  const handleDragStart = (featureId: string) => {
    setDraggedItem(featureId);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDropZoneActive(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDropZoneActive(true);
  };

  const handleDragLeave = () => {
    setDropZoneActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem && !selectedFeatures.includes(draggedItem)) {
      setSelectedFeatures([...selectedFeatures, draggedItem]);
    }
    setDropZoneActive(false);
    setDraggedItem(null);
  };

  const removeFeature = (featureId: string) => {
    setSelectedFeatures(selectedFeatures.filter(id => id !== featureId));
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-yellow-50 via-green-50 to-emerald-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-yellow-400/10 to-green-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-green-400/10 to-yellow-400/10 rounded-full blur-3xl"
        />
        
        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
            className={`absolute w-4 h-4 bg-gradient-to-r from-yellow-400 to-green-400 rounded-full opacity-20`}
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header with Sparkle Animation */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center bg-gradient-to-r from-yellow-100 to-green-100 border border-yellow-200 rounded-full px-6 py-3 mb-8 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-yellow-600 mr-3" />
            </motion.div>
            <span className="text-gray-700 text-sm font-medium">Layanan Unggulan Kami</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-none"
          >
            Layanan yang
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              className="bg-gradient-to-r from-yellow-500 via-green-500 to-yellow-500 bg-clip-text text-transparent bg-300%"
              style={{ backgroundSize: '300% 100%' }}
            >
              Bikin WOW!
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Kami tidak hanya membuat website, tapi menciptakan solusi digital yang 
            mengubah cara bisnis Anda berinteraksi dengan customer.
          </motion.p>
        </div>

        {/* Services Grid with Enhanced Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="group bg-white/80 backdrop-blur-sm border border-white/60 rounded-3xl p-8 hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500 relative overflow-hidden"
            >
              {/* Animated Background Gradient */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 rounded-3xl`}
              />

              {/* Floating Elements */}
              <motion.div
                animate={{
                  y: [0, -5, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 2 + index * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-r from-yellow-400 to-green-400 rounded-full opacity-20"
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Animated Icon */}
                <motion.div
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 5,
                    transition: { duration: 0.2 }
                  }}
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl text-white mb-6 group-hover:shadow-lg transition-shadow duration-300`}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2
                    }}
                  >
                    {service.icon}
                  </motion.div>
                </motion.div>

                {/* Title with Gradient Animation */}
                <motion.h3 
                  className="text-2xl font-bold text-gray-900 mb-4 group-hover:bg-gradient-to-r group-hover:from-yellow-600 group-hover:to-green-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {service.title}
                </motion.h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>

                {/* Features with Stagger Animation */}
                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.5, 
                        delay: (index * 0.1) + (featureIndex * 0.1)
                      }}
                      whileHover={{ x: 5 }}
                      className="flex items-center text-sm text-gray-700 cursor-pointer"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: featureIndex * 0.2
                        }}
                        className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`}
                      />
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative Animated Elements */}
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3
                }}
                className="absolute bottom-4 left-4 w-8 h-8 bg-gradient-to-br from-yellow-400/20 to-green-400/20 rounded-full"
              />
            </motion.div>
          ))}
        </div>

        {/* Interactive Drag & Drop Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-gradient-to-br from-white/90 to-yellow-50/90 backdrop-blur-sm border border-white/60 rounded-3xl p-12 relative overflow-hidden"
        >
          {/* Background Animation */}
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-green-400/5 rounded-3xl"
          />

          <div className="relative z-10">
            <div className="text-center mb-12">
              <motion.div
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="inline-flex items-center mb-6"
              >
                <Rocket className="w-8 h-8 text-yellow-600 mr-3" />
                <span className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent">
                  Mulai Project Impian Anda
                </span>
              </motion.div>
              
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Drag & Drop Fitur Yang Anda Inginkan!
              </h3>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Tarik fitur-fitur yang Anda butuhkan ke area project untuk memulai diskusi tentang website impian Anda.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Draggable Features */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                  <MousePointer2 className="w-5 h-5 mr-2 text-yellow-600" />
                  Fitur Yang Tersedia
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {draggableFeatures.map((feature) => (
                    <motion.div
                      key={feature.id}
                      draggable
                      onDragStart={() => handleDragStart(feature.id)}
                      onDragEnd={handleDragEnd}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileDrag={{ scale: 1.1, rotate: 5 }}
                      className={`
                        p-4 bg-gradient-to-r from-yellow-100 to-green-100 border border-yellow-200 rounded-xl 
                        cursor-grab active:cursor-grabbing flex items-center space-x-3 
                        hover:shadow-lg transition-all duration-200
                        ${selectedFeatures.includes(feature.id) ? 'opacity-50' : ''}
                        ${draggedItem === feature.id ? 'shadow-xl bg-gradient-to-r from-yellow-200 to-green-200' : ''}
                      `}
                    >
                      {feature.icon}
                      <span className="font-medium text-gray-700 text-sm">{feature.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Drop Zone */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                  <Upload className="w-5 h-5 mr-2 text-green-600" />
                  Project Anda
                </h4>
                <motion.div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  animate={{
                    scale: dropZoneActive ? 1.02 : 1,
                    borderColor: dropZoneActive ? '#10b981' : '#d1d5db',
                  }}
                  className={`
                    min-h-48 border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300
                    ${dropZoneActive ? 'bg-green-50 border-green-400' : 'bg-gray-50 border-gray-300'}
                  `}
                >
                  {selectedFeatures.length === 0 ? (
                    <motion.div
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="flex flex-col items-center justify-center h-full text-gray-500"
                    >
                      <Upload className="w-12 h-12 mb-4 opacity-50" />
                      <p className="text-lg font-medium mb-2">Drop fitur di sini</p>
                      <p className="text-sm">Tarik fitur yang Anda inginkan ke area ini</p>
                    </motion.div>
                  ) : (
                    <div className="space-y-3">
                      <h5 className="text-lg font-semibold text-gray-900 mb-4">Fitur Yang Dipilih:</h5>
                      <AnimatePresence>
                        {selectedFeatures.map((featureId) => {
                          const feature = draggableFeatures.find(f => f.id === featureId);
                          return feature ? (
                            <motion.div
                              key={featureId}
                              initial={{ opacity: 0, scale: 0.8, y: -20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.8, y: -20 }}
                              className="flex items-center justify-between p-3 bg-gradient-to-r from-green-100 to-yellow-100 border border-green-200 rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                {feature.icon}
                                <span className="font-medium text-gray-700">{feature.label}</span>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => removeFeature(featureId)}
                                className="text-red-500 hover:text-red-700"
                              >
                                ×
                              </motion.button>
                            </motion.div>
                          ) : null;
                        })}
                      </AnimatePresence>
                      
                      {selectedFeatures.length > 0 && (
                        <motion.button
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="mt-6 w-full bg-gradient-to-r from-yellow-500 to-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          <Play className="w-5 h-5" />
                          <span>Mulai Diskusi Project</span>
                        </motion.button>
                      )}
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
