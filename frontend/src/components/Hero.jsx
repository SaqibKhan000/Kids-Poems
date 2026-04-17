import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Rocket } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-kid-blue via-white to-kid-pink overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], rotate: [0, -45, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute -bottom-24 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider"
            >
              🎉 Welcome to the Wonder World
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold font-comic text-gray-900 leading-[1.1] mb-8"
            >
              Explore and Hear the <span className="text-primary italic">Magic</span> of Poems
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed"
            >
              Dive into a collection of adventurous, funny, and heartwarming poems written and voiced just for kids. Let your imagination soar!
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <button className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
                <Rocket className="w-6 h-6" />
                Start Exploring
              </button>
              <button className="group px-8 py-4 rounded-full border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 flex items-center justify-center gap-2 transition-all">
                <PlayCircle className="group-hover:text-secondary" />
                See How it Works
              </button>
            </motion.div>
          </div>

          {/* Hero Illustration Placeholder (Use generated image or modern illustration) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 w-full max-w-2xl"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1543004218-ee14172c7e8e?auto=format&fit=crop&q=80&w=1000" 
                alt="Kid Reading" 
                className="w-full h-auto rounded-[3rem] shadow-2xl skew-y-1 transform hover:skew-y-0 transition-transform duration-500"
              />
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -left-10 bg-white p-6 rounded-3xl shadow-xl flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-kid-yellow rounded-full flex items-center justify-center text-2xl">🍯</div>
                <div className="text-left">
                  <p className="font-bold text-gray-800">Learn & Play</p>
                  <p className="text-sm text-gray-500">Interactive Stories</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
