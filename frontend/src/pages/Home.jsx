import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Star, Zap, Music, Heart } from 'lucide-react';

const Home = () => {
  const categories = [
    { title: 'Animal Poems', icon: '🦁', color: 'bg-kid-blue' },
    { title: 'Nature Rhymes', icon: '🌳', color: 'bg-kid-green' },
    { title: 'Bedtime Stories', icon: '🌙', color: 'bg-kid-pink' },
    { title: 'Funny Verses', icon: '😄', color: 'bg-kid-yellow' },
  ];

  return (
    <div className="overflow-hidden">
      <Hero />
      
      {/* Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold font-comic text-gray-800 mb-12"
          >
            Explore Magic Categories
          </motion.h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className={`${cat.color} p-8 rounded-3xl cursor-pointer transition-shadow hover:shadow-xl group`}
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold font-comic text-gray-700">{cat.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold font-comic text-gray-800 mb-6 flex items-center gap-3">
              <Star className="text-yellow-500 fill-yellow-500" />
              Featured Rhyme of the Day
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Every day we pick a special poem for you. Today's favorite is "The Brave Little Squirrel" - a story about courage and kindness.
            </p>
            <div className="flex gap-4">
              <button className="btn-primary flex items-center gap-2">
                <Music size={20} />
                Listen Now
              </button>
              <button className="btn-secondary flex items-center gap-2">
                <Heart size={20} />
                Add to Favorites
              </button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
                alt="Featured Poem" 
                className="relative rounded-3xl shadow-2xl border-8 border-white"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
