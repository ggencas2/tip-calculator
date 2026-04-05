# Tip Calculator

A clean, dark-themed tip calculator built with React.
Split bills easily — calculate tip per person and total per person instantly.

## Live Demo
[View it live](https://ggencas2.github.io/tip-calculator)

## Screenshot
![Tip Calculator screenshot](screenshot.png)

## Features
- Enter bill amount with € prefix
- Select tip percentage from preset buttons (10% / 15% / 20% / 25%)
- Custom tip percentage input for any value
- Enter number of people to split between
- Real-time results — tip per person and total per person
- Secondary totals — total tip and total bill
- Input validation — people can't go below 1
- Reset button clears all inputs back to defaults
- Currency formatted for Dutch locale (€ 24,50)

## Tech stack
- React 18 — function components, useState hook
- Vite — development server and build tool
- CSS3 — dark theme, CSS Grid for tip buttons, flexbox layout

## What I learned building this
- Deriving calculated values from props instead of storing them in state —
  tip amount, total, and per-person values are all calculated in the component,
  never stored as separate state variables
- `Intl.NumberFormat` for professional currency formatting with locale support
- Lifting state up — App owns all state, child components receive props
  and call onChange to update the parent
- Conditional class names — `tip === option ? 'active' : ''` to highlight
  the selected tip button
- `Math.max(1, value)` to prevent invalid input (0 or negative people)
- `&&` shorthand conditional rendering for the error message
- CSS Grid `repeat(3, 1fr)` for the tip button layout
- Controlled inputs — React owns every input value via state

## Challenges
- Mixing preset tip buttons with a custom input — solved by having both
  call the same `onChange` handler with a number value, keeping one source of truth
- Preventing division by zero when people = 0 — solved with a ternary:
  `people > 0 ? tipAmount / people : 0`
- Number formatting — inputs store values as strings but calculations need numbers,
  solved by wrapping with `Number()` before arithmetic

## Component structure
```
App.jsx                 ← owns all state (bill, tip, people)
├── BillInput           ← number input for the bill amount
├── TipSelector         ← preset buttons + custom input for tip %
├── PeopleInput         ← number input for splitting
└── ResultCard          ← derives and displays all calculated results
```

## How to run it locally
1. Clone the repo:
   ```bash
   git clone https://github.com/ggencas2/tip-calculator.git
   ```
2. Install dependencies:
   ```bash
   cd tip-calculator
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173`
