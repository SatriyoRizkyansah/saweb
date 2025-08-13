import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Clock, Heart, ArrowRight, Star, Zap, Shield } from "lucide-react";

const About: React.FC = () => {
  const stats = [
    { number: "50+", label: "Klien Puas", icon: <Heart className="w-6 h-6" /> },
    { number: "100+", label: "Project Selesai", icon: <Award className="w-6 h-6" /> },
    { number: "3+", label: "Tahun Pengalaman", icon: <Clock className="w-6 h-6" /> },
    { number: "24/7", label: "Support Ready", icon: <Users className="w-6 h-6" /> },
  ];

  const whyChooseUs = [
    {
      title: "Tim Berpengalaman",
      description: "Developer dan designer profesional dengan track record yang terbukti di berbagai industri.",
    },
    {
      title: "Teknologi Terdepan",
      description: "Menggunakan framework dan tools modern untuk hasil yang optimal dan future-proof.",
    },
    {
      title: "Komunikasi Transparan",
      description: "Update progress real-time dan komunikasi yang jelas di setiap tahap development.",
    },
    {
      title: "After-Sales Support",
      description: "Support dan maintenance berkelanjutan untuk memastikan website selalu optimal.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-yellow-50 via-green-50 to-emerald-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-yellow-400/10 to-green-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-green-400/10 to-yellow-400/10 rounded-full blur-3xl"
        />

        {/* Floating Stars */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -15, 0],
              x: [0, 8, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
            className="absolute"
            style={{
              top: `${15 + i * 12}%`,
              left: `${8 + i * 12}%`,
            }}
          >
            <Star className="w-4 h-4 text-yellow-400 opacity-30" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center bg-gradient-to-r from-yellow-100 to-green-100 border border-yellow-200 rounded-full px-6 py-3 mb-8 backdrop-blur-sm"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-green-500 rounded-full mr-3"
            />
            <span className="text-gray-700 text-sm font-medium">Tentang SAWEB</span>
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-none">
            Partner Terpercaya
            <br />
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="bg-gradient-to-r from-yellow-500 via-green-500 to-yellow-500 bg-clip-text text-transparent"
              style={{ backgroundSize: "300% 100%" }}
            >
              Digital Anda
            </motion.span>
          </motion.h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                <strong className="text-gray-900">SAWEB</strong> adalah tim developer dan designer yang berfokus pada pembuatan website berkualitas tinggi. Kami percaya bahwa setiap bisnis memiliki cerita unik yang layak diceritakan melalui
                platform digital yang menarik dan fungsional.
              </p>
              <p>
                Dengan pengalaman lebih dari 3 tahun, kami telah membantu <strong className="bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent">50+ klien</strong> dari berbagai industri untuk memiliki presence
                digital yang kuat dan menguntungkan.
              </p>
              <p>
                Komitmen kami bukan hanya selesai mengerjakan project, tapi memastikan website Anda menjadi <strong className="bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">aset digital</strong> yang terus
                memberikan value untuk bisnis Anda.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 group bg-gradient-to-r from-yellow-500 to-green-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center space-x-3"
            >
              <span>Mari Berkolaborasi</span>
              <motion.div
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/80 backdrop-blur-sm border border-white/80 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 group"
              >
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-500 to-green-500 rounded-xl text-white mb-4">
                  {stat.icon}
                </motion.div>
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                  className="text-3xl font-black bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 font-medium text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 backdrop-blur-sm border border-white/80 rounded-3xl p-12 relative overflow-hidden"
        >
          {/* Animated Background */}
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-green-400/5 rounded-3xl"
          />

          <div className="relative z-10">
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Mengapa Memilih SAWEB?</h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Lebih dari sekedar web developer, kami adalah partner yang akan membantu mengakselerasi growth bisnis Anda melalui solusi digital yang tepat.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="text-center group"
                >
                  <motion.h4 whileHover={{ scale: 1.05 }} className="text-lg font-bold bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent mb-3 group-hover:scale-105 transition-transform duration-200">
                    {item.title}
                  </motion.h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
