import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone, MapPin, Send } from "lucide-react";

const Contact: React.FC = () => {
  const contactMethods = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "WhatsApp",
      description: "Chat langsung untuk respon cepat",
      value: "+62 812-3456-7890",
      action: "Chat Sekarang",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      description: "Untuk inquiry dan proposal detail",
      value: "hello@saweb.dev",
      action: "Kirim Email",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telepon",
      description: "Konsultasi via telepon",
      value: "+62 812-3456-7890",
      action: "Call Now",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center bg-gradient-to-r from-red-50 to-blue-50 border border-red-100 rounded-full px-4 py-2 mb-8"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
            <span className="text-gray-700 text-sm font-medium">Mari Diskusi Project Anda</span>
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-none">
            Mulai Project
            <br />
            <span className="bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent">Impian Anda</span>
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Punya ide website yang brilliant? Mari kita wujudkan bersama. Konsultasi gratis untuk menentukan solusi terbaik untuk kebutuhan Anda.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-gray-50 to-blue-50 border border-gray-100 rounded-3xl p-8 lg:p-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Ceritakan Project Anda</h3>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama</label>
                  <input
                    type="text"
                    placeholder="Nama lengkap Anda"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+62 812-3456-7890"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Project</label>
                <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                  <option value="">Pilih jenis project</option>
                  <option value="company-profile">Company Profile</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="landing-page">Landing Page</option>
                  <option value="web-app">Web Application</option>
                  <option value="redesign">Redesign Website</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi Project</label>
                <textarea
                  rows={4}
                  placeholder="Ceritakan tentang project yang Anda inginkan, goals, target audience, fitur yang dibutuhkan, dll."
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-red-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <Send className="w-5 h-5" />
                <span>Kirim Pesan</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Methods */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Kami Langsung</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">Lebih suka komunikasi langsung? Pilih cara yang paling nyaman untuk Anda. Tim kami siap membantu dari konsultasi hingga maintenance.</p>
            </div>

            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">{method.icon}</div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">{method.title}</h4>
                      <p className="text-gray-600 text-sm mb-2">{method.description}</p>
                      <p className="font-semibold text-gray-900 mb-3">{method.value}</p>
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200">{method.action} →</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-gray-50 to-blue-50 border border-gray-100 rounded-2xl p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Remote Team</h4>
                  <p className="text-gray-600 text-sm">Kami bekerja secara remote untuk memberikan fleksibilitas maksimal dan hasil terbaik untuk klien di seluruh Indonesia.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
