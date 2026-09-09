/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

export const TEACHER_INFO = {
  name: 'Perihan Öçgüder',
  title: '31 Yılı Aşkın Uzman Sınıf Öğretmeni',
  experienceYears: 31,
  graduatesCount: '1.200+',
  readingSuccessRate: '%100',
  parentSatisfactionRate: '%99.8',
  city: 'Konya',
  district: 'Meram',
  neighborhood: 'Çaybaşı Mah.',
  address: 'Çaybaşı Mah. Baruthane Cad. No: 83/3, Meram / Konya',
  location: 'Meram, Konya',
  educationPhilosophy: 'Her çocuk kendi hızında ve doğru yöntemle parlar. Ezberleten değil, öğrenmeyi sevdiren 31 yılı aşkın şefkatli disiplin.'
};

export const GRADE_LEVELS = [
  { id: 'PRE_SCHOOL', name: 'Okul Öncesi (1. Sınıfa Hazırlık)', minAge: 5, maxAge: 6 },
  { id: 'GRADE_1', name: '1. Sınıf (Okuma - Yazma & Uyum)', minAge: 6, maxAge: 7 },
  { id: 'GRADE_2', name: '2. Sınıf (Akıcı Okuma & Temel Matematik)', minAge: 7, maxAge: 8 },
  { id: 'GRADE_3', name: '3. Sınıf (Problem Çözme & Fen / Türkçe)', minAge: 8, maxAge: 9 },
  { id: 'GRADE_4', name: '4. Sınıf (Ortaokula Hazırlık & Mantık)', minAge: 9, maxAge: 10 }
];

export const SUBJECT_PACKAGES = [
  {
    id: 'OKUMA_YAZMA',
    title: 'İlk Okuma - Yazma & Fonetik Farkındalık',
    subtitle: '1. Sınıf ve Hazırlık',
    badge: 'En Çok Tercih Edilen',
    icon: 'book-open',
    durationMin: 50,
    shortDesc: 'Ses temelli öğretim, harf birleştirme güçlüklerinin giderilmesi ve disleksi dostu bireysel çalışma.',
    objectives: [
      'Harfleri doğru sesletme ve hece-kelime oluşturma',
      'Yazı defteri düzeni ve doğru kalem tutuşu',
      'Tekerleme ve ses oyunlarıyla harf karmaşasını çözme',
      'Özgüvenle tahtaya kalkıp sesli okuma cesareti'
    ]
  },
  {
    id: 'MATEMATIK',
    title: 'Yeni Nesil İlkokul Matematik',
    subtitle: '1, 2, 3 ve 4. Sınıflar',
    badge: 'Kalıcı Mantık',
    icon: 'calculator',
    durationMin: 55,
    shortDesc: 'Ezber formüller yerine somut materyallerle dört işlem mantığı, problem anlama ve akıl yürütme.',
    objectives: [
      'Çarpım tablosunu ritmik ve mantıksal kavrama',
      'Uzun ve karmaşık yeni nesil problemleri şematize etme',
      'Kesirler, zaman ve para problemlerinde pratiklik',
      'Matematik korkusunu başarı sevincine dönüştürme'
    ]
  },
  {
    id: 'HIZLI_OKUMA',
    title: 'Hızlı & Anlayarak Okuma ve Dikkat',
    subtitle: '2, 3 ve 4. Sınıflar',
    badge: 'Akıcılık & Odak',
    icon: 'sparkles',
    durationMin: 50,
    shortDesc: 'Göz kası egzersizleri, kelime öbeği algılama ve okuduğu metni tek seferde anlama teknikleri.',
    objectives: [
      'Okuma hızını dakikada 2-3 katına çıkarma',
      'İçten seslendirmeyi azaltarak kavrama oranını artırma',
      'Sınav sorularını tek seferde anlayıp zaman kazanma',
      'Görsel dikkat ve odaklanma egzersizleri'
    ]
  },
  {
    id: 'BILSEM',
    title: 'BİLSEM & Zeka Oyunları Hazırlık',
    subtitle: '1, 2 ve 3. Sınıflar',
    badge: 'Üstün Yetenek',
    icon: 'brain',
    durationMin: 55,
    shortDesc: 'Matris tamamlama, şekil-uzay ilişkileri, sözel mantık ve analitik düşünme antrenmanları.',
    objectives: [
      'BİLSEM tablet sınavı formatına uygun soru çözümleri',
      'Parça-bütün ve örüntü tanıma becerisi',
      'Alternatif düşünme ve yaratıcı problem çözme',
      'Stres ve zaman yönetimi stratejileri'
    ]
  },
  {
    id: 'ODEV_KOCLUGU',
    title: 'Ödev Koçluğu & Çalışma Alışkanlığı',
    subtitle: 'Tüm İlkokul Seviyeleri',
    badge: 'Öz-Disiplin',
    icon: 'check-check',
    durationMin: 60,
    shortDesc: 'Anne-baba çatışmasını bitiren, çocuğun kendi sorumluluğuyla masaya oturmasını sağlayan rehberlik.',
    objectives: [
      'Günlük ödevleri planlama ve eksiksiz tamamlama',
      'Haftalık konu tekrarları ve eksik giderme',
      'Sorumluluk bilinci ve zaman çizelgesi takibi',
      'Düzenli veli bilgilendirmesi ve gelişim raporu'
    ]
  }
];

export const LEARNING_MODES = [
  {
    id: 'ONE_ON_ONE',
    title: 'Birebir Yüz Yüze Özel Ders',
    description: 'Öğretmenin evinde veya öğrencinin kendi çalışma ortamında %100 bireysel odaklanma.',
    icon: 'user',
    available: true
  },
  {
    id: 'ONLINE',
    title: 'Online Canlı İnteraktif Ders',
    description: 'Grafik tablet, zengin dijital materyaller ve ekran paylaşımlı yüksek verimli seanslar.',
    icon: 'video',
    available: true
  },
  {
    id: 'BOUTIQUE_PAIR',
    title: '2 Kişilik Butik Akran Grubu',
    description: 'Seviyesi denk 2 öğrencinin tatlı bir rekabet ve motivasyonla birlikte öğrendiği format.',
    icon: 'users',
    available: false,
    badge: 'Kontenjan Dolu / İnaktif'
  }
];
