# BuildCraft - Real Estate & Construction Company Website

A modern, responsive marketing website for a real estate and construction company. This is a sample/template website showcasing premium design, smooth animations, and glassmorphism effects.

## 🏗️ About

BuildCraft is a sample marketing website designed for real estate and construction companies. It features a contemporary design with:

- **Modern UI/UX** - Clean, professional interface with glassmorphism effects
- **Smooth Animations** - Engaging animations and transitions throughout
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Brand Colors** - Blue, white, and golden color scheme

## ✨ Features

- **Hero Section** - Eye-catching landing section with parallax effects and floating cards
- **Services Showcase** - Display construction and real estate services with animated cards
- **Project Gallery** - Showcase completed projects and portfolio
- **Properties Listing** - Feature available properties for sale or rent
- **Testimonials** - Client reviews and feedback section
- **Statistics** - Display company achievements and metrics
- **Contact Forms** - Booking and contact functionality
- **Cross-Page Navigation** - Smooth scrolling to sections from any page

## 🎨 Design Features

- **Glassmorphism UI** - Modern glass-like transparent elements
- **Gradient Accents** - Beautiful blue and golden gradients
- **Animated Particles** - Floating particles and orbs for depth
- **Hover Effects** - Interactive elements with smooth transitions
- **Parallax Scrolling** - Mouse-tracking parallax effects
- **Responsive Navigation** - Mobile-friendly menu with animations

## 🚀 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Icons** - Beautiful icon library
- **shadcn/ui** - High-quality UI components

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd buildcraft-website
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
├── app/                    # Next.js app directory
│   ├── booking/           # Booking page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── sections/          # Page sections
│   │   ├── hero-section.tsx
│   │   ├── services-section.tsx
│   │   ├── projects-gallery-section.tsx
│   │   ├── properties-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── stats-section.tsx
│   │   └── cta-section.tsx
│   ├── ui/                # UI components (shadcn/ui)
│   ├── header.tsx         # Navigation header
│   ├── footer.tsx         # Footer component
│   └── whatsapp-button.tsx
├── public/                # Static assets
│   ├── hero-bg.jpg
│   ├── project-*.jpg
│   └── property-*.jpg
└── lib/                   # Utility functions
```

## 🎯 Use Cases

This template is perfect for:

- **Construction Companies** - Showcase projects and services
- **Real Estate Agencies** - Display properties and listings
- **Architecture Firms** - Present portfolio and expertise
- **Property Developers** - Market new developments
- **Renovation Services** - Highlight transformation projects

## 🎨 Customization

### Brand Colors

Update the color scheme in `app/globals.css`:

```css
:root {
  --primary: oklch(0.45 0.15 254); /* Blue */
  --accent: oklch(0.55 0.12 254);  /* Accent blue */
  /* Add your golden color variables */
}
```

### Content

- Update company information in components
- Replace placeholder images in `/public` folder
- Modify service offerings in `services-section.tsx`
- Update project gallery in `projects-gallery-section.tsx`

### Styling

- Glassmorphism effects: `.glass-premium`, `.glass-card-premium`
- Animations: Defined in `globals.css`
- Responsive breakpoints: Tailwind default (sm, md, lg, xl)

## 📱 Pages

- **Home** (`/`) - Main landing page with all sections
- **Booking** (`/booking`) - Consultation booking form
- **Contact** (`/contact`) - Contact information and form

## 🔧 Configuration

### Navigation

Navigation items are configured in `components/header.tsx`:

```typescript
const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Properties', href: '#properties' },
  { label: 'About', href: '#about' },
];
```

## 🌟 Key Components

### Hero Section
- Parallax background with mouse tracking
- Animated gradient text
- Floating glassmorphism cards
- Call-to-action buttons

### Services Section
- Grid layout with animated cards
- Icon-based service display
- Gradient accents per service
- Hover effects and transitions

### CTA Section
- Animated gradient background
- Glassmorphism container
- Feature highlights
- Dual call-to-action buttons

## 📄 License

This is a sample/template project for demonstration purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs.

## 📞 Support

For questions or support, please contact through the website's contact form.

---

**Note:** This is a sample marketing website template. Replace all placeholder content, images, and information with your actual company details before deploying to production.
