# Premier Schools Exhibition - Landing Page

A premium, pixel-perfect, responsive, and fully accessible (WCAG 2.2 AA compliant) landing page for the **Premier Schools Exhibition**, built using semantic HTML5, custom CSS (BEM naming convention), and vanilla JavaScript.

---

## 🎨 Visual Previews

### 1. Elite Campus Showcase
![Premier Boarding School Campus](assets/hero-1.jpg)

### 2. Academic & Curriculum Comparison
![Academic Excellence Library](assets/hero-2.jpg)

### 3. One-on-One Admissions Counseling
![Admissions Exhibition Hall](assets/hero-3.jpg)

---

## 🚀 Key Features

*   **Dual-Axis Hero Slider**: A split-screen showcase transitioning text horizontally and images vertically. Fully supports mouse-hover pause, keyboard arrow keys, an autoplay toggle button, and dual-axis touch-swipe gestures (up/down/left/right).
*   **Continuous Logo Marquee**: Alternating double-row school logo marquee (left-to-right and right-to-left) that pauses scrolling on hover or keyboard focus to comply with WCAG scrolling standards.
*   **Choose the School (Responsive Hybrid)**: Adaptive component displaying a neat 4-card grid on desktop, converting into an elegant, native scroll-snap touch slider with pagination indicators on mobile.
*   **Exhibition Highlights Carousel**: Touch-drag slider supporting dynamic card page calculations, touch momentum snapping, and consistent-height flex cards.
*   **Lead Capture Form**: Interactive registration pass generator featuring native field validations, custom email pattern matches, Indian mobile verification (10 digits), and live announcer accessibility notifications (`aria-live`).

---

## ♿ Accessibility Compliance (WCAG 2.2 AA)

*   **Keyboard Operability**: Full page traversal using `Tab` keys, featuring highly visible custom gold focus rings (`*:focus-visible`) and a skip-to-content shortcut.
*   **Screen Reader Friendly**: Rich semantic HTML elements coupled with descriptive ARIA attributes (`role="group"`, `aria-roledescription`, `aria-live`).
*   **Animations Check**: Respects user browser preferences by completely disabling marquees, sliding transitions, and autoplays when `@media (prefers-reduced-motion: reduce)` is active.

---

## 🛠️ Technology Stack

*   **Markup**: Semantic HTML5
*   **Styling**: Vanilla CSS3 (Custom design system variables, BEM naming, mobile-first design)
*   **Interactivity**: Vanilla ES6 JavaScript (No external framework dependencies)

---

## 💻 How to Run Locally

### Option A: Open directly
Double-click on the `index.html` file in your file explorer to open it in any web browser.

### Option B: Local python server (Recommended)
1. Open your terminal inside the directory:
   ```bash
   cd premier-schools-exhibition
   ```
2. Start the local server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to: **`http://localhost:8000`**
