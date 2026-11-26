# 🌟 Moon Star Automobile

<p align="center">
  <strong>Moon Star Trading Company</strong>
  <br />
  Automotive Spare Parts & Safety Solutions
  <br />
  Dammam, Saudi Arabia 🇸🇦
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular 22" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/SCSS-Styling-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS" />
  <img src="https://img.shields.io/badge/Responsive-Design-22C55E?style=for-the-badge" alt="Responsive Design" />
</p>

---

## 📖 About the Project

**Moon Star Automobile** is a modern, responsive corporate website developed for **Moon Star Trading Company**, based in Dammam, Saudi Arabia.

The website presents the company's automotive spare parts, vehicle makes, safety products, branch information and contact details through a clean and professional user interface.

Built with Angular and TypeScript, the application focuses on responsive design, maintainable components and JSON-based content management.

It supports both English and Arabic, including right-to-left (RTL) layout support.

## ✨ Features

- 🌐 **Bilingual Support** – English and Arabic languages.
- ↔️ **RTL Layout** – Arabic right-to-left support.
- 🎨 **Modern UI/UX** – Professional navy and orange design.
- 🌓 **Theme Switching** – Light and dark themes.
- 📱 **Responsive Design** – Desktop, tablet and mobile support.
- 🚗 **Auto Spare Parts** – Browse automotive spare parts and categories.
- 🏷️ **Vehicle Makes** – Display supported vehicle brands.
- 🦺 **Safety Items** – Dedicated safety products section.
- 📍 **Branches** – Company branch information.
- 🔎 **Search Overlay** – Search across website content.
- 💬 **WhatsApp Integration** – Direct customer enquiries.
- 📞 **Quick Contact** – Click-to-call and email functionality.
- 📂 **JSON Content Management** – Manage website content through structured JSON files.
- 🧩 **Reusable Components** – Shared navbar, footer and search components.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Angular 22 | Frontend framework |
| TypeScript | Application development |
| HTML5 | Website structure |
| SCSS | Component styling |
| Tailwind CSS v4 | Utility-first CSS |
| JSON | Content management |
| Angular Router | Application navigation |
| Angular Signals / RxJS | Reactive functionality |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
moon-star-automobile/
│
├── public/
│   ├── data/
│   │   ├── auto-parts.json
│   │   ├── branches.json
│   │   ├── contact.json
│   │   ├── home.json
│   │   ├── safety-items.json
│   │   ├── site.json
│   │   └── vehicle-makes.json
│   │
│   ├── images/
│   │   ├── brands/
│   │   ├── vehicle-makes/
│   │   │   ├── fuso-truck.png
│   │   │   ├── isuzu-truck.png
│   │   │   ├── mazda-car.png
│   │   │   └── mitsubishi-pickup.png
│   │   │
│   │   ├── automotive-hero.png
│   │   ├── logo.png
│   │   └── safety-items.png
│   │
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── services/
│   │   │   │   ├── content.service.ts
│   │   │   │   ├── language.service.ts
│   │   │   │   ├── search.service.ts
│   │   │   │   └── theme.service.ts
│   │   │   │
│   │   │   ├── contact.ts
│   │   │   └── storage.ts
│   │   │
│   │   ├── pages/
│   │   │   ├── auto-spare-parts/
│   │   │   │   ├── auto-spare-parts.html
│   │   │   │   ├── auto-spare-parts.scss
│   │   │   │   ├── auto-spare-parts.spec.ts
│   │   │   │   └── auto-spare-parts.ts
│   │   │   │
│   │   │   ├── branches/
│   │   │   │   ├── branches.html
│   │   │   │   ├── branches.scss
│   │   │   │   ├── branches.spec.ts
│   │   │   │   └── branches.ts
│   │   │   │
│   │   │   ├── contact/
│   │   │   │   ├── contact.html
│   │   │   │   ├── contact.scss
│   │   │   │   ├── contact.spec.ts
│   │   │   │   └── contact.ts
│   │   │   │
│   │   │   ├── home/
│   │   │   │   ├── home.html
│   │   │   │   ├── home.scss
│   │   │   │   ├── home.spec.ts
│   │   │   │   └── home.ts
│   │   │   │
│   │   │   ├── not-found/
│   │   │   │   ├── not-found.html
│   │   │   │   ├── not-found.scss
│   │   │   │   ├── not-found.spec.ts
│   │   │   │   └── not-found.ts
│   │   │   │
│   │   │   ├── safety-items/
│   │   │   │   ├── safety-items.html
│   │   │   │   ├── safety-items.scss
│   │   │   │   ├── safety-items.spec.ts
│   │   │   │   └── safety-items.ts
│   │   │   │
│   │   │   └── vehicle-makes/
│   │   │       ├── vehicle-makes.html
│   │   │       ├── vehicle-makes.scss
│   │   │       ├── vehicle-makes.spec.ts
│   │   │       └── vehicle-makes.ts
│   │   │
│   │   ├── shared/
│   │   │   ├── footer/
│   │   │   │   ├── footer.html
│   │   │   │   ├── footer.scss
│   │   │   │   ├── footer.spec.ts
│   │   │   │   └── footer.ts
│   │   │   │
│   │   │   ├── navbar/
│   │   │   │   ├── navbar.html
│   │   │   │   ├── navbar.scss
│   │   │   │   ├── navbar.spec.ts
│   │   │   │   └── navbar.ts
│   │   │   │
│   │   │   └── search-overlay/
│   │   │       ├── search-overlay.html
│   │   │       ├── search-overlay.scss
│   │   │       ├── search-overlay.spec.ts
│   │   │       └── search-overlay.ts
│   │   │
│   │   ├── app.config.ts
│   │   ├── app.html
│   │   ├── app.routes.ts
│   │   ├── app.scss
│   │   ├── app.spec.ts
│   │   └── app.ts
│   │
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── .editorconfig
├── .gitignore
├── .postcssrc.json
├── .prettierrc
├── angular.json
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.spec.json
```

## 🗂️ Content Management

Website content is maintained using JSON files inside `public/data/`.

| File | Description |
|---|---|
| `site.json` | Company details, navigation and shared website content |
| `home.json` | Homepage content |
| `auto-parts.json` | Automotive spare parts information |
| `vehicle-makes.json` | Vehicle brands and related content |
| `safety-items.json` | Safety products information |
| `branches.json` | Branch information |
| `contact.json` | Contact page content |

This structure makes it easier to update website content without changing component templates.

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (compatible with your Angular CLI version)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/moon-star-automobile.git
```

### 2. Navigate to the Project

```bash
cd moon-star-automobile
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
ng serve
```

### 5. Open the Website

Visit:

```text
http://localhost:4200/
```

The development server automatically reloads when source files are updated.

## 🌍 Language Support

| Language | Layout Direction |
|---|---|
| English | Left-to-Right (LTR) |
| Arabic | Right-to-Left (RTL) |

Language-specific website content is maintained in `site.json` and the respective page JSON files.

## 🎨 Design Identity

The website uses a consistent corporate design system.

| Design Element | Style |
|---|---|
| Primary Colour | Navy Blue |
| Accent Colour | Orange |
| Background | Light and Dark |
| Typography | Modern and readable |
| Layout | Responsive |
| Icons | SVG / icon library |
| Language | English and Arabic |

## 📞 Company Information

**Moon Star Trading Company**

📍 Dammam, Saudi Arabia

📱 **Phone:** +966 57 055 3126

📧 **Email:** moonstardammam@gmail.com

💬 **WhatsApp:** [Chat with Moon Star](https://wa.me/966570553126)

## 🔄 Git Workflow

To update the repository after making changes:

```bash
# Check changes
git status

# Stage files
git add .

# Commit changes
git commit -m "Update website design and functionality"

# Push changes
git push
```

## 🚧 Future Enhancements

- [ ] Advanced product filtering and search.
- [ ] Individual product detail pages.
- [ ] Product enquiry management.
- [ ] Admin dashboard for content management.
- [ ] Improved SEO and performance.
- [ ] Additional branch and business information.

## 📄 License

This project is developed for **Moon Star Trading Company**.

Company branding, business information and related assets belong to their respective owners. Reproduction or redistribution requires appropriate permission.

---

<p align="center">
  <strong>MOON STAR TRADING COMPANY</strong>
  <br />
  <em>Quality Products. Reliable Service.</em>
  <br /><br />
  Developed with ❤️ using Angular and TypeScript.
</p>