/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DifficultyLevel = 'Початковий' | 'Середній' | 'Просунутий' | 'Всі рівні';

export interface PilatesClassDirection {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  duration: string;
  level: DifficultyLevel;
  tag: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  specialties: string[];
  avatar: string;
}

export interface ScheduleItem {
  id: string;
  className: string;
  day: 'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Нд';
  time: string; // e.g. "09:00"
  trainerId: string;
  trainerName: string;
  level: DifficultyLevel;
  spotsRemaining: number;
  capacity: number;
}

export interface PricePlan {
  id: string;
  title: string;
  price: number;
  period: string; // e.g., "тренування", "місяць"
  description: string;
  features: string[];
  popular: boolean;
  type: 'single' | 'package' | 'private';
}

export interface BookingSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  classId?: string;
  className?: string;
  time?: string;
  day?: string;
  trainerName?: string;
  notes?: string;
  createdAt: string;
}
