/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PilatesClassDirection, Trainer, ScheduleItem, PricePlan } from './types';

export const CLASS_DIRECTIONS: PilatesClassDirection[] = [
  {
    id: 'reformer-classic',
    name: 'Reformer Classic',
    description: 'Основа методу пілатесу на фірмових тренажерах Reformer. Фокус на вирівнюванні хребта, глибокій стабілізації, зміцненні кору та покращенні постави. Ідеально для занурення в естетику та філософію руху.',
    benefits: ['Формування витонченого рельєфу тіла', 'Покращення гнучкості та мобільності суглобів', 'Зміцнення м’язів-стабілізаторів'],
    duration: '55 хв',
    level: 'Всі рівні',
    tag: 'Естетика & Сила'
  },
  {
    id: 'reformer-flow',
    name: 'Reformer Flow',
    description: 'Динамічний клас, де рухи плавно перетікають один в один під керуванням дихання. Створює відчуття польоту та танцю, розвиваючи надзвичайний контроль та баланс усієї м’язової системи.',
    benefits: ['Усунення затисків у тілі', 'Покращення координації та грації', 'Кардіо-навантаження низької інтенсивності'],
    duration: '55 хв',
    level: 'Середній',
    tag: 'Плавність & Ритм'
  },
  {
    id: 'pilates-athletic',
    name: 'Pilates Athletic',
    description: 'Інтенсивне тренування з використанням додаткового обладнання (кілець, еспандерів та обтяжувачів). Спрямована на глибоке опрацювання витривалості, розвиток силового потенціалу та швидкий тонус тіла.',
    benefits: ['Прискорення метаболізму', 'Підвищення м’язового тонусу', 'Максимальне фокусування на великих групах м’язів'],
    duration: '55 хв',
    level: 'Просунутий',
    tag: 'Інтенсив & Тонус'
  },
  {
    id: 'spine-care',
    name: 'Spine Care • Регенерація',
    description: 'М’яка та відновлювальна практика, спрямована на декомпресію хребта та звільнення від хронічного болю в попереку чи шиї. Рекомендовано для офісних працівників та під час відновлення після навантажень.',
    benefits: ['Декомпресія та м’яке розтягування хребта', 'Зняття затисків у шийно-комірцевій зоні', 'Загальне розслаблення та відновлення нервової системи'],
    duration: '50 хв',
    level: 'Початковий',
    tag: 'Турбота & Відновлення'
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 'katerina-bila',
    name: 'Катерина Біла',
    role: 'Засновниця студії & Старший методист',
    experience: '12 років сертифікованої практики',
    bio: 'Сертифікований міжнародний викладач за системою Romana’s Pilates (Нью-Йорк). Спеціалізується на класичному пілатесі та біомеханіці усвідомленого руху. Вірить, що тіло — це відображення нашої внутрішньої гармонії.',
    specialties: ['Робота з деформаціями постави', 'Реабілітаційні техніки', 'VIP індивідуальне супроводження'],
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600&h=600'
  },
  {
    id: 'oleksiy-shmidt',
    name: 'Олексій Шмідт',
    role: 'Старший тренер • Регенерація',
    experience: '8 років досвіду',
    bio: 'Дипломований реабілітолог, фахівець з міофасциального релізу та силового пілатесу. Допомагає відновити природний патерн руху та заново відкрити неймовірні можливості власного опорно-рухового апарату.',
    specialties: ['Athletic Reformer', 'Відновлення після травм', 'Міофасциальний реліз (МФР)'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600&h=600'
  },
  {
    id: 'anna-kravchenko',
    name: 'Анна Кравченко',
    role: 'Сертифікований тренер Reformer Flow',
    experience: '6 років досвіду',
    bio: 'Майстер спорту з художньої гімнастики. Об’єднує грацію спортивного минулого з безпечною, глибинною анатомічною точністю пілатесу для побудови витончених, гнучких та сильних силуетів.',
    specialties: ['Reformer Flow', 'Мобільність суглобів та стретчинг', 'Пілатес для вагітних'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=600'
  }
];

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  // Пн - Monday
  { id: 'mon-1', className: 'Reformer Classic', day: 'Пн', time: '08:00', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 3, capacity: 6 },
  { id: 'mon-2', className: 'Pilates Athletic', day: 'Пн', time: '10:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Просунутий', spotsRemaining: 4, capacity: 6 },
  { id: 'mon-3', className: 'Spine Care • Регенерація', day: 'Пн', time: '12:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Початковий', spotsRemaining: 5, capacity: 6 },
  { id: 'mon-4', className: 'Reformer Flow', day: 'Пн', time: '18:30', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 1, capacity: 6 },
  { id: 'mon-5', className: 'Reformer Classic', day: 'Пн', time: '20:00', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 2, capacity: 6 },

  // Вт - Tuesday
  { id: 'tue-1', className: 'Reformer Flow', day: 'Вт', time: '09:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 4, capacity: 6 },
  { id: 'tue-2', className: 'Spine Care • Регенерація', day: 'Вт', time: '11:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Початковий', spotsRemaining: 6, capacity: 6 },
  { id: 'tue-3', className: 'Reformer Classic', day: 'Вт', time: '17:30', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 0, capacity: 6 },
  { id: 'tue-4', className: 'Pilates Athletic', day: 'Вт', time: '19:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Просунутий', spotsRemaining: 3, capacity: 6 },

  // Ср - Wednesday
  { id: 'wed-1', className: 'Reformer Classic', day: 'Ср', time: '08:00', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 5, capacity: 6 },
  { id: 'wed-2', className: 'Reformer Flow', day: 'Ср', time: '10:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 2, capacity: 6 },
  { id: 'wed-3', className: 'Spine Care • Регенерація', day: 'Ср', time: '12:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Початковий', spotsRemaining: 4, capacity: 6 },
  { id: 'wed-4', className: 'Pilates Athletic', day: 'Ср', time: '18:30', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Просунутий', spotsRemaining: 2, capacity: 6 },
  { id: 'wed-5', className: 'Reformer Flow', day: 'Ср', time: '20:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 3, capacity: 6 },

  // Чт - Thursday
  { id: 'thu-1', className: 'Reformer Flow', day: 'Чт', time: '09:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 5, capacity: 6 },
  { id: 'thu-2', className: 'Spine Care • Регенерація', day: 'Чт', time: '11:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Початковий', spotsRemaining: 3, capacity: 6 },
  { id: 'thu-3', className: 'Reformer Classic', day: 'Чт', time: '17:30', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 2, capacity: 6 },
  { id: 'thu-4', className: 'Pilates Athletic', day: 'Чт', time: '19:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Просунутий', spotsRemaining: 1, capacity: 6 },

  // Пт - Friday
  { id: 'fri-1', className: 'Reformer Classic', day: 'Пт', time: '08:00', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 4, capacity: 6 },
  { id: 'fri-2', className: 'Reformer Flow', day: 'Пт', time: '10:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 1, capacity: 6 },
  { id: 'fri-3', className: 'Spine Care • Регенерація', day: 'Пт', time: '12:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Початковий', spotsRemaining: 5, capacity: 6 },
  { id: 'fri-4', className: 'Reformer Classic', day: 'Пт', time: '18:30', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 3, capacity: 6 },
  { id: 'fri-5', className: 'Pilates Athletic', day: 'Пт', time: '20:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Просунутий', spotsRemaining: 4, capacity: 6 },

  // Сб - Saturday
  { id: 'sat-1', className: 'Reformer Classic', day: 'Сб', time: '09:00', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 1, capacity: 6 },
  { id: 'sat-2', className: 'Reformer Flow', day: 'Сб', time: '11:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 2, capacity: 6 },
  { id: 'sat-3', className: 'Spine Care • Регенерація', day: 'Сб', time: '13:00', trainerId: 'oleksiy-shmidt', trainerName: 'Олексій Шмідт', level: 'Початковий', spotsRemaining: 4, capacity: 6 },

  // Нд - Sunday
  { id: 'sun-1', className: 'Reformer Flow', day: 'Нд', time: '10:00', trainerId: 'anna-kravchenko', trainerName: 'Анна Кравченко', level: 'Середній', spotsRemaining: 3, capacity: 6 },
  { id: 'sun-2', className: 'Reformer Classic', day: 'Нд', time: '12:00', trainerId: 'katerina-bila', trainerName: 'Катерина Біла', level: 'Всі рівні', spotsRemaining: 2, capacity: 6 }
];

export const PRICE_PLANS: PricePlan[] = [
  {
    id: 'intro-lesson',
    title: 'Ознайомче тренування',
    price: 800,
    period: 'тренування',
    description: 'Вступний персональний аналіз постави та персональне тренування з провідним методистом на реформері. Ідеальний крок для знайомства зі студією.',
    features: [
      'Тривалість: 60 хвилин',
      'Комп’ютерна діагностика опорного апарату',
      'Персональний підбір навантаження',
      'Робота з сертифікованим реабілітологом',
      'Подарунок: фірмовий гайд здорового тіла'
    ],
    popular: false,
    type: 'single'
  },
  {
    id: 'group-silver',
    title: 'Абонемент SILENZA Inox',
    price: 3600,
    period: '8 занять / місяць',
    description: 'Оптимальний пакет для регулярної практики в міні-групах преміального формату (до 6 осіб). Максимум уваги тренера за доступною вартості.',
    features: [
      'Доступ до всіх видів групових занять',
      'Заморожування абонемента до 7 днів',
      'Особистий кабінет клієнта',
      'Рушники та очищена вода включені',
      'Пріоритетний запис на класи'
    ],
    popular: true,
    type: 'package'
  },
  {
    id: 'group-gold',
    title: 'Абонемент SILENZA Gold Mono',
    price: 5200,
    period: '12 занять / 45 днів',
    description: 'Максимальний груповий пакет для глибинної трансформації вашого тіла та формування бездоганної постави за півтора місяця регулярного руху.',
    features: [
      '12 тренувань у міні-групах',
      'Заморожування абонемента до 14 днів',
      'Аналіз прогресу кожні 4 заняття',
      'Доступ до закритих лекцій про здоров’я',
      'Безкоштовна участь у сезонних воркшопах'
    ],
    popular: false,
    type: 'package'
  },
  {
    id: 'private-curator',
    title: 'Персональне кураторство',
    price: 1800,
    period: 'індивідуальна сесія',
    description: 'Абсолютна преміальність та фокус виключно на вашій біомеханіці. Повністю індивідуальна програма від топ-куратора.',
    features: [
      'Тривалість: 55 хвилин',
      'Індивідуальний тренажерний трек',
      'Пильний контроль кожної секунди руху',
      'Рекомендації щодо домашнього догляду',
      'Зворотний зв’язок 24/7 в месенджері'
    ],
    popular: false,
    type: 'private'
  }
];
