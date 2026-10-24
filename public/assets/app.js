/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { TEACHER_INFO, GRADE_LEVELS, SUBJECT_PACKAGES, LEARNING_MODES } from '../src/curriculumData.js';
import { processLessonBooking, normalizePhone, sanitizeText } from '../src/bookingEngine.js';
import { buildTeacherWhatsAppUrl, getTeacherTelLink } from '../src/whatsappTeacher.js';
import { getEffectiveTheme, applyTheme, toggleTheme } from '../src/themeManager.js';

class TeacherApp {
  constructor() {
    this.selectedGrade = 'GRADE_1';
    this.selectedSubject = 'OKUMA_YAZMA';
    this.selectedMode = 'ONE_ON_ONE';
    this.init();
  }

  init() {
    this.initTheme();
    this.renderCurriculumCards();
    this.renderLearningModes();
    this.setupWizardOptions();
    this.setupEventListeners();
    this.setupMobileMenu();
    this.setupThemeToggle();
    this.updateRecommendationPreview();
    this.setupLucide();
  }

  initTheme() {
    const effective = getEffectiveTheme();
    applyTheme(effective);
  }

  setupLucide() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  setupThemeToggle() {
    const desktopBtn = document.getElementById('theme-toggle-btn');
    const mobileBtn = document.getElementById('mobile-theme-toggle-btn');

    const handleToggle = () => {
      toggleTheme();
      this.setupLucide();
    };

    desktopBtn?.addEventListener('click', handleToggle);
    mobileBtn?.addEventListener('click', handleToggle);

    // Listen to OS system color-scheme changes if no manual preference stored
    try {
      if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
          const stored = localStorage?.getItem('perihan_theme_preference');
          if (!stored) {
            applyTheme(getEffectiveTheme());
            this.setupLucide();
          }
        });
      }
    } catch {
      // Ignore media query listener error
    }
  }

  renderCurriculumCards() {
    const container = document.getElementById('curriculum-grid');
    if (!container) return;

    container.innerHTML = SUBJECT_PACKAGES.map(pkg => `
      <div class="rounded-3xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-slate-800 p-6 sm:p-7 card-soft-shadow card-soft-hover transition-all duration-300 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center font-bold">
              <i data-lucide="${pkg.icon}" class="w-6 h-6"></i>
            </div>
            <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60">
              ${sanitizeText(pkg.badge)}
            </span>
          </div>

          <span class="text-xs font-bold text-teal-600 dark:text-teal-400 block mb-1">${sanitizeText(pkg.subtitle)}</span>
          <h3 class="text-lg font-black text-slate-900 dark:text-white mb-2">${sanitizeText(pkg.title)}</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-5">${sanitizeText(pkg.shortDesc)}</p>

          <div class="border-t border-slate-100 dark:border-slate-800 pt-4 mb-6">
            <span class="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2.5">Kazanım Hedefleri:</span>
            <ul class="space-y-2">
              ${pkg.objectives.map(obj => `
                <li class="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  <i data-lucide="check" class="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5"></i>
                  <span>${sanitizeText(obj)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <button onclick="window.teacherApp.selectSubjectAndScroll('${pkg.id}')" class="w-full py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700 text-white font-extrabold text-xs transition flex items-center justify-center gap-2 shadow-sm cursor-pointer">
          <span>Ön Görüşme ve Bilgi Al</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    `).join('');
  }

  renderLearningModes() {
    const container = document.getElementById('learning-modes-grid');
    if (!container) return;

    container.innerHTML = LEARNING_MODES.map(mode => {
      const isInactive = mode.available === false;
      return `
      <div class="p-6 rounded-3xl ${isInactive ? 'bg-slate-50/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 opacity-60' : 'bg-white dark:bg-slate-900 border border-amber-100 dark:border-slate-800 card-soft-shadow hover:shadow-lg'} transition relative overflow-hidden flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-2xl ${isInactive ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'} flex items-center justify-center">
              <i data-lucide="${mode.icon}" class="w-6 h-6"></i>
            </div>
            ${isInactive ? `
              <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                ${mode.badge || 'İnaktif'}
              </span>
            ` : ''}
          </div>
          <h4 class="text-base font-bold ${isInactive ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-white'} mb-1.5">${sanitizeText(mode.title)}</h4>
          <p class="text-xs ${isInactive ? 'text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400'} leading-relaxed">${sanitizeText(mode.description)}</p>
        </div>
      </div>
    `;
    }).join('');
  }

  selectSubjectAndScroll(subjectId) {
    this.selectedSubject = subjectId;
    const radio = document.querySelector(`input[name="wiz-subject"][value="${subjectId}"]`);
    if (radio) radio.checked = true;

    this.updateRecommendationPreview();

    const wizard = document.getElementById('booking-wizard-section');
    if (wizard) {
      wizard.scrollIntoView({ behavior: 'smooth' });
    }
  }

  setupWizardOptions() {
    // Populate grade selector
    const gradeSelect = document.getElementById('wiz-grade');
    if (gradeSelect) {
      gradeSelect.innerHTML = GRADE_LEVELS.map(g => `
        <option value="${g.id}" ${g.id === this.selectedGrade ? 'selected' : ''}>
          ${g.name}
        </option>
      `).join('');
    }

    // Populate mode selector
    const modeSelect = document.getElementById('wiz-mode');
    if (modeSelect) {
      modeSelect.innerHTML = LEARNING_MODES.map(m => `
        <option value="${m.id}" ${m.id === this.selectedMode ? 'selected' : ''} ${m.available === false ? 'disabled class="text-slate-400 bg-slate-100 dark:bg-slate-800 dark:text-slate-500"' : ''}>
          ${m.title} ${m.available === false ? '(Şu Anda İnaktif / Kontenjan Dolu)' : ''}
        </option>
      `).join('');
    }

    // Populate subject radio buttons
    const subjectContainer = document.getElementById('wiz-subject-container');
    if (subjectContainer) {
      subjectContainer.innerHTML = SUBJECT_PACKAGES.map(s => `
        <label class="cursor-pointer">
          <input type="radio" name="wiz-subject" value="${s.id}" class="peer sr-only" ${s.id === this.selectedSubject ? 'checked' : ''}>
          <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 peer-checked:border-teal-600 dark:peer-checked:border-teal-500 peer-checked:bg-teal-50/60 dark:peer-checked:bg-teal-950/40 transition flex items-center justify-between bg-white dark:bg-slate-900">
            <div class="flex items-center gap-2.5">
              <i data-lucide="${s.icon}" class="w-4 h-4 text-teal-700 dark:text-teal-400"></i>
              <span class="text-xs font-bold text-slate-800 dark:text-slate-200">${s.title}</span>
            </div>
            <span class="text-[10px] font-semibold text-slate-400 dark:text-slate-500">${s.durationMin} Dk</span>
          </div>
        </label>
      `).join('');
    }
  }

  updateRecommendationPreview() {
    const previewContainer = document.getElementById('wizard-recommendation-box');
    if (!previewContainer) return;

    const gradeId = document.getElementById('wiz-grade')?.value || this.selectedGrade;
    const subjectRadio = document.querySelector('input[name="wiz-subject"]:checked');
    const subjectId = subjectRadio ? subjectRadio.value : this.selectedSubject;
    const modeSelect = document.getElementById('wiz-mode')?.value || this.selectedMode;

    const grade = GRADE_LEVELS.find(g => g.id === gradeId) || GRADE_LEVELS[1];
    const subject = SUBJECT_PACKAGES.find(s => s.id === subjectId) || SUBJECT_PACKAGES[0];

    let recText = 'Haftada 2 Seans (Önerilen)';
    if (grade.id === 'GRADE_1' && subject.id === 'OKUMA_YAZMA') {
      recText = 'Haftada 2 veya 3 Seans (Okuma-yazma temelini hızla pekiştirmek için)';
    } else if (subject.id === 'ODEV_KOCLUGU') {
      recText = 'Haftada 3 Seans (Düzenli çalışma disiplini yerleştirmek için)';
    }

    previewContainer.innerHTML = `
      <div class="p-4 rounded-2xl bg-teal-50/80 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800/80 text-teal-900 dark:text-teal-200 text-xs flex items-center justify-between">
        <div>
          <span class="font-extrabold block text-teal-950 dark:text-teal-100">Pedagojik Öneri & Seans Planı:</span>
          <span class="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5 block">${recText} • Seans: ${subject.durationMin} Dakika</span>
        </div>
        <div class="text-right">
          <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60">
            Ücretsiz Ön Seviye Tespiti
          </span>
        </div>
      </div>
    `;
    this.setupLucide();
  }

  setupEventListeners() {
    // Changes in wizard inputs
    document.getElementById('wiz-grade')?.addEventListener('change', () => this.updateRecommendationPreview());
    document.getElementById('wiz-mode')?.addEventListener('change', () => this.updateRecommendationPreview());

    document.querySelectorAll('input[name="wiz-subject"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.selectedSubject = e.target.value;
        this.updateRecommendationPreview();
      });
    });

    // Form submission
    const form = document.getElementById('booking-wizard-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmit();
      });
    }
  }

  handleFormSubmit() {
    const studentName = document.getElementById('wiz-student-name')?.value || '';
    const parentName = document.getElementById('wiz-parent-name')?.value || '';
    const parentPhone = document.getElementById('wiz-parent-phone')?.value || '';
    const gradeId = document.getElementById('wiz-grade')?.value || 'GRADE_1';
    const subjectRadio = document.querySelector('input[name="wiz-subject"]:checked');
    const subjectId = subjectRadio ? subjectRadio.value : 'OKUMA_YAZMA';
    const modeId = document.getElementById('wiz-mode')?.value || 'ONE_ON_ONE';
    const notes = document.getElementById('wiz-notes')?.value || '';

    try {
      const bookingData = processLessonBooking({
        studentName,
        parentName,
        parentPhone,
        gradeId,
        subjectId,
        modeId,
        notes
      });

      const url = buildTeacherWhatsAppUrl(bookingData);
      window.open(url, '_blank');
    } catch (err) {
      alert(err.message);
    }
  }

  setupMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('mobile-menu-close');
    const backdrop = document.getElementById('mobile-menu-backdrop');

    if (!toggleBtn || !menu) return;

    const openMenu = () => {
      menu.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      this.setupLucide();
    };

    const closeMenu = () => {
      menu.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    };

    toggleBtn.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', closeMenu);
    backdrop?.addEventListener('click', closeMenu);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        closeMenu();
      }
    });

    // Close on clicking any anchor inside the mobile menu
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }
}

window.teacherApp = new TeacherApp();
