/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import { buildTeacherWhatsAppUrl, getTeacherTelLink, TEACHER_PHONE_RAW } from '../src/whatsappTeacher.js';
import { GRADE_LEVELS, SUBJECT_PACKAGES, LEARNING_MODES } from '../src/curriculumData.js';

test('Builds formatted teacher WhatsApp introductory booking URL', () => {
  const url = buildTeacherWhatsAppUrl({
    studentName: 'Kerem Demir',
    parentName: 'Selin Demir',
    parentPhone: '0535 403 13 63',
    grade: GRADE_LEVELS[1], // 1. Sınıf
    subject: SUBJECT_PACKAGES[0], // Okuma - Yazma
    mode: LEARNING_MODES[0], // Birebir
    notes: 'Disleksi şüphesi var, harf yönlerini karıştırıyor.'
  });

  assert.strictEqual(url.startsWith(`https://wa.me/${TEACHER_PHONE_RAW}?text=`), true);

  const decoded = decodeURIComponent(url);
  assert.strictEqual(decoded.includes('Perihan Hocam'), true);
  assert.strictEqual(decoded.includes('Kerem Demir'), true);
  assert.strictEqual(decoded.includes('Selin Demir'), true);
  assert.strictEqual(decoded.includes('1. Sınıf'), true);
  assert.strictEqual(decoded.includes('Disleksi şüphesi'), true);
});

test('Direct telephone call link points to teacher phone', () => {
  assert.strictEqual(TEACHER_PHONE_RAW, '905055377504');
  assert.strictEqual(getTeacherTelLink(), `tel:+${TEACHER_PHONE_RAW}`);
  assert.strictEqual(getTeacherTelLink(), 'tel:+905055377504');
});
