/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, Focus } from 'lucide-react';

export default function EditorialGallery() {
  const actionImgSrc = '/src/assets/images/pilates_action_1780390226902.png';

  return (
    <section 
      id="editorial-gallery" 
      className="py-24 md:py-32 bg-luxury-cream-light border-b border-luxury-cream-dark/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-5 space-y-8 pr-0 lg:pr-8">
            <div className="inline-flex items-center space-x-2.5">
              <span className="h-[1px] w-6 bg-luxury-sand-dark" />
              <span className="text-[10px] md:text-sm uppercase tracking-[0.25em] text-luxury-sand-dark font-medium">
                Анатомія кожної деталі
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent leading-tight">
              Точність рухів, <br />
              <span className="italic">що дарує</span> абсолютну свободу
            </h2>

            <p className="text-xs md:text-sm text-luxury-graphite-accent/70 leading-relaxed font-light">
              Наші тренування нагадують бездоганну механіку швейцарського хронометра. Кожен натяг пружини, кожна лінія рук, кут нахилу тазу та плавність експресії контролюються тренером до міліметра. Ми тримаємо фокус на м’язовому сполученні, що створює граціозну лінію тіла.
            </p>

            {/* Inox values block */}
            <div className="space-y-4 pt-6 border-t border-luxury-cream-dark/30">
              <div className="flex items-start space-x-3">
                <span className="font-mono text-xs text-luxury-sand-dark pt-0.5">01 //</span>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-luxury-graphite-accent">МАТЕРІАЛИ REFORMER</h4>
                  <p className="text-xs text-luxury-graphite-accent/60 font-light mt-1 max-w-sm">
                    Ми імпортували оригінальні американські реформери з покриттям з твердого ясеня та фурнітурою з матового срібла (silver inox).
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="font-mono text-xs text-luxury-sand-dark pt-0.5">02 //</span>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-luxury-graphite-accent">НЕЙРОПЛАСТИЧНІСТЬ</h4>
                  <p className="text-xs text-luxury-graphite-accent/60 font-light mt-1 max-w-sm">
                    Сповільнений темп виконання перебудовує моторну кору головного мозку, стираючи з пам’яті шкідливі патерни постави та сутулості.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Large Photo Frame */}
          <div className="lg:col-span-7 relative">
            <div className="relative">
              {/* Outer decorative line detailing */}
              <div className="absolute top-8 -left-8 -right-4 bottom-4 border border-luxury-sand-medium/30 -z-10 hidden sm:block" />
              
              <div className="aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden shadow-2xl relative group">
                <div className="absolute inset-0 bg-[#2c2b29]/5 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-0" />
                <img
                  id="action-macro-image"
                  src={actionImgSrc}
                  alt="Макро кадри пілатесу на реформері"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-luxury-cream-light/30 z-10 pointer-events-none" />
              
              <div className="absolute bottom-6 right-6 bg-luxury-graphite-accent text-luxury-cream-medium/90 px-4 py-2.5 text-[9px] uppercase tracking-[0.25em] font-medium border border-luxury-sand-dark/30 shadow-md">
                SILENZA MACRO • FLOW SECTION
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
