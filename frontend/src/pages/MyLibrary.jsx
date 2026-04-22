import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Library, Star, ChevronRight, Play } from 'lucide-react';

const MyLibrary = () => {
  const [savedPoems, setSavedPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchSavedPoems = async () => {
      try {
        const { data } = await api.get('/auth/saved-poems');
        setSavedPoems(data);
      } catch (err) {
        console.error('Error fetching saved poems:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchSavedPoems();
    }
  }, [user]);

  if (loading) {
    return <div className="pt-32 text-center text-primary font-comic text-2xl animate-pulse">Opening your magic chest...</div>;
  }

  return (
    <div className="pt-24 pb-20 px-4 min-h-screen bg-kid-blue/5">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center">
            <motion.div 
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               className="inline-block p-4 bg-primary rounded-full text-white mb-4 shadow-xl shadow-primary/20"
            >
                <Library size={48} />
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-800 font-comic mb-4">My Magic Library</h1>
            <p className="text-xl text-gray-500 font-bold">All your favorite adventures in one place! ✨</p>
        </header>

        {savedPoems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedPoems.map((poem, index) => (
              <motion.div
                key={poem._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-gray-200/50 border-4 border-white group"
              >
                <div className="relative h-48">
                  <img 
                    src={poem.coverImage} 
                    alt={poem.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-black text-gray-700">{poem.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-800 font-comic mb-2 line-clamp-1">{poem.title}</h3>
                  <p className="text-gray-500 font-bold text-sm mb-6 line-clamp-2">{poem.description}</p>
                  
                  <Link 
                    to={`/poems/${poem._id}`}
                    className="w-full py-4 bg-kid-yellow rounded-2xl flex items-center justify-center gap-2 font-black text-gray-700 hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95"
                  >
                    Read & Listen <Play size={20} fill="currentColor" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white rounded-[3rem] shadow-inner shadow-gray-100 border-4 border-dashed border-gray-200"
          >
            <div className="text-8xl mb-6">📚</div>
            <h2 className="text-3xl font-black text-gray-400 font-comic mb-8">Your chest is empty!</h2>
            <Link 
                to="/poems" 
                className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-full text-2xl font-black hover:bg-secondary transition-all shadow-xl hover:shadow-primary/30"
            >
                Find New Poems <ChevronRight size={32} strokeWidth={3} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyLibrary;
