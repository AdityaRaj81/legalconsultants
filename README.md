# ⚖️ Arun & Aditya Legal Consultancy

> **Justice delivered with Technology** - Barh's First Tech-Enabled Legal Firm

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0080?style=for-the-badge)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Design Philosophy](#-design-philosophy)
- [Key Sections](#-key-sections)
- [Customization](#-customization)
- [Deployment](#-deployment)
- [Documentation](#-documentation)
- [License](#-license)

---

## 🎯 Overview

A modern, responsive landing page for **Arun and Aditya Legal Consultancy** that bridges traditional advocacy with cutting-edge legal technology. The website features a unique **"Digital Legal Document"** aesthetic, combining the authority of classic legal papers with the efficiency of modern web design.

### Live Demo
🌐 **Local Development**: http://localhost:3000  
🚀 **Production**: `arunlegalconsultants.in` (pending deployment)

---

## ✨ Features

### 🎨 Design & UX
- ✅ **Digital Legal Document Aesthetic** - Paper-like background with typewriter fonts
- ✅ **Typewriter Animation** - Dynamic hero text switching between "Tradition" and "Technology"
- ✅ **Glassmorphism Header** - Modern sticky navigation with backdrop blur
- ✅ **Red Stamp Badges** - Interactive rotating stamp effects on profile cards
- ✅ **Smooth Animations** - Framer Motion for scroll-triggered and hover effects
- ✅ **Paper Grain Texture** - Subtle SVG background pattern

### 📱 Responsive Design
- ✅ **Mobile-First Approach** - Optimized for all screen sizes
- ✅ **Hamburger Menu** - Clean mobile navigation
- ✅ **Touch-Friendly** - Large tap targets for mobile users
- ✅ **Adaptive Typography** - Font sizes scale with viewport

### ♿ Accessibility
- ✅ **Semantic HTML5** - Proper document structure
- ✅ **High Contrast** - WCAG compliant color ratios
- ✅ **Keyboard Navigation** - Full keyboard support
- ✅ **Screen Reader Friendly** - Descriptive labels and ARIA attributes

### 🔍 SEO Optimized
- ✅ **Meta Tags** - Comprehensive metadata for search engines
- ✅ **Open Graph** - Social media sharing optimization
- ✅ **Structured Data** - Ready for schema markup
- ✅ **Fast Loading** - Next.js 14 performance optimizations

### ⚡ Performance
- ✅ **Code Splitting** - Automatic by Next.js
- ✅ **Font Optimization** - Google Fonts with display swap
- ✅ **Lazy Loading** - Components load on scroll
- ✅ **Minimal Bundle Size** - Only essential JavaScript

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.1.6 | React framework with App Router |
| **React** | 19.2.3 | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **Framer Motion** | 12.33.0 | Animation library |
| **Lucide React** | 0.563.0 | Icon components |
| **Google Fonts** | - | Courier Prime & Space Mono |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/arunlegalconsultants.git
   cd arunlegalconsultants.in
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

### Run Linter

```bash
npm run lint
```

---

## 📁 Project Structure

```
arunlegalconsultants.in/
├── 📂 app/
│   ├── 📄 layout.tsx          # Root layout with fonts & SEO
│   ├── 📄 page.tsx            # Main landing page
│   ├── 📄 globals.css         # Global styles & custom classes
│   └── 📄 favicon.ico         # Site icon
│
├── 📂 public/                 # Static assets (future images)
│
├── 📄 tailwind.config.ts      # Tailwind theme customization
├── 📄 tsconfig.json           # TypeScript configuration
├── 📄 next.config.ts          # Next.js configuration
├── 📄 postcss.config.mjs      # PostCSS configuration
├── 📄 package.json            # Dependencies
│
├── 📄 README.md               # This file
├── 📄 PROJECT_OVERVIEW.md     # Detailed documentation
└── 📄 DEPLOYMENT_GUIDE.md     # Deployment instructions
```

---

## 🎨 Design Philosophy

### The "Digital Legal Document" Aesthetic

The website is designed to resemble a freshly typed legal affidavit, blending **traditional authority** with **modern technology**.

#### Color Palette

```css
Background:     #F9F7F1  /* Warm Off-White (Legal Paper) */
Primary Text:   #1A1A1A  /* Deep Ink Black */
Accent/CTA:     #C41E3A  /* Legal Stamp Red */
Borders:        #2C3E50  /* Navy Blue */
Hover State:    #E5E5E5  /* Darker Paper */
```

#### Typography

- **Headings**: **Courier Prime** (700) - Typewriter-style monospace
- **Body**: **Space Mono** (400) - Clean, readable monospace

#### Visual Elements

- Double-line borders (like identification papers)
- Red circular stamp badges
- Paper grain SVG texture
- Glassmorphic header
- Sharp corners (no rounded edges for document feel)

---

## 🗂️ Key Sections

### 1. Header (Sticky Navigation)
- Logo: "A & A LEGAL" with scale icon
- Links: Home, About, Services, Contact
- CTA: "Book Appointment" button
- Mobile hamburger menu

### 2. Hero Section
- **Typewriter Effect**: Switches between "Tradition" ↔ "Technology"
- Tagline: "Barh's First Tech-Enabled Legal Firm"
- Founders: Adv. Arun Kumar & Er. Aditya Raj
- Dual CTAs

### 3. Legacy & Future (About Us)
Two profile cards:

**The Legacy** - Adv. Arun Kumar
- 30+ years civil court experience
- Symbol of Trust & Integrity
- "TRUSTED" stamp badge

**The Innovation** - Er. Aditya Raj
- Software Engineer & Cyber Law Expert
- Symbol of Modernity
- "MODERN" stamp badge

### 4. Services Grid (2×2)
1. **Civil Litigation** - Property, contracts, disputes
2. **Cyber Crime Defense** - Online fraud, IT Act violations
3. **Property Registration** - Documentation, verification
4. **Digital Evidence Analysis** - Forensic analysis

*Hover Effect*: Red stamp icon appears

### 5. Features (Why Choose Us?)
1. **SMS Case Updates** - Never miss court dates
2. **Digital Document Vault** - Secure cloud storage
3. **Transparent Billing** - Automated invoices

### 6. Contact CTA
- Prominent call-to-action
- Encourages consultation booking

### 7. Footer
- Brand identity
- Contact info (Civil Court Barh, Patna)
- Quick links
- Copyright notice

---

## 🎛️ Customization

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  paper: "#YOUR_COLOR",    // Background
  ink: "#YOUR_COLOR",      // Text
  stamp: "#YOUR_COLOR",    // CTAs/Accents
  navy: "#YOUR_COLOR",     // Borders
}
```

### Update Fonts

Edit `app/layout.tsx`:

```typescript
import { Your_Font } from "next/font/google";

const yourFont = Your_Font({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-your-font',
});
```

### Modify Typewriter Text

Edit `app/page.tsx`:

```typescript
const texts = ['Word1', 'Word2', 'Word3'];
```

### Add Contact Information

**IMPORTANT**: Update these before deployment:

In `app/page.tsx`:
- **Phone Number** (line ~455): Replace `+91 XXXXX XXXXX`
- **Email**: Already set to `contact@arunlegalconsultants.in`
- **Address**: Already set to "Civil Court Barh, Patna, Bihar"

---

## 🚀 Deployment

### Quick Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Deploy with one click

### Other Options
- **Netlify**: Similar to Vercel
- **Self-Hosted**: VPS with PM2 + Nginx

📖 **Full Guide**: See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 📚 Documentation

- **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** - Comprehensive technical documentation
- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Step-by-step deployment instructions

---

## 🔒 Pre-Deployment Checklist

- [ ] Update phone number in footer
- [ ] Verify email is active
- [ ] Test on mobile devices
- [ ] Run `npm run build` successfully
- [ ] Check all links work
- [ ] Review content for accuracy

---

## 📈 Performance Metrics

Target scores (Lighthouse):

- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

---

## 🤝 Contributing

This is a private project for Arun & Aditya Legal Consultancy.

---

## 📄 License

© 2026 Arun & Aditya Legal Consultancy. All rights reserved.

---

## 📞 Contact

**Arun & Aditya Legal Consultancy**

📍 Civil Court Barh, Patna, Bihar  
📧 contact@arunlegalconsultants.in  
📱 +91 XXXXX XXXXX

---

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing framework
- **Vercel** - For seamless deployment platform
- **Tailwind Labs** - For the utility-first CSS framework
- **Framer** - For the powerful animation library

---

<div align="center">

**Built with ❤️ for Justice**

*Designed to blend the authority of traditional legal practice with the efficiency of modern technology.*

⚖️ **Tradition meets Technology** ⚖️

</div>
