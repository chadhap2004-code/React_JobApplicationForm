# Multi-Step Job Application Form 📋

A polished multi-step form built with React featuring real-time validation,
progress tracking, and a review screen before final submission.

**Live Demo:** http://localhost:5173/  
**Built as part of:** 30 Days of React — Day 7

---

## Features

- 4-step form flow — Personal Info → Role Details → Cover Note → Review
- Animated progress bar showing current step visually
- Field-level validation before moving to the next step
- Error messages appear per field — not just on submit
- Checkbox-based multi-skill selection
- Textarea with live character counter (300 char limit)
- Review screen showing all entered data before submission
- Success screen with confirmation message after submit
- Single `handleChange` function handles all input fields
- Clean component separation — one file per step

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| CSS | Styling — no external UI library |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/job-application-form.git

# Navigate into the project
cd job-application-form

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---


