/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Target, ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  const detailImgSrc = '/src/assets/images/pilates_detail_1780390241792.png';

  const corePillars = [
    {
      icon: <Target className="w-5 h-5 text-luxury-sand-dark stroke-[1.25]" />,
      title: 'Нейрофізіологічний контроль',
      desc: 'Кожен рух у нас починається з концентрації та усвідомленого імпульсу. Ми вчимо мозок правильно залучати м’язові ланцюги для довгострокового результату.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-luxury-sand-dark stroke-[1.25]" />,
      title: 'Анатомічна точність',
      desc: 'Жодних шаблонних потокових комплексів. Наші тренери досконало володіють біомеханікою і адаптують кожну пружину на реформаторі під вашу індивідуальну статуру.',
    },
    {
      icon: <Heart className="w-5 h-5 text-luxury-sand-dark stroke-[1.25]" />,
      title: 'Естетика тихої розкоші',
      desc: 'Затишний камерний простір, де немає шуму, гучної клубної музики чи метушні. Лише легке шелестіння листя, м’яке світло та витончені лінії вашої трансформації.',
    },
  ];

  return (
    <section 
      id="about" 
      className="py-24 md:py-32 bg-luxury-cream-medium/20 border-b border-luxury-cream-dark/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Editorial Image & Branded Highlights */}
          <div className="lg:col-span-6 relative order-last lg:order-first">
            <div className="relative">
              {/* Premium geometric frame details */}
              <div className="absolute top-6 left-6 -right-6 -bottom-6 border border-luxury-sand-medium/40 -z-10" />
              
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  id="about-detail-image"
                  src={detailImgSrc}
                  alt="Деталі інтер'єру студії SILENZA"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Float Stat Badge */}
              <div className="absolute -bottom-8 right-6 bg-luxury-graphite-accent text-luxury-cream-light py-5 px-6 max-w-xs shadow-xl hidden md:block">
                <div className="font-serif text-3xl font-light text-luxury-sand-light">1:6</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream-medium mt-1 leading-relaxed">
                  Максимальне співвідношення Клієнт-Тренер для безпрецедентного контролю техніки.
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Philosophy Content */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium block">
                Наша філософія
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent leading-tight">
                Усвідомлений рух <br />
                <span className="italic">як мистецтво</span> відновлення постави.
              </h2>
            </div>

            <div className="space-y-6 text-luxury-graphite-accent/80 font-light text-sm md:text-base leading-relaxed">
              <p>
                У SILENZA ми відкинули ідею тренувань на виснаження. Ми вважаємо, що справжнє здоров’я тіла походить від 
                глибокого дихання, бездоганного контролю та точного вирівнювання осей опорного апарату на преміальних реформаторах.
              </p>
              <p>
                Кожен візит до нашої студії — це персональний ритуал піклування про себе. Ми створюємо безпечне середовище, 
                де ви можете відключити зовнішній шум та сфокусуватися на лініях, м’язах, та внутрішньому центрі сили (Powerhouse).
              </p>
            </div>

            {/* Core Pillars List */}
            <div className="space-y-6 pt-4 border-t border-luxury-cream-dark/40">
              {corePillars.map((pillar, i) => (
                <div key={i} className="flex space-x-4 items-start">
                  <div className="p-2 border border-luxury-sand-light/60 bg-luxury-cream-light">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium tracking-wide text-luxury-graphite-accent">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-luxury-graphite-accent/70 font-light mt-1 max-w-md leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
