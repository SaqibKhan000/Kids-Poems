import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Music, BookOpen, Heart, User, LayoutDashboard, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: <BookOpen size={18} /> },
    { name: 'Poems', path: '/poems', icon: <Music size={18} /> },
  ];

  return (
    <nav className="fixed w-full z-50 glass top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-xl text-white group-hover:rotate-12 transition-transform duration-300">
              <BookOpen size={24} />
            </div>
            <span className="text-2xl font-bold font-comic text-primary tracking-tight">
              Kids<span className="text-secondary">Rhymes</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="flex items-center gap-1.5 text-gray-600 hover:text-primary font-medium transition-colors duration-200"
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/library" className="flex items-center gap-2 text-primary hover:scale-105 transition-transform font-bold mr-2">
                  <Heart size={18} className="fill-primary" />
                  My Library
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="flex items-center gap-2 text-secondary hover:underline font-bold">
                    <LayoutDashboard size={18} />
                    Admin
                  </Link>
                )}
                <span className="text-gray-500 font-medium">Hi, {user.name.split(' ')[0]}</span>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary flex items-center gap-2">
                <User size={18} />
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-primary/10 hover:text-primary rounded-xl transition-all font-medium"
                >
                  <span className="text-primary">{link.icon}</span>
                  {link.name}
                </Link>
              ))}
              
              <div className="pt-2 border-t border-gray-100">
                {user ? (
                  <div className="space-y-4 pt-4">
                    <p className="px-4 text-sm text-gray-500 font-bold">Hi, {user.name}! ✨</p>
                    <Link
                      to="/library"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-primary font-black hover:bg-primary/10 rounded-xl"
                    >
                      <Heart size={20} className="fill-primary" />
                      My Library
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-secondary font-bold hover:bg-secondary/10 rounded-xl"
                      >
                        <LayoutDashboard size={18} />
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-500 font-medium hover:bg-red-50 rounded-xl transition-all font-medium"
                    >
                      <LogOut size={20} />
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full btn-primary flex justify-center items-center gap-2"
                  >
                    <User size={18} />
                    Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

