/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Check, Calendar, User, CreditCard, X, Heart, AlertCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Directions from './components/Directions';
import EditorialGallery from './components/EditorialGallery';
import Schedule from './components/Schedule';
import Trainers from './components/Trainers';
import Prices from './components/Prices';
import BookingForm from './components/BookingForm';
import SomaticDiagnostics from './components/SomaticDiagnostics';
import Footer from './components/Footer';

export default function App() {
  // Sync states for online booking wizard initialization
  const [bookingClass, setBookingClass] = useState<string>('');
  const [bookingTrainer, setBookingTrainer] = useState<string>('');
  const [bookingDay, setBookingDay] = useState<string>('');
  const [bookingTime, setBookingTime] = useState<string>('');
  const [formKey, setFormKey] = useState<number>(0);

  // Elegant Toast feedback state
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    description?: string;
    type?: 'class' | 'trainer' | 'slot' | 'plan' | 'success';
  }>({
    visible: false,
    message: '',
    description: '',
    type: 'class'
  });

  // Helper smooth scroller
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const triggerToast = (
    message: string, 
    description: string, 
    type: 'class' | 'trainer' | 'slot' | 'plan' | 'success'
  ) => {
    setToast({
      visible: true,
      message,
      description,
      type
    });
    
    // Auto-dismiss in 5 seconds
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 5000);
  };

  // Callback when booking is requested directly from header or hero
  const handleGeneralBookClick = () => {
    setBookingClass('Пробне тренування');
    setBookingTrainer('Будь-який вільний тренер');
    setBookingDay('Пн');
    setBookingTime('09:00');
    setFormKey((prev) => prev + 1);
    
    triggerToast(
      '✨ Запит на реєстрацію активовано',
      'Пробне тренування обрано на електронній рецепції нижче. Будь ласка, вкажіть ваші контакти.',
      'success'
    );

    // Smooth scroll
    setTimeout(() => scrollToSection('booking-section'), 120);
  };

  // Callback when a user selects a detailed training direction card
  const handleSelectDirection = (classId: string, className: string) => {
    setBookingClass(className);
    setBookingTrainer('Будь-який вільний тренер');
    setBookingDay('Пн');
    setBookingTime('10:00');
    setFormKey((prev) => prev + 1);

    triggerToast(
      `🧘 Напрямок «${className}» обрано`,
      'Вашу програму автоматично перенесено в форму реєстрації нижче. Можете обрати час!',
      'class'
    );

    setTimeout(() => scrollToSection('booking-section'), 120);
  };

  // Callback when a user chooses a precise interactive schedule grid slot
  const handleSelectSlot = (slot: { className: string; day: string; time: string; trainerName: string }) => {
    setBookingClass(slot.className);
    setBookingTrainer(slot.trainerName);
    const mappedDayDict: Record<string, string> = {
      'Пн': 'Пн', 'Вт': 'Вт', 'Ср': 'Ср', 'Чт': 'Чт', 'Пт': 'Пт', 'Сб': 'Сб', 'Нд': 'Нд'
    };
    setBookingDay(mappedDayDict[slot.day] || 'Пн');
    setBookingTime(slot.time);
    setFormKey((prev) => prev + 1);

    triggerToast(
      `📅 Сесію на ${slot.time} (${slot.day}) зарезервовано`,
      `Програма: ${slot.className} • Тренер: ${slot.trainerName}. Будь ласка, заповніть контакти у формі.`,
      'slot'
    );

    setTimeout(() => scrollToSection('booking-section'), 120);
  };

  // Callback when a user clicks "Придбати абонемент" on price blocks
  const handleSelectPlan = (planId: string, planName: string) => {
    setBookingClass(planName);
    setBookingTrainer('Будь-який вільний тренер');
    setBookingDay('Пн');
    setBookingTime('12:00');
    setFormKey((prev) => prev + 1);

    triggerToast(
      `💳 Пакет «${planName}» підключено`,
      'Розрахунок абонементу відправлено на рецепцію внизу. Заповніть форму для фіксації.',
      'plan'
    );

    setTimeout(() => scrollToSection('booking-section'), 120);
  };

  // Callback when selecting a trainer directly from a card
  const handleSelectTrainer = (trainerName: string) => {
    setBookingTrainer(trainerName);
    if (!bookingClass) {
      setBookingClass('Пробне тренування');
    }
    setBookingDay('Пн');
    setBookingTime('11:00');
    setFormKey((prev) => prev + 1);

    triggerToast(
      `✨ Особистий куратор: ${trainerName}`,
      `Вашим наставником обрано майстра: ${trainerName}. Фізичну програму спроектовано під вас!`,
      'trainer'
    );

    setTimeout(() => scrollToSection('booking-section'), 120);
  };

  // Callback when a somatic diagnostics program is recommended and applied
  const handleSelectSomaticProgram = (programName: string, trainerName: string, day: string, time: string) => {
    setBookingClass(programName);
    setBookingTrainer(trainerName);
    setBookingDay(day);
    setBookingTime(time);
    setFormKey((prev) => prev + 1);

    triggerToast(
      '🎯 Біомеханічний пресет активовано!',
      `Програма: ${programName} • Наставник: ${trainerName} • Сесія: ${day}, о ${time}. Конфігурація успішно завантажена в електронну рецепцію.`,
      'success'
    );

    setTimeout(() => scrollToSection('booking-section'), 120);
  };

  // Reset booking form on submission or cancellation success
  const handleSuccessClose = () => {
    setBookingClass('');
    setBookingTrainer('');
    setBookingDay('');
    setBookingTime('');
    setFormKey((prev) => prev + 1);

    triggerToast(
      '🎉 Вітаємо у клубі SILENZA!',
      'Ваше бронювання успішно завершено. Бажаємо чудового тренування.',
      'success'
    );

    scrollToSection('hero-section');
  };

  return (
    <div id="silenza-app-root" className="min-h-screen flex flex-col font-sans select-none antialiased text-luxury-graphite-accent bg-luxury-cream-light relative overflow-x-hidden">
      
      {/* Editorial Premium Header */}
      <Header onBookClick={handleGeneralBookClick} />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Banner Hero */}
        <Hero 
          onBookClick={handleGeneralBookClick}
          onExploreClick={() => scrollToSection('schedule')}
        />

        {/* Section: Philosophy of Quiet Luxury */}
        <About />

        {/* Section: Interactive directions Cards */}
        <Directions onSelectDirection={handleSelectDirection} />

        {/* Visual Editorial Break / Target control elements */}
        <EditorialGallery />

        {/* Section: Live Somatic Diagnostics & Calibrator */}
        <SomaticDiagnostics onSelectProgram={handleSelectSomaticProgram} />

        {/* Section: Live Calendar Schedule Grid */}
        <Schedule onSelectSlot={handleSelectSlot} />

        {/* Section: Certificated trainers */}
        <Trainers onSelectTrainer={handleSelectTrainer} />

        {/* Section: Prices & memberships */}
        <Prices onSelectPlan={handleSelectPlan} />

        {/* SECTION: STEP-BY-STEP BOOKING ANCHOR */}
        <section 
          id="booking-section" 
          className="py-24 bg-luxury-cream-medium/40 border-b border-luxury-cream-dark/30 scroll-mt-24 transition-all duration-1000"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium">
                Електронний рецепшн
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent">
                Забронювати <span className="italic font-normal">час сили</span> та балансу
              </h2>
              <div className="h-[1px] w-20 bg-luxury-sand-medium/60 mx-auto mt-4" />
            </div>

            {/* Active wizard component with custom target parameters */}
            <BookingForm
              key={`booking-wizard-step-${formKey}`}
              initialClass={bookingClass}
              initialTrainer={bookingTrainer}
              initialDay={bookingDay}
              initialTime={bookingTime}
              onSuccessClose={handleSuccessClose}
            />
          </div>
        </section>

      </main>

      {/* Structured Footer */}
      <Footer />

      {/* DYNAMIC MINIMALIST TOAST NOTIFICATION CONTAINER */}
      <div 
        id="luxury-toast-notification"
        className={`fixed bottom-8 right-6 md:right-8 z-50 max-w-sm bg-luxury-graphite-accent text-luxury-cream-light border border-luxury-sand-light/10 shadow-2xl transition-all duration-500 transform ${
          toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-5 flex items-start space-x-4 relative">
          
          <button 
            id="toast-close-btn"
            onClick={() => setToast(prev => ({ ...prev, visible: false }))}
            className="absolute top-3 right-3 text-luxury-cream-light/40 hover:text-luxury-cream-light/90 transition-colors focus:outline-none"
            aria-label="Close message"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          {/* Leftside beautiful icon matching type */}
          <div className="mt-0.5 shrink-0">
            {toast.type === 'class' && (
              <div className="p-2 border border-luxury-sand-medium/20 bg-luxury-cream-light/10">
                <Heart className="w-4 h-4 text-luxury-sand-light" />
              </div>
            )}
            {toast.type === 'trainer' && (
              <div className="p-2 border border-luxury-sand-medium/20 bg-luxury-cream-light/10">
                <User className="w-4 h-4 text-luxury-sand-light" />
              </div>
            )}
            {toast.type === 'slot' && (
              <div className="p-2 border border-luxury-sand-medium/20 bg-luxury-cream-light/10">
                <Calendar className="w-4 h-4 text-luxury-sand-light" />
              </div>
            )}
            {toast.type === 'plan' && (
              <div className="p-2 border border-luxury-sand-medium/20 bg-luxury-cream-light/10">
                <CreditCard className="w-4 h-4 text-luxury-sand-light" />
              </div>
            )}
            {toast.type === 'success' && (
              <div className="p-2 border border-emerald-500/20 bg-emerald-500/10">
                <Check className="w-4 h-4 text-emerald-400" />
              </div>
            )}
          </div>

          {/* Toast Message & Action Explanation */}
          <div className="space-y-1 pr-6">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-cream-light">
              {toast.message}
            </h4>
            <p className="text-[11px] text-luxury-cream-light/70 leading-relaxed font-light">
              {toast.description}
            </p>
            <div className="pt-2 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] uppercase tracking-wider text-luxury-sand-light font-medium">
                Форму знизу заповнено
              </span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
