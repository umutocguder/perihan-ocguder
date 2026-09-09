# Perihan Öçgüder Architecture & Development Guidelines

This document sets the mandatory architecture, coding standards, and compliance rules for the **Perihan Öçgüder** primary school tutoring and education web platform.

---

## 1. Project Overview & Educator Identity
- **Educator:** Perihan Öçgüder (31 Yılı Aşkın Uzman İlkokul Öğretmeni)
- **Domain Focus:** Primary school education (grades 1-4), early literacy, foundational mathematics, reading comprehension, BİLSEM preparation, homework coaching.
- **Technology Stack:** Modern HTML5, Tailwind CSS, Lucide Icons, Modular Vanilla JavaScript (ES Modules), Node.js Native Test Runner, Vercel Edge Hosting.
- **Repository:** `umutocguder/perihan-ocguder` (GitHub Private)

---

## 2. Mandatory Rules & Compliance

### Rule A: Code Language (Always English)
- Variable names, functions, classes, data schemas, test assertions, docstrings, and commit messages MUST BE 100% IN ENGLISH.
- UI text, pedagogical content, and parent communications are Turkish.

### Rule B: 11hopem Signature (Rule 9)
All source code files must include the mandatory `Created by 11hopem` header:
```javascript
/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */
```

### Rule C: Mandatory Automated Testing (Rule 8)
- Zero untested code. Every core module (curriculum data, booking calculations, WhatsApp lead message generator) must have 100% passing tests.
- Runner: `node --test 'tests/**/*.test.js'`.

### Rule D: Vercel Clean Domain & Auto Git CI/CD (Rule 10)
- Clean production domain: `perihan-ocguder.vercel.app`.
- Connected to GitHub `main` branch with auto deployment on commit.

### Rule E: Security & Legal Compliance (Rule 11)
- KVKK Aydınlatma Metni (`legal/kvkk.html`).
- Gizlilik Politikası (`legal/gizlilik.html`).
- Yasal & Pedagojik Bilgilendirme (`legal/yasal-bilgilendirme.html`).
- Strict CSP, X-Frame-Options, X-Content-Type-Options headers in `vercel.json`.
