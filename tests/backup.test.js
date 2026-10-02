/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {
  createTeacherBackup,
  verifyTeacherBackupIntegrity,
  restoreTeacherFromBackup,
  LATEST_BACKUP_PATH,
  CHECKSUM_LOG_PATH
} from '../src/backupService.js';

test('Perihan Öçgüder Backup: createTeacherBackup generates verified snapshot and checksums', () => {
  const meta = createTeacherBackup();
  assert.ok(meta.sha256, 'SHA256 must be present');
  assert.ok(meta.packagesCount > 0, 'Packages count must be greater than zero');
  assert.ok(fs.existsSync(LATEST_BACKUP_PATH), 'Latest backup file must exist');
  assert.ok(fs.existsSync(CHECKSUM_LOG_PATH), 'Checksums log must exist');

  const content = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
  const computedHash = crypto.createHash('sha256').update(content).digest('hex');
  assert.strictEqual(computedHash, meta.sha256, 'SHA256 must match file content');
});

test('Perihan Öçgüder Backup: verifyTeacherBackupIntegrity validates active backup file', () => {
  const isValid = verifyTeacherBackupIntegrity();
  assert.strictEqual(isValid, true, 'Backup integrity should be valid');
});

test('Perihan Öçgüder Backup: restoreTeacherFromBackup parses and returns valid teacher data', () => {
  const restored = restoreTeacherFromBackup();
  assert.ok(restored.teacher, 'Teacher profile must be present');
  assert.ok(Array.isArray(restored.packages), 'Packages must be an array');
  assert.ok(restored.packages.length > 0, 'Packages must not be empty');
  assert.ok(Array.isArray(restored.grades), 'Grades must be an array');
  assert.ok(restored.grades.length > 0, 'Grades must not be empty');
});
