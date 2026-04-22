import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Play, Pause, Bookmark, Share2, Star } from 'lucide-react';

const PoemDetail = () => {
  const { id } = useParams();
  const [poem, setPoem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [message, setMessage] = useState('');

  const { user, updateSavedPoems } = useContext(AuthContext);
  const isSaved = user?.savedPoems?.some(p => (p._id || p) === id);

  useEffect(() => {
    const fetchPoem = async () => {
      try {
        const { data } = await api.get(`/poems/${id}`);
        setPoem(data);
        if (data.audioUrl) {
          const newAudio = new Audio(data.audioUrl);
          setAudio(newAudio);
          newAudio.onended = () => setIsPlaying(false);
          newAudio.ontimeupdate = () => setCurrentTime(newAudio.currentTime);
          newAudio.onloadedmetadata = () => setDuration(newAudio.duration);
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

  // Smooth animation loop for seeker
  useEffect(() => {
    let animationFrame;
    
    const updateSmoothTime = () => {
      if (audio && !audio.paused) {
        setCurrentTime(audio.currentTime);
        animationFrame = requestAnimationFrame(updateSmoothTime);
      }
    };

    if (isPlaying) {
      animationFrame = requestAnimationFrame(updateSmoothTime);
    } else {
      cancelAnimationFrame(animationFrame);
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying, audio]);

  const categoryThemes = {
    'Funny': { bg: 'bg-kid-yellow', accent: 'text-yellow-600', music: '/audio/funny.mp3' },
    'Nature': { bg: 'bg-kid-green', accent: 'text-green-600', music: '/audio/nature.mp3' },
    'Animals': { bg: 'bg-kid-blue', accent: 'text-blue-600', music: '/audio/animals.mp3' },
    'Bedtime': { bg: 'bg-kid-pink', accent: 'text-pink-600', music: '/audio/bedtime.mp3' },
    'default': { bg: 'bg-gray-100', accent: 'text-primary', music: '/audio/magic.mp3' }
  };

  if (loading) return <div className="pt-32 text-center text-primary font-comic text-2xl animate-pulse">Gathering stars...</div>;
  if (!poem) return <div className="pt-32 text-center text-gray-500 font-comic text-2xl">The rhyme went for a walk!</div>;

  const theme = categoryThemes[poem.category] || categoryThemes.default;

  const togglePlay = () => {
    if (isPlaying) {
      if (audio) audio.pause();
      const bgAudio = document.getElementById('bg-music');
      if (bgAudio) bgAudio.pause();
    } else {
      if (audio) {
        audio.play().catch(e => console.error("Narration Play Error:", e));
      }
      const bgAudio = document.getElementById('bg-music');
      if (bgAudio) {
        bgAudio.volume = 0.15;
        bgAudio.play().catch(e => console.warn("Background music missing - playing narration only."));
      }
    }

    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    if (audio) {
      audio.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleShare = async () => {
    const shareData = {
      title: poem.title,
      text: `Read this magical poem: ${poem.title}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setMessage('✨ Link copied to clipboard!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  const handleSave = async () => {
    if (!user) {
      setMessage('🔒 Please login to save poems!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      const { data } = await api.post('/auth/save-poem', { poemId: id });
      updateSavedPoems(data);
      setMessage(isSaved ? 'Removed from Library' : '✨ Saved to Library!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error saving poem:', err);
    }
  };


  return (
    <div className={`pt-24 pb-20 px-4 min-h-screen relative transition-colors duration-1000 ${theme.bg}/30`}>
      {/* Toast Notification */}
      <AnimatePresence>
        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-0 right-0 z-50 flex justify-center pointer-events-none"
          >
            <div className="bg-primary text-white px-6 py-3 rounded-full shadow-2xl font-black font-comic flex items-center gap-2 border-4 border-white">
              {message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Music Loop */}
      <audio id="bg-music" src={theme.music} loop />

      <div className="max-w-4xl mx-auto">
        <Link to="/poems" className="inline-flex items-center text-primary font-bold mb-8 hover:scale-105 transition-transform">
          <ChevronLeft size={20} /> Back to Library
        </Link>

        {/* Floating Decoration */}
        <div className="absolute top-40 right-10 opacity-20 hidden lg:block animate-bounce">
            <Bookmark size={80} className={theme.accent} />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5 border-4 border-white"
        >
          <div className="relative h-64 md:h-[450px]">
            <img 
              src={poem.coverImage || 'https://images.unsplash.com/photo-1543004218-ee14172c7e8e?auto=format&fit=crop&q=80&w=1200'}
              alt={poem.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 md:p-12">
              <div className="w-full">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${theme.bg} text-gray-700 px-4 py-1.5 rounded-full text-sm font-black mb-4 inline-block shadow-lg`}
                >
                  {poem.category.toUpperCase()}
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-4xl md:text-6xl font-black text-white font-comic drop-shadow-2xl"
                >
                  {poem.title}
                </motion.h1>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-14 relative overflow-hidden">
            {/* Audio Controls */}
            {poem.audioUrl ? (
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className={`${theme.bg} rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 mb-12 border-4 border-white shadow-xl`}
              >
                 <button 
                  onClick={togglePlay}
                  className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-secondary hover:rotate-6 transition-all transform active:scale-95"
                 >
                  {isPlaying ? <Pause size={40} /> : <Play size={40} className="ml-2" />}
                 </button>
                 <div className="flex-1 w-full md:w-auto">
                   <p className={`text-xl font-black ${theme.accent} font-comic text-center md:text-left mb-2`}>
                    {isPlaying ? "✨ Listening to the Magic..." : "Tap to hear the Fairy Tale!"}
                   </p>
                   
                   <div className="flex items-center gap-4">
                     <span className="text-xs font-bold text-gray-500 w-10">{formatTime(currentTime)}</span>
                     <input 
                       type="range"
                       min={0}
                       max={duration || 0}
                       step="any"
                       value={currentTime}
                       onChange={handleSeek}
                       className="flex-1 h-3 bg-white/50 rounded-full appearance-none cursor-pointer accent-primary border-2 border-white"
                     />
                     <span className="text-xs font-bold text-gray-500 w-10">{formatTime(duration)}</span>
                   </div>
                 </div>
              </motion.div>
            ) : (
                <div className="mb- text-gray-400 italic font-comic text-center p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    This poem is for reading only!
                </div>
            )}

            <div className={`prose prose-2xl max-w-none text-gray-800 leading-[1.8] font-bold whitespace-pre-line p-10 rounded-[3rem] border-4 border-dashed relative ${theme.bg}/20 border-white`}>
              <div className="font-comic italic text-2xl md:text-3xl text-center">
                {poem.content}
              </div>
              
              {/* Decorative Stars */}
              <Star className="absolute -top-4 -left-4 text-yellow-400 animate-spin-slow" size={32} fill="currentColor" />
              <Star className="absolute -bottom-4 -right-4 text-yellow-500 animate-spin-slow" size={40} fill="currentColor" />
            </div>


          <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
            <div className="flex gap-4">
              <button 
                onClick={handleSave}
                className={`flex items-center gap-2 font-black font-comic transition-all p-2 rounded-xl ${isSaved ? 'text-primary scale-110' : 'text-gray-400 hover:text-primary'}`}
              >
                <Bookmark size={24} fill={isSaved ? "currentColor" : "none"} /> 
                {isSaved ? "Saved!" : "Save for later"}
              </button>
              <button 
                onClick={handleShare}
                className="flex items-center gap-2 text-gray-400 hover:text-primary font-black font-comic transition-all p-2 rounded-xl"
              >
                <Share2 size={24} /> Spread the Joy
              </button>
            </div>

            <p className="text-gray-400 text-sm">Best for: {poem.ageGroup}</p>
          </div>

        </div>
      </motion.div>
    </div>
  </div>
);
};

export default PoemDetail;
