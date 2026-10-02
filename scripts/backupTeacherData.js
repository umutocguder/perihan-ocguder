/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { createTeacherBackup, verifyTeacherBackupIntegrity } from '../src/backupService.js';

try {
  const meta = createTeacherBackup();
  const isValid = verifyTeacherBackupIntegrity();
  console.log(`[Perihan Öçgüder Backup Success] File: ${meta.backupFile}, Teacher: ${meta.teacherName}, Packages: ${meta.packagesCount}, Size: ${meta.fileSize} bytes, Verified: ${isValid}`);
} catch (err) {
  console.error('[Perihan Öçgüder Backup Error]:', err.message);
  process.exit(1);
}
