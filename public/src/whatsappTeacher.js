/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

// Teacher direct WhatsApp contact number (default family contact line)
export const TEACHER_PHONE_RAW = '905354031363';
export const TEACHER_PHONE_DISPLAY = '0535 403 13 63';

/**
 * Builds a direct WhatsApp introductory booking message to Perihan Teacher.
 * @param {Object} bookingData - From processLessonBooking()
 * @returns {string} - WhatsApp deep link URL
 */
export function buildTeacherWhatsAppUrl(bookingData) {
  let text = `🌸 *PERİHAN ÖÇGÜDER — ÖZEL DERS TANIŞMA & ÖN GÖRÜŞME TALEBİ*\n\n`;
  text += `Merhaba Perihan Hocam,\n`;
  text += `Web siteniz üzerinden çocuğumuz için seviye tespiti ve özel ders ön görüşmesi planlamak istiyoruz.\n\n`;

  text += `👶 *Öğrenci Adı:* ${bookingData.studentName || 'Belirtilmedi'}\n`;
  text += `📚 *Sınıf Seviyesi:* ${bookingData.grade?.name || 'İlkokul'}\n`;
  text += `🎯 *Ders Alanı:* ${bookingData.subject?.title || 'Genel Destek'}\n`;
  text += `🏫 *Ders Modeli:* ${bookingData.mode?.title || 'Birebir Özel Ders'}\n`;
  text += `👤 *Veli:* ${bookingData.parentName || 'Veli'}\n`;
  text += `📞 *Telefon:* ${bookingData.parentPhone || 'Belirtilmedi'}\n`;

  if (bookingData.notes) {
    text += `📝 *Özel Durum / Not:* ${bookingData.notes}\n`;
  }

  text += `\nMüsait olduğunuzda tanışma ve seviye değerlendirmesi için geri dönüşünüzü rica ederiz. Sevgiler!`;

  return `https://wa.me/${TEACHER_PHONE_RAW}?text=${encodeURIComponent(text)}`;
}

/**
 * Direct phone call link.
 * @returns {string}
 */
export function getTeacherTelLink() {
  return `tel:+${TEACHER_PHONE_RAW}`;
}
