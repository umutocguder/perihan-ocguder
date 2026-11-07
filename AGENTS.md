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
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */
```

### Rule C: Mandatory Automated Testing (Rule 8)
- Zero untested code. Every core module (curriculum data, booking calculations, WhatsApp lead message generator) must have 100% passing tests.
- Runner: `node --test 'tests/**/*.test.js'`.

### Rule D: Vercel Clean Domain & Auto Git CI/CD (Rule 10)
- Clean production domain: `perihan-ocguder.11hopem.com`.
- Connected to GitHub `main` branch with auto deployment on commit.

### Rule E: Security & Legal Compliance (Rule 11)
- KVKK Aydınlatma Metni (`legal/kvkk.html`).
- Gizlilik Politikası (`legal/gizlilik.html`).
- Yasal & Pedagojik Bilgilendirme (`legal/yasal-bilgilendirme.html`).
- Strict CSP, X-Frame-Options, X-Content-Type-Options headers in `vercel.json`.

---

## Git Branch Model — `master` = production, `dev` = UAT  (MANDATORY)

Set by Umut on 2026-10-15. **This overrides any earlier branch or tagging
instruction in this file**, including "auto-bump and tag on every push".

| Branch | Meaning | Rule |
|---|---|---|
| `master` | **Production** — what is live / shipped right now | Never commit directly. Only released code is merged in. |
| `dev` | **UAT** — where development happens; always ahead of or equal to `master` | All work lands here. |

The branch name `main` is not used.

**The agent manages branch switching, commits, merges and tags itself — it does
not ask Umut which branch to work on.**

1. A code change is requested → if on `master`, **switch to `dev` immediately**.
   The change and the commit go to `dev`.
2. Builds and packages are produced from `dev`.
3. The moment it goes live — App Store approval, Vercel production, delivery to
   the client — merge `dev` into `master`.
4. Tag on `master`: `v<version>` (e.g. `v1.0`, `v1.1`). **A tag is only ever
   created for a version that actually shipped.** Never tag on every push.
5. Development continues on `dev`. After the merge, `dev` and `master` are equal.

If a merge conflict appears, stop and tell Umut — do not resolve it alone.

Full rule: `/Users/umut/ai-context/kurallar/git-dal-modeli-master-dev.md`
