/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Award, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="main-footer"
      className="bg-luxury-graphite-bg text-luxury-cream-light border-t border-luxury-sand-dark/20 pt-20 pb-12 relative overflow-hidden"
    >
      {/* Background subtle mesh effect */}
      <div className="absolute bottom-0 right-0 w-[30%] h-[30%] bg-luxury-sand-medium/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-luxury-cream-dark/10">
          
          {/* Column 1: Monogram and Philosophy */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-serif text-2xl tracking-[0.25em] font-light text-luxury-cream-light">
              SILENZA
            </h3>
            <p className="text-xs text-luxury-inox-silver/60 leading-relaxed font-light max-w-sm">
              Кожна вісь нашого простору, кожен гнучкий трос і дерев’яна деталь спроектовані задля створення 
              абсолютної гармонії між розумом, диханням та глибокими осями вашої постави. Елітна апаратна практика.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 border border-luxury-cream-dark/20 text-luxury-cream-medium hover:text-luxury-cream-light hover:border-luxury-sand-light transition-all text-xs uppercase tracking-wider">
                Instagram
              </a>
              <a href="#" className="p-2 border border-luxury-cream-dark/20 text-luxury-cream-medium hover:text-luxury-cream-light hover:border-luxury-sand-light transition-all text-xs uppercase tracking-wider">
                Telegram
              </a>
              <a href="#" className="p-2 border border-luxury-cream-dark/20 text-luxury-cream-medium hover:text-luxury-cream-light hover:border-luxury-sand-light transition-all text-xs uppercase tracking-wider">
                Pinterest
              </a>
            </div>
          </div>

          {/* Column 2: Studio Hours */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-luxury-sand-light font-bold">
              ГРАФІК РОБОТИ
            </h4>
            <div className="space-y-3.5 text-xs font-light text-luxury-inox-silver/80">
              <div className="flex justify-between border-b border-luxury-cream-dark/5 pb-2">
                <span>Понеділок — П’ятниця</span>
                <span className="font-medium text-luxury-cream-light">07:00 – 21:00</span>
              </div>
              <div className="flex justify-between border-b border-luxury-cream-dark/5 pb-2">
                <span>Субота</span>
                <span className="font-medium text-luxury-cream-light">08:00 – 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>Неділя</span>
                <span className="font-medium text-luxury-cream-light">09:00 – 16:00</span>
              </div>
            </div>
          </div>

          {/* Column 3: Contact Coordinates */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-luxury-sand-light font-bold">
              КОНТАКТНІ КООРДИНАТИ
            </h4>
            <ul className="space-y-4 text-xs font-light text-luxury-inox-silver/80">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-luxury-sand-medium mt-0.5" />
                <span>м. Київ, вул. Антоновича, 12<br />(біля м. Олімпійська)</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-luxury-sand-medium" />
                <a href="tel:+380442334455" className="hover:text-luxury-cream-light transition-colors">
                  +380 44 233 44 55
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-luxury-sand-medium" />
                <a href="mailto:welcome@silenza.com.ua" className="hover:text-luxury-cream-light transition-colors">
                  welcome@silenza.com.ua
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Quality & Vision Badge */}
          <div className="lg:col-span-2 flex flex-col justify-between items-start md:items-end">
            <button
              id="footer-back-to-top"
              onClick={handleScrollToTop}
              className="p-3 border border-luxury-cream-dark/20 text-luxury-cream-medium hover:text-luxury-cream-light hover:border-luxury-cream-light transition-all focus:outline-none"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
            <div className="text-left md:text-right mt-12 md:mt-0 font-mono text-[9px] text-[#555] uppercase tracking-widest leading-relaxed">
              MEMBER OF CLASSICAL<br />
              PILATES ALLIANCE
            </div>
          </div>

        </div>

        {/* Closing details */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-luxury-inox-silver/40 font-light space-y-4 md:space-y-0">
          <div>
            © {new Date().getFullYear()} SILENZA Pilates Studio. Усі права захищено.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-luxury-inox-silver/70 transition-colors">Конфіденційність</a>
            <a href="#" className="hover:text-luxury-inox-silver/70 transition-colors">Публічний договір офферти</a>
            <a href="#" className="hover:text-luxury-inox-silver/70 transition-colors">Регламент студії</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
