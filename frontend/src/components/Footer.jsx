import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-comic text-primary mb-4">Poetry Kids</h3>
            <p className="text-gray-500 max-w-sm">
              Making poetry fun and accessible for children everywhere. Discover, listen, and learn with our magical collection of rhymes.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="/poems" className="hover:text-primary transition-colors">All Poems</a></li>
              <li><a href="/categories" className="hover:text-primary transition-colors">Categories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-4">Support</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 Poetry Kids. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-gray-400 text-sm">
            Made with <Heart size={14} className="text-red-400 fill-red-400" /> for little dreamers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
