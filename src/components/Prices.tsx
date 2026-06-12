/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PRICE_PLANS } from '../data';
import { PricePlan } from '../types';
import { Check, Info } from 'lucide-react';

interface PricesProps {
  onSelectPlan: (planId: string, planName: string) => void;
}

export default function Prices({ onSelectPlan }: PricesProps) {
  return (
    <section 
      id="prices" 
      className="py-24 md:py-32 bg-luxury-cream-medium/20 border-b border-luxury-cream-dark/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium">
            Ціни та клубні абонементи
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent">
            Ваша інвестиція в <span className="italic font-normal">довголіття & грацію</span>
          </h2>
          <div className="h-[1px] w-20 bg-luxury-sand-medium/60 mx-auto mt-4" />
        </div>

        {/* Pricing Layout Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {PRICE_PLANS.map((plan) => (
            <div
              id={`price-card-${plan.id}`}
              key={plan.id}
              className={`relative flex flex-col justify-between p-8 border transition-all duration-500 rounded-none h-full ${
                plan.popular
                  ? 'bg-luxury-cream-light border-luxury-sand-medium shadow-xl scale-[1.02] z-10'
                  : 'bg-luxury-cream-light/60 hover:bg-luxury-cream-light border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 shadow-sm'
              }`}
            >
              
              {/* Popularity ribbon / badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-luxury-graphite-accent text-luxury-cream-light px-4 py-1 text-[9px] uppercase tracking-[0.25em] font-medium border border-luxury-sand-light/30">
                  ПОПУЛЯРНИЙ ВИБІР
                </div>
              )}

              <div>
                {/* Meta details */}
                <div className="mb-6 space-y-2">
                  <h3 className="font-serif text-xl font-light text-luxury-graphite-accent">
                    {plan.title}
                  </h3>
                  <p className="text-[11px] text-luxury-graphite-accent/60 leading-relaxed font-light min-h-[48px]">
                    {plan.description}
                  </p>
                </div>

                {/* Pricing values */}
                <div className="border-b border-luxury-cream-dark/30 pb-6 mb-6">
                  <div className="flex items-baseline space-x-1">
                    <span className="font-serif text-4xl font-light text-luxury-graphite-accent">
                      {plan.price.toLocaleString('uk-UA')}
                    </span>
                    <span className="font-serif text-2xl font-light text-luxury-graphite-accent">₴</span>
                    <span className="text-xs text-luxury-inox-dark font-light ml-2 uppercase tracking-widest block">
                      / {plan.period}
                    </span>
                  </div>
                </div>

                {/* Features included */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5">
                      <div className="mt-1 p-0.5 border border-luxury-sand-medium/40 bg-luxury-cream-light rounded-full shrink-0">
                        <Check className="w-2.5 h-2.5 text-luxury-sand-dark" />
                      </div>
                      <span className="text-xs text-luxury-graphite-accent/80 font-light leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purchase action Trigger */}
              <button
                id={`buy-btn-${plan.id}`}
                onClick={() => onSelectPlan(plan.id, plan.title)}
                className={`w-full py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-400 focus:outline-none ${
                  plan.popular
                    ? 'bg-luxury-graphite-accent text-luxury-cream-light hover:bg-luxury-sand-dark'
                    : 'bg-transparent border border-luxury-graphite-accent text-luxury-graphite-accent hover:bg-luxury-graphite-accent hover:text-luxury-cream-light'
                }`}
              >
                Придбати абонемент
              </button>

            </div>
          ))}
        </div>

        {/* Fine-print details */}
        <div className="mt-12 p-5 bg-luxury-cream-light/40 border border-luxury-cream-dark/30 max-w-4xl mx-auto flex items-start space-x-3">
          <Info className="w-4 h-4 text-luxury-sand-dark shrink-0 mt-0.5" />
          <p className="text-[11px] text-luxury-graphite-accent/60 leading-relaxed font-light">
            Усі абонементи активуються автоматично під час вашого першого заняття. Пробне заняття доступне лише новим клієнтам. 
            Скасування або перенесення будь-яких бронювань здійснюється безкоштовно не пізніше, ніж за 12 годин до початку заняття, інакше воно вважається проведеним.
          </p>
        </div>

      </div>
    </section>
  );
}
