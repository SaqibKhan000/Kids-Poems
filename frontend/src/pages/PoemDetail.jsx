import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { motion } from 'framer-motion';
import { ChevronLeft, Play, Pause, Bookmark, Share2 } from 'lucide-react';

const PoemDetail = () => {
  const { id } = useParams();
  const [poem, setPoem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);

  useEffect(() => {
    const fetchPoem = async () => {
      try {
        const { data } = await api.get(`/poems/${id}`);
        setPoem(data);
        if (data.audioUrl) {
          const newAudio = new Audio(data.audioUrl);
          setAudio(newAudio);
          newAudio.onended = () => setIsPlaying(false);
        }
      } catch (error) {
        console.error('Error fetching poem:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPoem();

    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [id]);

  const togglePlay = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  if (loading) return <div className="pt-32 text-center">Loading magic...</div>;
  if (!poem) return <div className="pt-32 text-center">Poem not found!</div>;

  return (
    <div className="pt-24 pb-20 px-4 max-w-4xl mx-auto">
      <Link to="/poems" className="inline-flex items-center text-primary font-bold mb-8 hover:underline">
        <ChevronLeft size={20} /> Back to Library
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-secondary/10 border border-gray-100"
      >
        <div className="relative h-64 md:h-96">
          <img 
            src={poem.coverImage || 'https://images.unsplash.com/photo-1543004218-ee14172c7e8e?auto=format&fit=crop&q=80&w=1200'}
            alt={poem.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-bottom p-8">
            <div className="mt-auto">
              <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-2 inline-block uppercase">
                {poem.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white font-comic">{poem.title}</h1>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {/* Audio Controls */}
          {poem.audioUrl && (
            <div className="bg-gray-50 rounded-2xl p-6 flex items-center gap-6 mb-10 border border-gray-100">
               <button 
                onClick={togglePlay}
                className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg hover:bg-secondary transition-colors"
               >
                {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
               </button>
               <div className="flex-1">
                 <p className="font-bold text-gray-800">Listen to the Rhyme!</p>
                 <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: isPlaying ? "100%" : "0%" }}
                    transition={{ duration: audio?.duration || 0, ease: "linear" }}
                    className="h-full bg-primary"
                   />
                 </div>
               </div>
            </div>
          )}

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-medium whitespace-pre-line bg-baby-blue/20 p-8 rounded-2xl border-l-8 border-primary italic">
            {poem.content}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-gray-500 hover:text-primary font-medium">
                <Bookmark size={20} /> Save for later
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-primary font-medium">
                <Share2 size={20} /> Spread the Joy
              </button>
            </div>
            <p className="text-gray-400 text-sm">Best for: {poem.ageGroup}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PoemDetail;
