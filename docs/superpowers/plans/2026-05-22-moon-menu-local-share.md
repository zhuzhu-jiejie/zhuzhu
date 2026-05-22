# Moon Menu Local Share Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-only WeChat mini program that lets someone pick dishes and send a menu plus shopping list without paid backend infrastructure.

**Architecture:** Use focused CommonJS modules for dish data, menu logic, import parsing, and storage. Pages consume those modules and keep rendering/state concerns inside page files.

**Tech Stack:** WeChat Mini Program WXML/WXSS/JavaScript, local storage, canvas, Node built-in tests.

---

### Task 1: Core Menu Logic

**Files:**
- Create: `utils/menu.js`
- Create: `utils/importer.js`
- Create: `data/dishes.js`
- Create: `tests/menu.test.js`

- [x] Write failing tests for aggregation, random meal generation, text export, and text import.
- [x] Run `node --test tests/menu.test.js` and verify it fails because modules are missing.
- [ ] Implement the modules with the smallest useful API.
- [ ] Run `node --test tests/menu.test.js` and verify it passes.

### Task 2: Mini Program Shell

**Files:**
- Create: `app.js`
- Create: `app.json`
- Create: `app.wxss`
- Create: `sitemap.json`
- Create: `utils/storage.js`

- [ ] Configure four pages: menu, today, random, add.
- [ ] Initialize local menu storage.
- [ ] Add global warm visual tokens.

### Task 3: Menu Browsing And Ordering

**Files:**
- Create: `pages/index/index.js`
- Create: `pages/index/index.wxml`
- Create: `pages/index/index.wxss`

- [ ] Render category tabs and dish cards.
- [ ] Support add-to-today action.
- [ ] Show ingredients, seasonings, and method preview.

### Task 4: Today Menu, Shopping List, And Sharing

**Files:**
- Create: `pages/today/today.js`
- Create: `pages/today/today.wxml`
- Create: `pages/today/today.wxss`

- [ ] Render selected dishes and notes.
- [ ] Render aggregated shopping list.
- [ ] Copy text export to clipboard.
- [ ] Draw receipt-style canvas image and save/share it.

### Task 5: Random Meal

**Files:**
- Create: `pages/random/random.js`
- Create: `pages/random/random.wxml`
- Create: `pages/random/random.wxss`

- [ ] Generate a balanced meal from available categories.
- [ ] Let the user refresh or add generated meal to today.

### Task 6: Add Custom Dish

**Files:**
- Create: `pages/add/add.js`
- Create: `pages/add/add.wxml`
- Create: `pages/add/add.wxss`

- [ ] Parse pasted text into dish fields.
- [ ] Let the user attach image/video reference paths.
- [ ] Save custom dishes locally.

### Task 7: Verification

**Files:**
- Modify: none unless checks reveal issues.

- [ ] Run `node --test tests/menu.test.js`.
- [ ] Check project file tree.
- [ ] Confirm `project.config.json` keeps AppID `wx11846f42349b5395`.

