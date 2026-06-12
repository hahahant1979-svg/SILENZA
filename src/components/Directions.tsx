/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CLASS_DIRECTIONS } from '../data';
import { PilatesClassDirection, DifficultyLevel } from '../types';
import { Clock, Check, ChevronRight } from 'lucide-react';

interface DirectionsProps {
  onSelectDirection: (classId: string, className: string) => void;
}

export default function Directions({ onSelectDirection }: DirectionsProps) {
  
  const getDifficultyColor = (level: DifficultyLevel) => {
    switch (level) {
      case 'Початковий':
        return 'text-emerald-700 bg-emerald-50 border-emerald-100';
      case 'Середній':
        return 'text-amber-800 bg-amber-50/50 border-amber-100';
      case 'Просунутий':
        return 'text-rose-900 bg-rose-50 border-rose-100';
      default:
        return 'text-luxury-graphite-accent bg-luxury-cream-medium/50 border-luxury-cream-dark/30';
    }
  };

  return (
    <section 
      id="classes" 
      className="py-24 md:py-32 bg-luxury-cream-light border-b border-luxury-cream-dark/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 space-y-4 md:space-y-0">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium block">
              Наші класи та напрямки
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent leading-tight">
              Мистецтво тонусу <br />
              <span className="italic">на реформаторах</span>
            </h2>
          </div>
          <p className="text-sm text-luxury-graphite-accent/60 font-light max-w-md leading-relaxed md:pb-2">
            Камерні тренування до 6 осіб за індивідуальною амплітудою. Оберіть свій ритм — від м’якої регенерації хребта до експресивного силового пілатесу.
          </p>
        </div>

        {/* Classes Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {CLASS_DIRECTIONS.map((direction) => (
            <div
              id={`class-card-${direction.id}`}
              key={direction.id}
              className="group flex flex-col justify-between p-8 md:p-10 bg-luxury-cream-medium/10 hover:bg-luxury-cream-medium/40 border border-luxury-cream-dark/30 hover:border-luxury-sand-medium/60 transition-all duration-500 relative overflow-hidden"
            >
              {/* Silver inox background accents */}
              <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-luxury-inox-silver/30 to-transparent transition-all duration-700 group-hover:w-full" />
              <div className="absolute bottom-0 left-0 w-24 h-[1px] bg-gradient-to-r from-luxury-inox-silver/30 to-transparent transition-all duration-700 group-hover:w-full" />

              <div>
                {/* Meta header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-luxury-sand-dark font-medium">
                    {direction.tag}
                  </span>
                  
                  <div className="flex items-center space-x-3">
                    <span className="inline-flex items-center space-x-1 text-xs text-luxury-graphite-accent/60 font-light">
                      <Clock className="w-3.5 h-3.5 text-luxury-inox-dark" />
                      <span>{direction.duration}</span>
                    </span>
                    <span className={`text-[10px] md:text-xs px-2.5 py-0.5 border uppercase tracking-wider font-light ${getDifficultyColor(direction.level)}`}>
                      {direction.level}
                    </span>
                  </div>
                </div>

                {/* Class Title */}
                <h3 className="font-serif text-2xl md:text-3xl font-light text-luxury-graphite-accent mb-4 transition-colors group-hover:text-luxury-sand-dark">
                  {direction.name}
                </h3>

                {/* Class Description */}
                <p className="text-xs md:text-sm text-luxury-graphite-accent/70 leading-relaxed font-light mb-8 max-w-xl">
                  {direction.description}
                </p>

                {/* Benefits checklist */}
                <div className="space-y-3 mb-8">
                  <p className="text-[10px] uppercase tracking-widest text-[#888] font-semibold">Очікуваний результат:</p>
                  {direction.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <div className="mt-1 p-0.5 bg-luxury-cream-light border border-luxury-sand-medium/30 rounded-full">
                        <Check className="w-2.5 h-2.5 text-luxury-sand-dark" />
                      </div>
                      <span className="text-xs text-luxury-graphite-accent/80 font-light">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking CTA button inside the card */}
              <div className="pt-6 border-t border-luxury-cream-dark/30 mt-auto flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest font-mono text-luxury-inox-dark">
                  MAX 6 КЛІЄНТІВ IN THE GRID
                </span>
                
                <button
                  id={`booking-btn-${direction.id}`}
                  onClick={() => onSelectDirection(direction.id, direction.name)}
                  className="inline-flex items-center space-x-1 text-xs uppercase tracking-[0.15em] font-medium text-luxury-graphite-accent hover:text-luxury-sand-dark transition-colors focus:outline-none"
                >
                  <span>Записатися</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
