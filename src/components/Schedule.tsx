/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { SCHEDULE_ITEMS, TRAINERS } from '../data';
import { ScheduleItem, DifficultyLevel } from '../types';
import { Calendar, User, SlidersHorizontal, CheckCircle } from 'lucide-react';

interface ScheduleProps {
  onSelectSlot: (slot: { className: string; day: string; time: string; trainerName: string }) => void;
}

export default function Schedule({ onSelectSlot }: ScheduleProps) {
  const [selectedDay, setSelectedDay] = useState<'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Нд'>('Пн');
  const [selectedTrainerId, setSelectedTrainerId] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const daysList: ('Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Нд')[] = [
    'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'
  ];

  const levelsList = ['Всі рівні', 'Початковий', 'Середній', 'Просунутий'];

  // Map trainers by ID for fast avatar/role retrieval
  const trainersMap = useMemo(() => {
    return new Map(TRAINERS.map(t => [t.id, t]));
  }, []);

  // Filter schedule items based on selections
  const filteredSchedule = useMemo(() => {
    return SCHEDULE_ITEMS.filter((item) => {
      const matchesDay = item.day === selectedDay;
      const matchesTrainer = selectedTrainerId === 'all' || item.trainerId === selectedTrainerId;
      const matchesLevel = selectedLevel === 'all' || item.level === selectedLevel;
      return matchesDay && matchesTrainer && matchesLevel;
    }).sort((a, b) => a.time.localeCompare(b.time));
  }, [selectedDay, selectedTrainerId, selectedLevel]);

  return (
    <section 
      id="schedule" 
      className="py-24 md:py-32 bg-luxury-cream-medium/10 border-b border-luxury-cream-dark/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium">
            Інтерактивний розклад
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent">
            Знайдіть <span className="italic font-normal">свій ідеальний</span> час
          </h2>
          <div className="h-[1px] w-20 bg-luxury-sand-medium/60 mx-auto mt-4" />
        </div>

        {/* Filters Panel */}
        <div className="bg-luxury-cream-light border border-luxury-cream-dark/30 p-6 md:p-8 mb-10 shadow-sm space-y-8">
          
          {/* Day Selector - Thin Horizontal Bar */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-[#888] font-semibold block">
              1. Оберіть день тижня:
            </label>
            <div className="grid grid-cols-7 gap-1 md:gap-3">
              {daysList.map((day) => {
                const count = SCHEDULE_ITEMS.filter(item => item.day === day).length;
                const isSelected = selectedDay === day;
                return (
                  <button
                    id={`day-select-${day}`}
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`py-3 px-1 md:py-4 flex flex-col items-center justify-center border transition-all duration-300 rounded-none focus:outline-none ${
                      isSelected
                        ? 'bg-luxury-graphite-accent border-luxury-graphite-accent text-luxury-cream-light'
                        : 'border-luxury-cream-dark/30 bg-transparent text-luxury-graphite-accent hover:border-luxury-sand-medium/60'
                    }`}
                  >
                    <span className="text-xs md:text-sm font-semibold tracking-wider font-sans">{day}</span>
                    <span className={`text-[8px] mt-1 tracking-normal ${isSelected ? 'text-luxury-sand-light' : 'text-luxury-inox-dark'}`}>
                      {count} занять
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub Filters - Instructors and Levels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-luxury-cream-dark/20">
            
            {/* Instructor Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-semibold flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-luxury-sand-dark" />
                <span>2. Сертифікований інструктор:</span>
              </label>
              <select
                id="trainer-filter"
                value={selectedTrainerId}
                onChange={(e) => setSelectedTrainerId(e.target.value)}
                className="w-full bg-transparent border border-luxury-cream-dark/40 py-2.5 px-3 text-xs tracking-wider uppercase text-luxury-graphite-accent rounded-none focus:outline-none focus:border-luxury-sand-dark cursor-pointer"
              >
                <option value="all">Усі тренери студії</option>
                {TRAINERS.map(t => (
                  <option key={t.id} value={t.id}>{t.name} • {t.role.split('•')[0]}</option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-[#888] font-semibold flex items-center space-x-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-luxury-sand-dark" />
                <span>3. Рівень складності:</span>
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  id="level-filter-all"
                  onClick={() => setSelectedLevel('all')}
                  className={`px-3 py-2 text-xs tracking-wider uppercase border rounded-none transition-colors focus:outline-none ${
                    selectedLevel === 'all'
                      ? 'bg-luxury-sand-medium border-luxury-sand-medium text-luxury-cream-light'
                      : 'border-luxury-cream-dark/30 hover:border-luxury-sand-medium/60 text-luxury-graphite-accent'
                  }`}
                >
                  Усі
                </button>
                {levelsList.map((level) => (
                  <button
                    id={`level-filter-${level}`}
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-3 py-2 text-xs tracking-wider uppercase border rounded-none transition-colors focus:outline-none ${
                      selectedLevel === level
                        ? 'bg-luxury-sand-medium border-luxury-sand-medium text-luxury-cream-light'
                        : 'border-luxury-cream-dark/30 hover:border-luxury-sand-medium/60 text-luxury-graphite-accent'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Schedule Classes List Grid */}
        <div className="space-y-4">
          {filteredSchedule.length > 0 ? (
            filteredSchedule.map((slot) => {
              const trainer = trainersMap.get(slot.trainerId);
              const isFull = slot.spotsRemaining <= 0;

              return (
                <div
                  id={`schedule-slot-card-${slot.id}`}
                  key={slot.id}
                  className={`group bg-luxury-cream-light border transition-all duration-400 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 hover:shadow-md ${
                    isFull 
                      ? 'border-luxury-cream-dark/20 opacity-70 bg-luxury-cream-medium/5' 
                      : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/70'
                  }`}
                >
                  
                  {/* Left block: Huge Time Indicator */}
                  <div className="flex items-center space-x-6 md:w-1/5 shrink-0">
                    <div className="font-serif text-3xl md:text-4xl font-light text-luxury-graphite-accent group-hover:text-luxury-sand-dark transition-colors">
                      {slot.time}
                    </div>
                    <div className="h-8 w-[1px] bg-luxury-cream-dark/40 hidden md:block" />
                    <div className="md:hidden">
                      <span className="text-[10px] md:text-xs px-2 py-0.5 border border-luxury-cream-dark/40 uppercase tracking-widest font-light text-luxury-inox-dark">
                        {slot.level}
                      </span>
                    </div>
                  </div>

                  {/* Mid block: Class Details & Difficulty Badger */}
                  <div className="md:w-2/5 space-y-1.5">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-serif text-lg md:text-xl font-light text-luxury-graphite-accent">
                        {slot.className}
                      </h4>
                      <span className="hidden md:inline-block text-[9px] px-2 py-0.5 border border-luxury-cream-dark/40 uppercase tracking-widest font-light text-luxury-inox-dark">
                        {slot.level}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-luxury-graphite-accent/60 font-light">
                      <span>Реформатор: 55 хвилин</span>
                    </div>
                  </div>

                  {/* Right-Mid: Coach details with round avatar */}
                  <div className="flex items-center space-x-3.5 md:w-1/5">
                    {trainer && (
                      <img
                        id={`schedule-trainer-img-${slot.id}`}
                        src={trainer.avatar}
                        alt={slot.trainerName}
                        className="w-10 h-10 rounded-full object-cover grayscale transition-all group-hover:grayscale-0 border border-luxury-cream-dark/40"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-luxury-graphite-accent leading-none">
                        {slot.trainerName}
                      </div>
                      <span className="text-[10px] text-luxury-sand-dark font-light mt-1 block">
                        {trainer?.role.split('•')[0] || 'Сертифікований тренер'}
                      </span>
                    </div>
                  </div>

                  {/* Right-most: Spot Allocation Counter & Interactive Trigger Button */}
                  <div className="flex items-center justify-between md:justify-end gap-x-6 md:w-1/5 md:shrink-0 border-t md:border-none border-luxury-cream-dark/20 pt-4 md:pt-0">
                    <div>
                      <div className="text-right">
                        {isFull ? (
                          <span className="text-xs font-medium text-rose-800 uppercase tracking-wide">Місць немає</span>
                        ) : (
                          <div className="text-right">
                            <span className="text-xs font-semibold text-luxury-sand-dark block">
                              Залишилось {slot.spotsRemaining} з {slot.capacity}
                            </span>
                            <span className="text-[9px] text-[#999] uppercase tracking-wider font-mono">
                              місць у групі
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      id={`schedule-booking-btn-${slot.id}`}
                      disabled={isFull}
                      onClick={() => onSelectSlot({
                        className: slot.className,
                        day: slot.day,
                        time: slot.time,
                        trainerName: slot.trainerName
                      })}
                      className={`px-5 py-2.5 text-[10px] md:text-xs uppercase tracking-[0.15em] font-medium transition-all duration-400 ${
                        isFull
                          ? 'bg-luxury-cream-medium/40 text-luxury-inox-dark border border-transparent cursor-not-allowed'
                          : 'bg-transparent border border-luxury-graphite-accent text-luxury-graphite-accent hover:bg-luxury-graphite-accent hover:text-luxury-cream-light cursor-pointer'
                      }`}
                    >
                      {isFull ? 'Закрито' : 'Записатись'}
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="text-center py-16 border border-dashed border-luxury-cream-dark/40 bg-luxury-cream-medium/5 space-y-3">
              <p className="text-luxury-graphite-accent/50 font-light text-sm">
                Немає запланованих занять за обраними фільтрами для дня ({selectedDay}).
              </p>
              <button
                id="reset-filters-btn"
                onClick={() => {
                  setSelectedTrainerId('all');
                  setSelectedLevel('all');
                }}
                className="text-xs text-luxury-sand-dark underline hover:text-luxury-graphite-accent font-medium tracking-wider uppercase focus:outline-none"
              >
                Очистити всі фільтри
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
