import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Search, Filter, Music } from 'lucide-react';

const PoemsListing = () => {
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchPoems = async () => {
      try {
        const { data } = await api.get('/poems');
        setPoems(data);
      } catch (error) {
        console.error('Error fetching poems:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPoems();
  }, []);

  const filteredPoems = poems.filter(poem => 
    (category === 'All' || poem.category === category) &&
    (poem.title.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <h1 className="text-4xl font-bold font-comic text-gray-800">Our Magical Collection</h1>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Search rhymes..."
              className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-gray-100 focus:border-primary focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-3 rounded-2xl border-2 border-gray-100 focus:border-primary focus:outline-none bg-white text-gray-600"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Animals">Animals</option>
            <option value="Nature">Nature</option>
            <option value="Bedtime">Bedtime</option>
            <option value="Funny">Funny</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredPoems.length > 0 ? (
            filteredPoems.map((poem, index) => (
              <motion.div
                key={poem._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card-kid group h-full flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={poem.coverImage || 'https://images.unsplash.com/photo-1543004218-ee14172c7e8e?auto=format&fit=crop&q=80&w=400'} 
                    alt={poem.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-primary shadow-sm">
                      {poem.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{poem.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{poem.description}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded text-gray-600 uppercase">
                      Age: {poem.ageGroup}
                    </span>
                    <Link 
                      to={`/poems/${poem._id}`}
                      className="text-primary hover:text-secondary font-bold flex items-center gap-1 group/btn"
                    >
                      Read
                      <Music size={16} className="transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-2xl text-gray-400 font-comic">No magic rhymes found here yet!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PoemsListing;
