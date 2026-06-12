/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CLASS_DIRECTIONS, TRAINERS } from '../data';
import { BookingSubmission } from '../types';
import { CheckCircle2, User, Phone, Mail, FileText, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface BookingFormProps {
  key?: React.Key;
  initialClass?: string;
  initialTrainer?: string;
  initialDay?: string;
  initialTime?: string;
  onSuccessClose?: () => void;
}

export default function BookingForm({
  initialClass = '',
  initialTrainer = '',
  initialDay = '',
  initialTime = '',
  onSuccessClose
}: BookingFormProps) {
  const [step, setStep] = useState<number>(1);
  
  // Form State
  const [selectedClass, setSelectedClass] = useState<string>(initialClass);
  const [selectedTrainer, setSelectedTrainer] = useState<string>(initialTrainer);
  const [selectedDay, setSelectedDay] = useState<string>(initialDay);
  const [selectedTime, setSelectedTime] = useState<string>(initialTime);
  
  const [userName, setUserName] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('+380 ');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userNotes, setUserNotes] = useState<string>('');

  // Errors state
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  
  // Successful Reservation state
  const [submittedBooking, setSubmittedBooking] = useState<BookingSubmission | null>(null);

  // Sync state if initial variables change
  useEffect(() => {
    if (initialClass) setSelectedClass(initialClass);
    if (initialTrainer) setSelectedTrainer(initialTrainer);
    if (initialDay) setSelectedDay(initialDay);
    if (initialTime) setSelectedTime(initialTime);
  }, [initialClass, initialTrainer, initialDay, initialTime]);

  const daysOfWeek = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  const timesList = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '17:30', '18:30', '19:00', '20:00'];

  const validateStep = () => {
    const tempErrors: typeof errors = {};
    if (step === 3) {
      if (!userName.trim()) tempErrors.name = 'Вкажіть ваше ім’я';
      
      const cleanPhone = userPhone.replace(/\s+/g, '');
      if (cleanPhone.length < 10) {
        tempErrors.phone = 'Введіть дійсний номер телефону (+380)';
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (userEmail && !emailRegex.test(userEmail)) {
        tempErrors.email = 'Формат електронної пошти неправильний';
      }
      setErrors(tempErrors);
      return Object.keys(tempErrors).length === 0;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    // Create custom ticket structure
    const newBooking: BookingSubmission = {
      id: `SIL-${Math.floor(100000 + Math.random() * 900000)}`,
      name: userName,
      phone: userPhone,
      email: userEmail,
      className: selectedClass || 'Абонемент SILENZA Inox',
      trainerName: selectedTrainer || 'Черговий методист студії',
      day: selectedDay || 'Пн',
      time: selectedTime || '10:00',
      notes: userNotes,
      createdAt: new Date().toISOString()
    };

    // Save mock booking details inside state
    setSubmittedBooking(newBooking);
    setStep(4); // Success step
  };

  const handleCloseSuccess = () => {
    setStep(1);
    setSelectedClass('');
    setSelectedTrainer('');
    setSelectedDay('');
    setSelectedTime('');
    setUserName('');
    setUserPhone('+380 ');
    setUserEmail('');
    setUserNotes('');
    setSubmittedBooking(null);
    if (onSuccessClose) {
      onSuccessClose();
    }
  };

  return (
    <div 
      id="booking-wizard-wrapper"
      className="bg-luxury-cream-light border border-luxury-cream-dark/40 shadow-2xl p-6 md:p-10 max-w-2xl mx-auto relative overflow-hidden"
    >
      {/* Editorial silver inox line layout */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-luxury-sand-light via-luxury-inox-silver to-luxury-sand-dark" />

      {step < 4 && (
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif text-2xl font-light text-luxury-graphite-accent tracking-wide">
              Онлайн-бронювання візиту
            </h3>
            <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-inox-dark">
              Крок {step} з 3
            </span>
          </div>

          {/* Progress indicators */}
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-[2px] transition-all duration-500 ${
                  s <= step ? 'bg-luxury-graphite-accent' : 'bg-luxury-cream-dark/30'
                }`} 
              />
            ))}
          </div>
          <div className="grid grid-cols-3 text-[9px] uppercase tracking-widest text-[#888] font-semibold mt-2.5">
            <span className={step >= 1 ? 'text-luxury-graphite-accent' : 'text-[#888]/40'}>1. Програма</span>
            <span className={`text-center ${step >= 2 ? 'text-luxury-graphite-accent' : 'text-[#888]/40'}`}>2. Дата & Час</span>
            <span className={`text-right ${step >= 3 ? 'text-luxury-graphite-accent' : 'text-[#888]/40'}`}>3. Контакти</span>
          </div>
        </div>
      )}

      {/* STEP 1: CLASS & COACH SELECTION */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          {/* Class Select */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold block">
              Оберіть напрямок або тренування:
            </label>
            <select
              id="booking-select-class"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full bg-luxury-cream-medium/20 border border-luxury-cream-dark/50 py-3.5 px-4 text-xs tracking-wider uppercase text-luxury-graphite-accent rounded-none focus:outline-none focus:border-luxury-sand-dark"
            >
              <option value="">Оберіть напрямок пілатесу...</option>
              <option value="Пробне тренування">Вітальний візит (Реформер + Діагностика) / 800 ₴</option>
              {CLASS_DIRECTIONS.map(direction => (
                <option key={direction.id} value={direction.name}>{direction.name} ({direction.level})</option>
              ))}
              <option value="Персональний абонемент">Персональне кураторство / 1 800 ₴</option>
              <option value="Абонемент SILENZA Inox">Абонемент SILENZA Inox (8 занять) / 3 600 ₴</option>
            </select>
          </div>

          {/* Trainer Select */}
          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold block">
                Оберіть кваліфікованого майстра:
              </label>
              <span className="text-[9px] text-luxury-sand-dark italic font-light">Клікніть на ім’я для вибору</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                id="booking-trainer-any"
                onClick={() => setSelectedTrainer('Будь-який вільний тренер')}
                className={`p-3.5 border flex flex-col justify-center rounded-none text-left transition-all active:scale-[0.97] relative cursor-pointer ${
                  selectedTrainer === 'Будь-який вільний тренер' || !selectedTrainer
                    ? 'border-luxury-graphite-accent bg-luxury-cream-medium/40 shadow-sm'
                    : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-xs font-semibold uppercase text-luxury-graphite-accent">Будь-який</span>
                  {(selectedTrainer === 'Будь-який вільний тренер' || !selectedTrainer) && (
                    <Check className="w-3.5 h-3.5 text-luxury-sand-dark stroke-[2.5]" />
                  )}
                </div>
                <span className="text-[9px] text-[#999] mt-1 font-light">Авторозподіл кураторства</span>
              </button>

              {TRAINERS.map((trainer) => {
                const isSelected = selectedTrainer === trainer.name;
                return (
                  <button
                    type="button"
                    id={`booking-trainer-${trainer.id}`}
                    key={trainer.id}
                    onClick={() => setSelectedTrainer(trainer.name)}
                    className={`p-3 border flex flex-col rounded-none text-left transition-all active:scale-[0.97] relative cursor-pointer ${
                      isSelected
                        ? 'border-luxury-graphite-accent bg-luxury-cream-medium/40 shadow-sm'
                        : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-xs font-semibold text-luxury-graphite-accent">{trainer.name}</span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-luxury-sand-dark stroke-[2.5]" />
                      )}
                    </div>
                    <span className="text-[8px] text-luxury-sand-dark mt-1 font-light block line-clamp-1">
                      {trainer.role.split('•')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-[#999] italic font-light">
              💡 Порада: Клікніть на улюбленого методиста, щоб спроектувати весь фізичний реформаторний трек саме під його стиль біомеханіки.
            </p>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              id="booking-btn-step1-next"
              type="button"
              disabled={!selectedClass}
              onClick={handleNext}
              className={`px-8 py-3.5 text-xs font-medium uppercase tracking-widest inline-flex items-center space-x-2 transition-all active:scale-[0.98] ${
                selectedClass 
                  ? 'bg-luxury-graphite-accent text-luxury-cream-light hover:bg-luxury-sand-dark cursor-pointer' 
                  : 'bg-luxury-cream-medium/50 text-[#888]/40 border border-transparent cursor-not-allowed'
              }`}
            >
              <span>Далі до розкладу</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: CALENDAR DATE & TIME */}
      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          {/* Day Selector */}
          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold block">
                Оберіть бажаний день тижня:
              </label>
              <span className="text-[9px] text-[#999] italic">Натисніть на день</span>
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {daysOfWeek.map((day) => {
                const isSelected = selectedDay === day || (!selectedDay && day === 'Пн');
                return (
                  <button
                    type="button"
                    id={`booking-day-select-${day}`}
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`py-3.5 text-xs font-semibold uppercase border transition-all rounded-none active:scale-[0.95] cursor-pointer ${
                      isSelected
                        ? 'bg-luxury-graphite-accent border-luxury-graphite-accent text-luxury-cream-light font-bold'
                        : 'border-luxury-cream-dark/30 hover:border-luxury-sand-medium/60 text-luxury-graphite-accent bg-transparent'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selector */}
          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold block">
                Оберіть зручний час:
              </label>
              <span className="text-[9px] text-[#999] italic">Натисніть на слот</span>
            </div>
            
            <div className="grid grid-cols-5 gap-2">
              {timesList.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    type="button"
                    id={`booking-time-select-${time}`}
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 text-xs border transition-all rounded-none active:scale-[0.95] cursor-pointer ${
                      isSelected
                        ? 'bg-luxury-graphite-accent border-luxury-graphite-accent text-luxury-cream-light font-bold shadow-sm'
                        : 'border-luxury-cream-dark/30 hover:border-luxury-sand-medium/60 text-luxury-graphite-accent bg-transparent font-light'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-[#999] italic font-light">
              💡 Студія SILENZA підтримує вільне перенесення чи скасування запису за 12 годин до початку.
            </p>
          </div>

          {/* Summary of choices so far */}
          <div className="p-4 bg-luxury-cream-medium/30 border border-luxury-cream-dark/30 text-xs font-light text-luxury-graphite-accent space-y-1.5 shadow-inner">
            <p className="font-semibold text-[10px] uppercase tracking-wider text-luxury-sand-dark border-b border-luxury-cream-dark/20 pb-1 mb-2">
              Деталі вашого вибору:
            </p>
            <p><strong className="font-semibold text-[10px] uppercase tracking-wider text-[#888]">Вибрана програма:</strong> {selectedClass}</p>
            <p><strong className="font-semibold text-[10px] uppercase tracking-wider text-[#888]">Ваш тренер:</strong> {selectedTrainer || 'Будь-який вільний'}</p>
            <p><strong className="font-semibold text-[10px] uppercase tracking-wider text-[#888]">Зарезервований час:</strong> {(selectedDay || 'Пн')}, о {(selectedTime || '10:00')}</p>
          </div>

          <div className="pt-4 flex justify-between">
            <button
              id="booking-btn-step2-back"
              type="button"
              onClick={handleBack}
              className="px-6 py-3.5 text-xs text-luxury-graphite-accent/80 hover:text-luxury-graphite-accent uppercase tracking-widest inline-flex items-center space-x-1.5 focus:outline-none cursor-pointer active:scale-[0.97]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Назад</span>
            </button>
            <button
              id="booking-btn-step2-next"
              type="button"
              onClick={handleNext}
              className="px-8 py-3.5 text-xs font-medium uppercase tracking-widest bg-luxury-graphite-accent text-luxury-cream-light hover:bg-luxury-sand-dark inline-flex items-center space-x-2 transition-all focus:outline-none cursor-pointer active:scale-[0.97]"
            >
              <span>Далі до контактів</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: USER CONTACT DETAILS OR SIGN UP */}
      {step === 3 && (
        <form onSubmit={handleBookingSubmit} className="space-y-5 animate-fade-in">
          
          {/* User Name input */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold flex items-center space-x-1">
              <User className="w-3.5 h-3.5 text-luxury-sand-dark" />
              <span>Ваше ім’я та прізвище:</span>
            </label>
            <input
              id="booking-input-name"
              type="text"
              required
              placeholder="Анастасія Ковальчук"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className={`w-full bg-luxury-cream-medium/10 border py-3.5 px-4 text-xs tracking-wider text-luxury-graphite-accent rounded-none focus:outline-none focus:border-luxury-sand-dark ${
                errors.name ? 'border-rose-900 bg-rose-50/10' : 'border-luxury-cream-dark/50'
              }`}
            />
            {errors.name && <p className="text-[10px] text-rose-800">{errors.name}</p>}
          </div>

          {/* User Phone / Email Inputs on equal columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Phone input */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-luxury-sand-dark" />
                <span>Номер телефону:</span>
              </label>
              <input
                id="booking-input-phone"
                type="tel"
                required
                placeholder="+380 93 111 22 33"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className={`w-full bg-luxury-cream-medium/10 border py-3.5 px-4 text-xs tracking-wider text-luxury-graphite-accent rounded-none focus:outline-none focus:border-luxury-sand-dark ${
                  errors.phone ? 'border-rose-900 bg-rose-50/10' : 'border-luxury-cream-dark/50'
                }`}
              />
              {errors.phone && <p className="text-[10px] text-rose-800">{errors.phone}</p>}
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5 text-luxury-sand-dark" />
                <span>Електронна пошта:</span>
              </label>
              <input
                id="booking-input-email"
                type="email"
                placeholder="anastasia@luxury.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className={`w-full bg-luxury-cream-medium/10 border py-3.5 px-4 text-xs tracking-wider text-luxury-graphite-accent rounded-none focus:outline-none focus:border-luxury-sand-dark ${
                  errors.email ? 'border-rose-900 bg-rose-50/10' : 'border-luxury-cream-dark/50'
                }`}
              />
              {errors.email && <p className="text-[10px] text-rose-800">{errors.email}</p>}
            </div>

          </div>

          {/* Special Notes & Goals */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-[#888] font-bold flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5 text-luxury-sand-dark" />
              <span>Особливі побажання або особливості постави:</span>
            </label>
            <textarea
              id="booking-input-notes"
              rows={2}
              placeholder="Наприклад: болі у попереку, робота за комп'ютером, раніше не займалася на реформаторах..."
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
              className="w-full bg-luxury-cream-medium/10 border border-luxury-cream-dark/50 py-3.5 px-4 text-xs tracking-wider text-luxury-graphite-accent rounded-none focus:outline-none focus:border-luxury-sand-dark font-light"
            />
          </div>

          {/* Privacy statement coordinates */}
          <p className="text-[9px] text-[#999] leading-relaxed font-light">
            Натискаючи на кнопку, ви погоджуєтесь на обробку персональних даних згідно з політикою конфіденційності студії SILENZA.
          </p>

          <div className="pt-4 flex justify-between">
            <button
              id="booking-btn-step3-back"
              type="button"
              onClick={handleBack}
              className="px-6 py-3.5 text-xs text-luxury-graphite-accent/80 hover:text-luxury-graphite-accent uppercase tracking-widest inline-flex items-center space-x-1.5 focus:outline-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Назад</span>
            </button>
            <button
              id="booking-btn-submit"
              type="submit"
              className="px-8 py-3.5 text-xs font-semibold uppercase tracking-widest bg-luxury-graphite-accent text-luxury-cream-light hover:bg-[#111] transition-all focus:outline-none"
            >
              Підтвердити бронь
            </button>
          </div>

        </form>
      )}

      {/* STEP 4: CONFIRMATION & SUCCESS TICKET */}
      {step === 4 && submittedBooking && (
        <div className="text-center py-6 space-y-8 animate-scale-up">
          
          <div className="mx-auto w-16 h-16 bg-luxury-sand-light/25 flex items-center justify-center rounded-full border border-luxury-sand-medium/30">
            <Check className="w-8 h-8 text-luxury-sand-dark stroke-[1.5]" />
          </div>

          <div className="space-y-2">
            <h4 className="font-serif text-3xl font-light text-luxury-graphite-accent">
              Чекаємо вас у SILENZA
            </h4>
            <p className="text-xs text-luxury-graphite-accent/70 leading-relaxed font-light max-w-md mx-auto">
              Шановна {submittedBooking.name}, ваше бронювання усвідомленого руху успішно прийнято. 
              Менеджер студії зв’яжеться з вами протягом 15 хвилин для підтвердження візиту.
            </p>
          </div>

          {/* Elegant mock ticket details */}
          <div className="mx-auto max-w-md border border-luxury-cream-dark/50 bg-[#F6F1EA]/40 text-left overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-3 w-0 border-r border-dashed border-luxury-cream-dark/40" />
            
            <div className="p-6 pl-10 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-luxury-cream-dark/30">
                <span className="font-semibold text-xs tracking-widest font-serif text-luxury-graphite-accent">
                  КВИТОК-БРОНЬ
                </span>
                <span className="font-mono text-[10px] text-luxury-sand-dark font-semibold">
                  {submittedBooking.id}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs font-light text-luxury-graphite-accent">
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-[#999] block font-semibold">Напрямок / курс</span>
                  <span className="font-medium">{submittedBooking.className}</span>
                </div>
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-[#999] block font-semibold">Куратор-тренер</span>
                  <span className="font-medium">{submittedBooking.trainerName}</span>
                </div>
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-[#999] block font-semibold">День проведення</span>
                  <span className="font-medium">{submittedBooking.day} (Цього тижня)</span>
                </div>
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-[#999] block font-semibold">Бажаний час</span>
                  <span className="font-medium">{submittedBooking.time}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-luxury-cream-dark/30 flex justify-between items-center">
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-[#999] block font-semibold">Локація</span>
                  <span className="text-[10px] font-medium">Антоновича, 12 • Київ</span>
                </div>
                <div className="text-right">
                  <span className="text-[8px] uppercase tracking-widest text-[#999] block font-semibold">Статус</span>
                  <span className="text-[10px] font-medium text-amber-800 uppercase tracking-wide">В обробці</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              id="booking-success-close-btn"
              onClick={handleCloseSuccess}
              className="px-8 py-3.5 text-xs font-semibold uppercase tracking-widest bg-luxury-graphite-accent text-luxury-cream-light hover:bg-neutral-950 transition-colors focus:outline-none"
            >
              Повернутись на головну
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
