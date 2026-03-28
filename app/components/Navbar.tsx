"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { motion, AnimatePresence } from 'motion/react';
import Cart from './Cart';

const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 -ml-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl sm:text-2xl font-bold tracking-tighter uppercase">Lumina</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-sm font-medium hover:text-gray-500 transition-colors">Home</Link>
              <Link href="/category/new" className="text-sm font-medium hover:text-gray-500 transition-colors">New Arrivals</Link>
              <Link href="/category/featured" className="text-sm font-medium hover:text-gray-500 transition-colors">Featured</Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="p-2 text-gray-600 hover:text-black transition-colors">
                <Search size={20} />
              </button>
              <button className="hidden sm:block p-2 text-gray-600 hover:text-black transition-colors">
                <User size={20} />
              </button>
              <button 
                onClick={() => setIsCartOpen(prev => !prev)}
                className="relative p-2 text-gray-600 hover:text-black transition-colors"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-1 bg-black text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 py-6 px-4 space-y-4 shadow-xl"
            >
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Shop All</Link>
              <Link href="/category/new" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">New Arrivals</Link>
              <Link href="/category/featured" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Featured</Link>
              <div className="pt-4 border-t border-gray-100">
                <Link href="/account" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">My Account</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
