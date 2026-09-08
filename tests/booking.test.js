/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import { normalizePhone, sanitizeText, processLessonBooking } from '../src/bookingEngine.js';

test('Phone normalization for Turkish mobile numbers', () => {
  const p1 = normalizePhone('0535 403 13 63');
  assert.strictEqual(p1.isValid, true);
  assert.strictEqual(p1.normalized, '905354031363');
  assert.strictEqual(p1.display, '0535 403 13 63');

  const p2 = normalizePhone('+905421234567');
  assert.strictEqual(p2.isValid, true);
  assert.strictEqual(p2.normalized, '905421234567');

  const p3 = normalizePhone('5321112233');
  assert.strictEqual(p3.isValid, true);
  assert.strictEqual(p3.normalized, '905321112233');

  const inv1 = normalizePhone('02123334455'); // Landline
  assert.strictEqual(inv1.isValid, false);

  const inv2 = normalizePhone('abc');
  assert.strictEqual(inv2.isValid, false);
});

test('XSS sanitization helper', () => {
  const bad = '<img src=x onerror=alert(1)>';
  const clean = sanitizeText(bad);
  assert.strictEqual(clean.includes('<img'), false);
  assert.strictEqual(clean.includes('&lt;img'), true);
});

test('Process valid lesson booking and recommendation calculation', () => {
  const booking = processLessonBooking({
    studentName: 'Zeynep Kaya',
    parentName: 'Meltem Kaya',
    parentPhone: '0535 403 13 63',
    gradeId: 'GRADE_1',
    subjectId: 'OKUMA_YAZMA',
    modeId: 'ONE_ON_ONE',
    notes: 'Harf seslerini birleştirmede takılıyor.'
  });

  assert.strictEqual(booking.studentName, 'Zeynep Kaya');
  assert.strictEqual(booking.parentName, 'Meltem Kaya');
  assert.strictEqual(booking.grade.id, 'GRADE_1');
  assert.strictEqual(booking.subject.id, 'OKUMA_YAZMA');
  assert.strictEqual(booking.mode.id, 'ONE_ON_ONE');
  assert.strictEqual(typeof booking.weeklyFrequency, 'string');
  assert.strictEqual(booking.sessionDuration, '50 Dakika');
});

test('Validation fails on missing required student or parent data', () => {
  assert.throws(() => {
    processLessonBooking({
      studentName: '',
      parentName: 'Veli',
      parentPhone: '05321234567'
    });
  }, /öğrencinin adını/);

  assert.throws(() => {
    processLessonBooking({
      studentName: 'Öğrenci',
      parentName: '',
      parentPhone: '05321234567'
    });
  }, /veli adını/);

  assert.throws(() => {
    processLessonBooking({
      studentName: 'Öğrenci',
      parentName: 'Veli',
      parentPhone: '123'
    });
  }, /geçerli bir cep telefonu/);
});

test('Validation fails on selecting inactive learning mode', () => {
  assert.throws(() => {
    processLessonBooking({
      studentName: 'Ali Demir',
      parentName: 'Ayşe Demir',
      parentPhone: '0505 537 75 04',
      gradeId: 'GRADE_2',
      subjectId: 'MATEMATIK',
      modeId: 'BOUTIQUE_PAIR'
    });
  }, /kontenjan doluluğu nedeniyle inaktiftir/);
});
