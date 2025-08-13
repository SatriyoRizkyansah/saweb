import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const currentProgress = window.scrollY;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;

      if (scrollHeight) {
        setScrollProgress((currentProgress / scrollHeight) * 100);
      }
    };

    window.addEventListener("scroll", updateScrollProgress);
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  return (
    <motion.div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.3 }}>
      <motion.div
        className="h-full bg-gradient-to-r from-orange-500 via-green-500 to-orange-500 origin-left shadow-lg"
        style={{
          scaleX: scrollProgress / 100,
          filter: "drop-shadow(0 0 6px rgba(255, 107, 53, 0.3))",
        }}
        transition={{ duration: 0.1 }}
      />

      {/* Progress indicator dot */}
      <motion.div
        className="absolute top-0 w-3 h-3 bg-orange-500 rounded-full shadow-lg transform -translate-y-1"
        style={{
          left: `${scrollProgress}%`,
          marginLeft: "-6px",
        }}
        transition={{ duration: 0.1 }}
      />
    </motion.div>
  );
};

export default ScrollProgress;
