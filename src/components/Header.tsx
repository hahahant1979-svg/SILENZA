/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Про студію', href: '#about' },
    { label: 'Напрямки', href: '#classes' },
    { label: 'Розклад', href: '#schedule' },
    { label: 'Команда', href: '#teachers' },
    { label: 'Ціни', href: '#prices' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-luxury-cream-light/90 backdrop-blur-md py-4 border-luxury-cream-dark/40 shadow-sm'
          : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          id="brand-logo"
          href="#" 
          className="font-serif text-xl md:text-2xl font-light tracking-[0.25em] text-luxury-graphite-accent focus:outline-none"
        >
          SILENZA
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-10">
          {menuItems.map((item) => (
            <a
              id={`nav-item-${item.href.substring(1)}`}
              key={item.label}
              href={item.href}
              className="text-xs tracking-[0.18em] uppercase font-light text-luxury-graphite-accent/80 hover:text-luxury-graphite-accent transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-luxury-sand-medium after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Button & Menu Trigger */}
        <div className="flex items-center space-x-4">
          <button
            id="header-book-btn"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.15em] border border-luxury-graphite-accent bg-luxury-graphite-accent text-luxury-cream-light hover:bg-transparent hover:text-luxury-graphite-accent transition-all duration-500 rounded-none focus:outline-none"
          >
            Записатися
            <ArrowUpRight className="ml-1.5 w-3.5 h-3.5" />
          </button>

          <button
            id="mobile-menu-trigger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-1 text-luxury-graphite-accent focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 top-[60px] md:top-[72px] bg-luxury-cream-light z-40 transition-transform duration-500 ease-in-out border-t border-luxury-cream-dark/30 lg:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col p-10 space-y-8 h-full justify-between">
          <nav className="flex flex-col space-y-6">
            {menuItems.map((item) => (
              <a
                id={`drawer-nav-item-${item.href.substring(1)}`}
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-serif tracking-[0.1em] text-luxury-graphite-accent/90 hover:text-luxury-graphite-accent border-b border-luxury-cream-dark/20 pb-3"
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          <div className="pb-16 flex flex-col space-y-6">
            <button
              id="drawer-book-btn"
              onClick={() => {
                setIsMenuOpen(false);
                onBookClick();
              }}
              className="w-full text-center py-4 bg-luxury-graphite-accent text-luxury-cream-light uppercase tracking-[0.15em] text-xs font-light duration-300 hover:bg-luxury-sand-dark"
            >
              Замовити пробне тренування
            </button>
            <div className="text-center text-[10px] uppercase tracking-widest text-luxury-inox-dark">
              Київ, вул. Антоновича, 12 • +380 44 233 44 55
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
