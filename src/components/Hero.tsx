/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick }: HeroProps) {
  // Use the exact generated file path
  const heroImgSrc = '/src/assets/images/pilates_hero_1780390210809.png';

  return (
    <section 
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 bg-luxury-cream-light overflow-hidden"
    >
      {/* Background Subtle Elements */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-luxury-cream-medium/30 -z-10" />
      <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-luxury-sand-light/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Editorial Typography & Philosophy */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8 z-10">
          <div className="inline-flex items-center space-x-2.5">
            <span className="h-[1px] w-6 bg-luxury-sand-dark" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium">
              Естетика тихого руху
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light text-luxury-graphite-accent leading-[1.08] tracking-tight">
            Тіло в <br />
            <span className="italic font-normal text-luxury-sand-dark">абсолютному</span> <br />
            балансі.
          </h1>

          <p className="text-sm md:text-base text-luxury-graphite-accent/70 leading-relaxed font-light max-w-md">
            Елітна київська студія апаратного пілатесу. Ми поєднали бездоганну біомеханіку реформаторів, 
            редакторський мінімалізм інтер’єру та глибокий усвідомлений підхід для відновлення вашої природної грації та сили.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              id="hero-primary-btn"
              onClick={onBookClick}
              className="px-8 py-4 text-xs font-medium uppercase tracking-[0.15em] bg-luxury-graphite-accent text-luxury-cream-light hover:bg-luxury-sand-dark transition-all duration-400 focus:outline-none"
            >
              Персональний вступний візит
            </button>
            <button
              id="hero-secondary-btn"
              onClick={onExploreClick}
              className="px-6 py-4 text-xs font-medium uppercase tracking-[0.15em] border border-luxury-graphite-accent/20 text-luxury-graphite-accent hover:border-luxury-graphite-accent transition-all duration-400 focus:outline-none inline-flex items-center justify-center space-x-2"
            >
              <span>Подивитись розклад</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Aesthetic silent coordinates and luxury status code lines */}
          <div className="pt-8 border-t border-luxury-cream-dark/40 grid grid-cols-3 gap-4">
            <div>
              <div className="font-mono text-[10px] text-luxury-inox-dark uppercase tracking-wider">АТМОСФЕРА</div>
              <div className="text-xs text-luxury-graphite-accent/80 font-light mt-1">Quiet Luxury</div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-luxury-inox-dark uppercase tracking-wider">ГРУПИ</div>
              <div className="text-xs text-luxury-graphite-accent/80 font-light mt-1">До 6 реформаторів</div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-luxury-inox-dark uppercase tracking-wider">ЛОКАЦІЯ</div>
              <div className="text-xs text-luxury-graphite-accent/80 font-light mt-1">Антоновича, 12</div>
            </div>
          </div>
        </div>

        {/* Right Side: Hero Image Framed in Matte Silver (Silver Inox) */}
        <div className="lg:col-span-7 relative flex justify-center">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16:11] lg:aspect-auto lg:h-[620px] max-w-2xl lg:max-w-none group">
            {/* Elegant Outer Matte-Silver Frame */}
            <div className="absolute -inset-3 border border-luxury-inox-silver/70 pointer-events-none transition-all duration-700 group-hover:-inset-2" />
            
            {/* Soft Shadow Base */}
            <div className="absolute inset-0 bg-neutral-900/5 mix-blend-multiply" />
            
            {/* Main Image */}
            <img
              id="hero-featured-image"
              src={heroImgSrc}
              alt="Студія пілатесу Silenza"
              className="w-full h-full object-cover shadow-2xl transition-all duration-700 hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />

            {/* Silent badge */}
            <div className="absolute bottom-6 left-6 bg-luxury-cream-light/95 backdrop-blur-sm py-3 px-5 border border-luxury-cream-dark/30 shadow-md">
              <span className="font-serif text-sm italic py-1 block text-luxury-graphite-accent">
                «Зміна постави змінює відношення до світу»
              </span>
              <span className="block text-[8px] uppercase tracking-[0.2em] text-luxury-sand-dark mt-1">
                — Джозеф Пілатес
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
