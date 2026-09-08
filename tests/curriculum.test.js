/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import { TEACHER_INFO, GRADE_LEVELS, SUBJECT_PACKAGES, LEARNING_MODES } from '../src/curriculumData.js';

test('Teacher identity and credibility metrics', () => {
  assert.strictEqual(TEACHER_INFO.name, 'Perihan Öçgüder');
  assert.strictEqual(TEACHER_INFO.experienceYears, 25);
  assert.strictEqual(typeof TEACHER_INFO.title, 'string');
  assert.strictEqual(TEACHER_INFO.title.includes('Uzman Sınıf Öğretmeni'), true);
  assert.strictEqual(TEACHER_INFO.city, 'Konya');
  assert.strictEqual(TEACHER_INFO.district, 'Meram');
  assert.strictEqual(TEACHER_INFO.address.includes('Çaybaşı'), true);
});

test('Grade levels array covers early childhood to grade 4', () => {
  assert.strictEqual(GRADE_LEVELS.length, 5);
  const gradeIds = GRADE_LEVELS.map(g => g.id);
  assert.strictEqual(gradeIds.includes('PRE_SCHOOL'), true);
  assert.strictEqual(gradeIds.includes('GRADE_1'), true);
  assert.strictEqual(gradeIds.includes('GRADE_4'), true);
});

test('Subject packages and curriculum coverage', () => {
  assert.strictEqual(SUBJECT_PACKAGES.length >= 5, true);
  const subjects = SUBJECT_PACKAGES.map(s => s.id);
  assert.strictEqual(subjects.includes('OKUMA_YAZMA'), true);
  assert.strictEqual(subjects.includes('MATEMATIK'), true);
  assert.strictEqual(subjects.includes('BILSEM'), true);

  SUBJECT_PACKAGES.forEach(pkg => {
    assert.strictEqual(typeof pkg.durationMin, 'number');
    assert.strictEqual(pkg.objectives.length > 0, true);
  });
});

test('Learning modes support flexible tuition models and inactive states', () => {
  assert.strictEqual(LEARNING_MODES.length, 3);
  const modeIds = LEARNING_MODES.map(m => m.id);
  assert.strictEqual(modeIds.includes('ONE_ON_ONE'), true);
  assert.strictEqual(modeIds.includes('ONLINE'), true);
  assert.strictEqual(modeIds.includes('BOUTIQUE_PAIR'), true);

  const oneOnOne = LEARNING_MODES.find(m => m.id === 'ONE_ON_ONE');
  assert.strictEqual(oneOnOne.available, true);

  const boutique = LEARNING_MODES.find(m => m.id === 'BOUTIQUE_PAIR');
  assert.strictEqual(boutique.available, false);
});
