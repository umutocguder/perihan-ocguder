/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { GRADE_LEVELS, SUBJECT_PACKAGES, LEARNING_MODES } from './curriculumData.js';

/**
 * Normalizes Turkish phone number.
 * @param {string} rawPhone
 * @returns {{ isValid: boolean, normalized: string, display: string }}
 */
export function normalizePhone(rawPhone) {
  if (!rawPhone || typeof rawPhone !== 'string') {
    return { isValid: false, normalized: '', display: '' };
  }

  const digits = rawPhone.replace(/\D/g, '');

  let cleanNumber = '';
  if (digits.startsWith('90') && digits.length === 12) {
    cleanNumber = digits;
  } else if (digits.startsWith('0') && digits.length === 11) {
    cleanNumber = '9' + digits;
  } else if (digits.length === 10 && digits.startsWith('5')) {
    cleanNumber = '90' + digits;
  } else {
    return { isValid: false, normalized: '', display: rawPhone.trim() };
  }

  if (!cleanNumber.startsWith('905') || cleanNumber.length !== 12) {
    return { isValid: false, normalized: '', display: rawPhone.trim() };
  }

  const p = cleanNumber;
  const display = `0${p.slice(2, 5)} ${p.slice(5, 8)} ${p.slice(8, 10)} ${p.slice(10, 12)}`;

  return {
    isValid: true,
    normalized: cleanNumber,
    display
  };
}

/**
 * Sanitizes input strings against XSS attacks.
 * @param {string} str
 * @returns {string}
 */
export function sanitizeText(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Validates lesson booking request and computes pedagogical recommendations.
 * @param {Object} input
 * @param {string} input.studentName
 * @param {string} input.parentName
 * @param {string} input.parentPhone
 * @param {string} input.gradeId
 * @param {string} input.subjectId
 * @param {string} input.modeId
 * @param {string} [input.notes]
 * @returns {Object} Validated booking summary with recommendations
 */
export function processLessonBooking(input) {
  const student = sanitizeText(input.studentName ? input.studentName.trim() : '');
  const parent = sanitizeText(input.parentName ? input.parentName.trim() : '');
  const phoneVal = normalizePhone(input.parentPhone || '');

  if (!student) throw new Error('Lütfen öğrencinin adını ve soyadını belirtiniz.');
  if (!parent) throw new Error('Lütfen veli adını ve soyadını belirtiniz.');
  if (!phoneVal.isValid) throw new Error('Lütfen geçerli bir cep telefonu numarası giriniz (Örn: 05xx xxx xx xx).');

  const grade = GRADE_LEVELS.find(g => g.id === input.gradeId) || GRADE_LEVELS[1];
  const subject = SUBJECT_PACKAGES.find(s => s.id === input.subjectId) || SUBJECT_PACKAGES[0];
  const mode = LEARNING_MODES.find(m => m.id === input.modeId) || LEARNING_MODES[0];
  if (mode && mode.available === false) {
    throw new Error('Seçilen ders modeli şu an kontenjan doluluğu nedeniyle inaktiftir.');
  }

  // Pedagogical recommendation calculation based on grade & subject
  let weeklyFrequency = 'Haftada 2 Seans (Önerilen)';
  if (grade.id === 'GRADE_1' && subject.id === 'OKUMA_YAZMA') {
    weeklyFrequency = 'Haftada 2 veya 3 Seans (Hızlı ve Kalıcı İlerleme İçin)';
  } else if (subject.id === 'ODEV_KOCLUGU') {
    weeklyFrequency = 'Haftada 3 Seans (Düzenli Alışkanlık İçin)';
  }

  return {
    studentName: student,
    parentName: parent,
    parentPhone: phoneVal.display,
    parentPhoneRaw: phoneVal.normalized,
    grade,
    subject,
    mode,
    weeklyFrequency,
    sessionDuration: `${subject.durationMin} Dakika`,
    notes: sanitizeText(input.notes ? input.notes.trim() : '')
  };
}
