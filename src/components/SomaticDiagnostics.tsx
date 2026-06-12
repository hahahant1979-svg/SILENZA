/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Sliders, Check, Zap, Settings, RefreshCw, LayoutList, Heart, User, Clock } from 'lucide-react';

interface SomaticDiagnosticsProps {
  onSelectProgram: (programName: string, trainerName: string, day: string, time: string) => void;
}

interface DiagnosticChoice {
  focus: 'spine' | 'core' | 'flow' | 'athletic';
  level: 'beginner' | 'intermediate' | 'advanced';
  time: 'morning' | 'lunch' | 'evening';
}

export default function SomaticDiagnostics({ onSelectProgram }: SomaticDiagnosticsProps) {
  // Choices state
  const [choices, setChoices] = useState<DiagnosticChoice>({
    focus: 'spine',
    level: 'beginner',
    time: 'morning'
  });

  // Derived recommendation logic
  const [recommendation, setRecommendation] = useState({
    programName: 'Spine Care • Регенерація',
    trainerName: 'Олексій Шмідт',
    duration: '50 хв',
    reformerSetup: '1 синя пружина + м’які петлі для розвантаження попереку',
    springTension: 'Полегшений суглобовий супротив',
    estimatedBenefit: 'Зниження тиску на міжхребцеві диски на 35% за 3 сесії',
    timeSlot: '09:00',
    day: 'Вт'
  });

  const [isUpdating, setIsUpdating] = useState(false);

  // Run dynamic recalculation with slight visual fade effect when choices change
  useEffect(() => {
    setIsUpdating(true);
    const timer = setTimeout(() => {
      // Custom algorithm matching choices:
      let program = 'Spine Care • Регенерація';
      let trainer = 'Олексій Шмідт';
      let duration = '50 хв';
      let setup = '1 синя пружина + м’які петлі для розвантаження';
      let tension = 'Полегшений суглобовий супротив';
      let benefit = 'Зниження тиску на хребет до 35%';
      let timeSlot = '08:00';
      let day = 'Пн';

      // 1. Program and Trainer select
      if (choices.focus === 'spine') {
        program = 'Spine Care • Регенерація';
        trainer = 'Олексій Шмідт';
        duration = '50 хв';
        setup = '1 синя + 1 жовта пружини для м’якої декомпресії';
        tension = 'Низький делікатний натяг';
        benefit = 'Усунення затисків у шиї та попереку після першого сеансу';
      } else if (choices.focus === 'core') {
        program = 'Reformer Classic';
        trainer = 'Катерина Біла';
        duration = '55 хв';
        setup = '2 червоні + 1 синя пружини для побудови глибокого кору за Романом';
        tension = 'Середньо-сильний опір стабілізації';
        benefit = 'Зміцнення поперекових стабілізаторів та м’язів живота';
      } else if (choices.focus === 'flow') {
        program = 'Reformer Flow';
        trainer = 'Анна Кравченко';
        duration = '55 хв';
        setup = '1 червона + 1 синя пружини для безперервного ковзання';
        tension = 'Динамічний еластичний опір';
        benefit = 'Покращення грації руху та збільшення амплітуди хребта';
      } else if (choices.focus === 'athletic') {
        program = 'Pilates Athletic';
        trainer = 'Олексій Шмідт';
        duration = '55 хв';
        setup = '3 червоні пружини + додаткові фірмові обважнювачі та кільця';
        tension = 'Максимальний силовий спротив';
        benefit = 'Прискорення ліполізу, рельєф та високий тонус ніг і плечового поясу';
      }

      // Overrides by Level
      if (choices.level === 'beginner') {
        if (choices.focus === 'athletic') {
          program = 'Reformer Classic';
          trainer = 'Катерина Біла';
          setup = '1 червона + 1 жовта пружини для безпечного старту';
          tension = 'Помірний адаптивний опір';
          benefit = 'Опрацювання базової біомеханіки реформатора';
        }
      } else if (choices.level === 'advanced') {
        if (choices.focus === 'spine') {
          setup = '1 синя + додаткова силова петля';
          benefit = 'Глибоке симетричне вирівнювання з акцентом на витривалість';
        } else if (choices.focus === 'flow') {
          trainer = 'Катерина Біла';
          benefit = 'Бездоганна швидкісна хореографія Pilates Flow';
        }
      }

      // Time determination
      if (choices.time === 'morning') {
        timeSlot = choices.focus === 'spine' ? '11:00' : '08:00';
        day = 'Пн';
      } else if (choices.time === 'lunch') {
        timeSlot = '12:00';
        day = 'Ср';
      } else {
        timeSlot = choices.focus === 'flow' ? '18:30' : '20:00';
        day = 'Пт';
      }

      setRecommendation({
        programName: program,
        trainerName: trainer,
        duration,
        reformerSetup: setup,
        springTension: tension,
        estimatedBenefit: benefit,
        timeSlot,
        day
      });
      setIsUpdating(false);
    }, 380);

    return () => clearTimeout(timer);
  }, [choices]);

  const handleApply = () => {
    onSelectProgram(
      recommendation.programName,
      recommendation.trainerName,
      recommendation.day,
      recommendation.timeSlot
    );
  };

  return (
    <section 
      id="somatic-analyzer" 
      className="py-24 bg-luxury-cream-medium/20 border-b border-luxury-cream-dark/30 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-sand-dark font-medium inline-block">
            Персональна соматика • Нове в SILENZA
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-graphite-accent">
            Біомеханічний <span className="italic font-normal">навігатор</span> тіла
          </h2>
          <p className="text-xs sm:text-sm text-luxury-graphite-accent/60 max-w-xl mx-auto font-light leading-relaxed">
            Потреби вашого опорно-рухового апарату унікальні. Натисніть на ваші поточні відчуття нижче, і розумний алгоритм миттєво згенерує ідеальний натяг пружин та реформаторний пресет.
          </p>
          <div className="h-[1px] w-20 bg-luxury-sand-medium/60 mx-auto mt-4" />
        </div>

        {/* Diagnostic Panel layout - Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch" id="diagnostic-sections-grid">
          
          {/* Left Columns: Parameters selection */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-between">
            <div className="space-y-8 bg-white border border-luxury-cream-dark/30 p-8">
              
              {/* Parameter 1: Focal Zone (Somatic Focus) */}
              <div className="space-y-3" id="biomechanical-focus-card">
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[10px] text-luxury-sand-dark">Крок 1 / 3</span>
                  <span className="text-[10px] uppercase tracking-wider text-luxury-inox-dark font-semibold">Ваш головний фокус тіла</span>
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-luxury-graphite-accent">
                  Оберіть зону глибокої уваги:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  
                  {/* Focus Option 1: Spine */}
                  <button
                    id="diag-focus-spine"
                    onClick={() => setChoices(prev => ({ ...prev, focus: 'spine' }))}
                    className={`p-4 border text-left transition-all duration-300 relative rounded-none flex items-start space-x-3 cursor-pointer ${
                      choices.focus === 'spine'
                        ? 'border-luxury-graphite-accent bg-luxury-cream-medium/20 shadow-sm'
                        : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 bg-transparent'
                    }`}
                  >
                    <div className={`p-1.5 border shrink-0 ${choices.focus === 'spine' ? 'bg-luxury-graphite-accent text-luxury-cream-light' : 'text-luxury-inox-dark border-luxury-cream-dark/60'}`}>
                      <Heart className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-luxury-graphite-accent">Постава та спина</div>
                      <p className="text-[10px] text-luxury-graphite-accent/60 font-light mt-0.5 leading-relaxed">
                        Стабілізація попереку, зняття затисків та лордозних викривлень.
                      </p>
                    </div>
                    {choices.focus === 'spine' && (
                      <Check className="w-3.5 h-3.5 absolute top-4 right-4 text-luxury-sand-dark" />
                    )}
                  </button>

                  {/* Focus Option 2: Core */}
                  <button
                    id="diag-focus-core"
                    onClick={() => setChoices(prev => ({ ...prev, focus: 'core' }))}
                    className={`p-4 border text-left transition-all duration-300 relative rounded-none flex items-start space-x-3 cursor-pointer ${
                      choices.focus === 'core'
                        ? 'border-luxury-graphite-accent bg-luxury-cream-medium/20 shadow-sm'
                        : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 bg-transparent'
                    }`}
                  >
                    <div className={`p-1.5 border shrink-0 ${choices.focus === 'core' ? 'bg-luxury-graphite-accent text-luxury-cream-light' : 'text-luxury-inox-dark border-luxury-cream-dark/60'}`}>
                      <Sliders className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-luxury-graphite-accent">Глибокий м&apos;язовий кор</div>
                      <p className="text-[10px] text-luxury-graphite-accent/60 font-light mt-0.5 leading-relaxed">
                        Класичний пілатес пресу за оригінальною лінією Romana.
                      </p>
                    </div>
                    {choices.focus === 'core' && (
                      <Check className="w-3.5 h-3.5 absolute top-4 right-4 text-luxury-sand-dark" />
                    )}
                  </button>

                  {/* Focus Option 3: Flow */}
                  <button
                    id="diag-focus-flow"
                    onClick={() => setChoices(prev => ({ ...prev, focus: 'flow' }))}
                    className={`p-4 border text-left transition-all duration-300 relative rounded-none flex items-start space-x-3 cursor-pointer ${
                      choices.focus === 'flow'
                        ? 'border-luxury-graphite-accent bg-luxury-cream-medium/20 shadow-sm'
                        : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 bg-transparent'
                    }`}
                  >
                    <div className={`p-1.5 border shrink-0 ${choices.focus === 'flow' ? 'bg-luxury-graphite-accent text-luxury-cream-light' : 'text-luxury-inox-dark border-luxury-cream-dark/60'}`}>
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-luxury-graphite-accent">Політ &amp; Стретчинг</div>
                      <p className="text-[10px] text-luxury-graphite-accent/60 font-light mt-0.5 leading-relaxed">
                        Естетика суглобової гнучкості, розтяжки та м’якості рухів.
                      </p>
                    </div>
                    {choices.focus === 'flow' && (
                      <Check className="w-3.5 h-3.5 absolute top-4 right-4 text-luxury-sand-dark" />
                    )}
                  </button>

                  {/* Focus Option 4: Athletic */}
                  <button
                    id="diag-focus-athletic"
                    onClick={() => setChoices(prev => ({ ...prev, focus: 'athletic' }))}
                    className={`p-4 border text-left transition-all duration-300 relative rounded-none flex items-start space-x-3 cursor-pointer ${
                      choices.focus === 'athletic'
                        ? 'border-luxury-graphite-accent bg-luxury-cream-medium/20 shadow-sm'
                        : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 bg-transparent'
                    }`}
                  >
                    <div className={`p-1.5 border shrink-0 ${choices.focus === 'athletic' ? 'bg-luxury-graphite-accent text-luxury-cream-light' : 'text-luxury-inox-dark border-luxury-cream-dark/60'}`}>
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-luxury-graphite-accent">Витривалість &amp; Тонус</div>
                      <p className="text-[10px] text-luxury-graphite-accent/60 font-light mt-0.5 leading-relaxed">
                        Інтенсивний Pilates Athletic для спалювання калорій та сухого рельєфу.
                      </p>
                    </div>
                    {choices.focus === 'athletic' && (
                      <Check className="w-3.5 h-3.5 absolute top-4 right-4 text-luxury-sand-dark" />
                    )}
                  </button>

                </div>
              </div>

              {/* Parameter 2: Experience / Preparedness */}
              <div className="space-y-3" id="biomechanical-experience-card">
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[10px] text-luxury-sand-dark">Крок 2 / 3</span>
                  <span className="text-[10px] uppercase tracking-wider text-luxury-inox-dark font-semibold">Амплітуда навантаження</span>
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-luxury-graphite-accent">
                  Ваш рівень у практиці пілатесу:
                </h3>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {(['beginner', 'intermediate', 'advanced'] as const).map((level) => {
                    const label = level === 'beginner' ? 'Новачок' : level === 'intermediate' ? 'Знайомий' : 'Експерт';
                    const desc = level === 'beginner' ? 'Затиски тіла' : level === 'intermediate' ? 'Для здоров’я' : 'Хочу виклик';
                    const isSelected = choices.level === level;
                    return (
                      <button
                        key={level}
                        id={`diag-level-${level}`}
                        onClick={() => setChoices(prev => ({ ...prev, level }))}
                        className={`py-3 px-2 border text-center transition-all duration-300 rounded-none flex flex-col justify-center cursor-pointer ${
                          isSelected
                            ? 'border-luxury-graphite-accent bg-luxury-cream-medium/30 font-semibold'
                            : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 text-luxury-graphite-accent font-light bg-transparent'
                        }`}
                      >
                        <span className="text-xs block text-luxury-graphite-accent">{label}</span>
                        <span className="text-[8px] text-luxury-sand-dark mt-0.5 font-light leading-none">{desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Parameter 3: Preferred time */}
              <div className="space-y-3" id="biomechanical-time-card">
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[10px] text-luxury-sand-dark">Крок 3 / 3</span>
                  <span className="text-[10px] uppercase tracking-wider text-luxury-inox-dark font-semibold">Біоритмічні цикли</span>
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-luxury-graphite-accent">
                  Бажаний час для вливання сили:
                </h3>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {(['morning', 'lunch', 'evening'] as const).map((timeOpt) => {
                    const label = timeOpt === 'morning' ? 'Ранок' : timeOpt === 'lunch' ? 'День' : 'Вечір';
                    const desc = timeOpt === 'morning' ? 'Заряд енергії' : timeOpt === 'lunch' ? 'Декомпресія' : 'Зняття стресу';
                    const isSelected = choices.time === timeOpt;
                    return (
                      <button
                        key={timeOpt}
                        id={`diag-time-${timeOpt}`}
                        onClick={() => setChoices(prev => ({ ...prev, time: timeOpt }))}
                        className={`py-3 px-2 border text-center transition-all duration-300 rounded-none flex flex-col justify-center cursor-pointer ${
                          isSelected
                            ? 'border-luxury-graphite-accent bg-luxury-cream-medium/30 font-semibold'
                            : 'border-luxury-cream-dark/40 hover:border-luxury-sand-medium/60 text-luxury-graphite-accent font-light bg-transparent'
                        }`}
                      >
                        <span className="text-xs block text-luxury-graphite-accent">{label}</span>
                        <span className="text-[8px] text-luxury-sand-dark mt-0.5 font-light leading-none">{desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Beautiful Dynamic Bio-Mechanic Receipt Analysis */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="border border-luxury-graphite-accent bg-luxury-graphite-accent text-luxury-cream-light p-8 md:p-10 flex flex-col justify-between h-full relative overflow-hidden shadow-xl">
              
              {/* Abs decorative shadow accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-sand-light/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-luxury-cream-dark/5 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-8 relative">
                
                {/* Header of analysis card */}
                <div className="flex justify-between items-center border-b border-luxury-cream-light/10 pb-5">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-luxury-sand-light/60 font-semibold block">РЕЦЕПТ БІОМЕХАНІКИ</span>
                    <h3 className="font-serif text-lg italic text-luxury-cream-medium">Somatic Report</h3>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#A8A9AD] animate-pulse" />
                </div>

                {/* Analysis Details with dynamic update spinner feedback */}
                <div 
                  className={`space-y-6 transition-all duration-300 ${
                    isUpdating ? 'opacity-40 translate-y-1' : 'opacity-100 translate-y-0'
                  }`}
                >
                  
                  {/* Dynamic value 1: Reformer spring tension setup */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.15em] text-luxury-sand-light/60 font-medium">
                      <Settings className="w-3.5 h-3.5 text-luxury-sand-light" />
                      <span>КАЛІБРУВАННЯ REFORMER RIG:</span>
                    </div>
                    <p className="text-xs leading-relaxed text-luxury-cream-light font-regular border-l-2 border-luxury-sand-light/30 pl-3">
                      {recommendation.reformerSetup}
                    </p>
                    <div className="text-[10px] text-luxury-sand-light/40 italic font-light ml-3">
                      Спротив руху: {recommendation.springTension}
                    </div>
                  </div>

                  {/* Dynamic value 2: Recommended Class Directions */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.15em] text-luxury-sand-light/60 font-medium">
                      <LayoutList className="w-3.5 h-3.5 text-luxury-sand-light" />
                      <span>КУРАТОРСЬКА ПРОГРАМА:</span>
                    </div>
                    <div className="pl-3">
                      <span className="text-sm font-serif italic text-luxury-cream-medium block">
                        {recommendation.programName}
                      </span>
                      <span className="text-[10px] text-luxury-sand-light/40 block font-light">
                        Тривалість тренування: {recommendation.duration} • Обов&apos;язковий асистент
                      </span>
                    </div>
                  </div>

                  {/* Dynamic value 3: Recommended Instructor */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.15em] text-luxury-sand-light/60 font-medium">
                      <User className="w-3.5 h-3.5 text-luxury-sand-light" />
                      <span>ПЕРСОНАЛЬНИЙ НАСТАВНИК:</span>
                    </div>
                    <div className="pl-3">
                      <span className="text-xs font-semibold text-luxury-cream-light block">
                        {recommendation.trainerName}
                      </span>
                    </div>
                  </div>

                  {/* Dynamic value 4: Health Benefits */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.15em] text-luxury-sand-light/60 font-medium">
                      <Clock className="w-3.5 h-3.5 text-luxury-sand-light" />
                      <span>ПРОГНОЗОВАНИЙ ЕФЕКТ:</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-luxury-cream-light/80 font-light italic pl-3">
                      «{recommendation.estimatedBenefit}»
                    </p>
                  </div>

                </div>

              </div>

              {/* Action Button: Direct booking transfer with automatic scroll and state loader */}
              <div className="pt-8 border-t border-luxury-cream-light/10 mt-8 space-y-4">
                <button
                  id="diag-apply-btn"
                  onClick={handleApply}
                  disabled={isUpdating}
                  className="w-full py-4 text-center bg-luxury-cream-light text-luxury-graphite-accent hover:bg-luxury-sand-light active:scale-[0.98] transition-all duration-300 text-[10px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center space-x-2.5 rounded-none cursor-pointer focus:outline-none"
                >
                  {isUpdating ? (
                    <>
                      <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                      <span>ПІДБІР ІДЕАЛЬНОЇ БІОМЕХАНІКИ...</span>
                    </>
                  ) : (
                    <>
                      <span>ЗАКРІПИТИ ПРОГРАМУ &amp; ЗАПИСАТИСЬ</span>
                    </>
                  )}
                </button>
                <div className="text-[10px] text-center text-luxury-cream-light/50 font-light leading-relaxed">
                  💡 <strong>Як це працює:</strong> Клік перенесе всі налаштування треку (напрямок, тренера та опір) в Електронну Рецепцію нижче і перенаправить вас для миттєвої реєстрації!
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
