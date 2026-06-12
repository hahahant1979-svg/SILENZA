/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TRAINERS } from '../data';
import { Star, Award, GraduationCap } from 'lucide-react';

interface TrainersProps {
  onSelectTrainer?: (trainerName: string) => void;
}

export default function Trainers({ onSelectTrainer }: TrainersProps) {
  return (
    <section 
      id="teachers" 
      className="py-24 md:py-32 bg-luxury-cream-light border-b border-luxury-cream-dark/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium block">
            Викладачі та куратори
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent leading-tight">
            Майстри біомеханіки <br />
            <span className="italic">та усвідомленої</span> симетрії
          </h2>
          <p className="text-sm text-luxury-graphite-accent/60 font-light max-w-xl leading-relaxed mt-4">
            Професіонали з міжнародною сертифікацією, медичною освітою або спортивними досягненнями. 
            Вони бачать ваше тіло як цілісну систему та створюють безпечну траєкторію розкриття потенціалу.
          </p>
        </div>

        {/* Instructors Team Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {TRAINERS.map((trainer) => (
            <div 
              id={`trainer-card-${trainer.id}`}
              key={trainer.id} 
              className="flex flex-col space-y-6 group"
            >
              
              {/* Photo Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-luxury-cream-medium/40 shadow-sm border border-luxury-cream-dark/20">
                {/* Thin silver margin border */}
                <div className="absolute inset-4 border border-luxury-inox-silver/30 group-hover:border-luxury-sand-medium/70 transition-all duration-500 z-10 pointer-events-none" />
                
                {/* Grayscale to full color transition */}
                <img
                  id={`trainer-avatar-img-${trainer.id}`}
                  src={trainer.avatar}
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-750 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Branded watermark label in margin */}
                <div className="absolute top-8 left-8 bg-luxury-graphite-accent/90 backdrop-blur-sm shadow py-1.5 px-3 z-10 border border-luxury-sand-light/20">
                  <span className="text-[8px] uppercase tracking-[0.2em] text-luxury-cream-light block">
                    {trainer.experience}
                  </span>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-light text-luxury-graphite-accent group-hover:text-luxury-sand-dark transition-colors duration-300">
                    {trainer.name}
                  </h3>
                  <div className="text-xs uppercase tracking-widest text-luxury-sand-dark font-medium">
                    {trainer.role}
                  </div>
                </div>

                <p className="text-xs text-luxury-graphite-accent/70 font-light leading-relaxed">
                  {trainer.bio}
                </p>

                {/* Specialties list */}
                <div className="pt-4 border-t border-luxury-cream-dark/30 space-y-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-luxury-inox-dark font-semibold mb-2">Сфери глибокого фокусу:</div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {trainer.specialties.map((spec, idx) => (
                        <span 
                          key={idx}
                          className="text-[10px] px-2.5 py-1 bg-luxury-cream-medium/30 text-luxury-graphite-accent font-light border border-luxury-cream-dark/30 hover:border-luxury-sand-medium/50 transition-colors"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {onSelectTrainer && (
                    <button
                      id={`trainer-book-btn-${trainer.id}`}
                      onClick={() => onSelectTrainer(trainer.name)}
                      className="w-full py-3.5 mt-2 text-center border border-luxury-graphite-accent bg-transparent text-luxury-graphite-accent hover:bg-luxury-graphite-accent hover:text-luxury-cream-light active:scale-[0.98] transition-all duration-300 text-[10px] uppercase tracking-[0.18em] font-medium focus:outline-none"
                    >
                      Записатись до {trainer.name.split(' ')[0]}
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
