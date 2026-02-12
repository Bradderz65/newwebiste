# Nexus Solutions - Business Website

A production-ready, sophisticated business website built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Dark theme with gradient accents, glass morphism effects, and smooth animations
- **Responsive**: Fully optimized for mobile, tablet, and desktop devices
- **Performance**: Static export for fast loading and optimal SEO
- **Accessibility**: WCAG compliant with proper semantic HTML and ARIA labels
- **Sections**:
  - Hero with animated background and stats
  - Services showcase
  - About section with company values
  - Features grid
  - Testimonials carousel
  - Contact form with validation
  - Footer with newsletter signup

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter (body), Playfair Display (headings)

## Quick Start

### Option 1: View Pre-built Site
The static site is already built in the `dist/` folder. Simply open `dist/index.html` in a browser or serve it with any static file server:

```bash
# Using Python 3
python3 -m http.server 3000 --directory dist

# Using Node.js npx
npx serve dist
```

### Option 2: Run Development Server
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Option 3: One-Click Launch Script
```bash
./launch.sh
```

This interactive script lets you choose between:
- Development server (hot reload)
- Production build + start
- Build only
- Export static site

## Build Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Build static export
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── components/     # Page sections
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Features.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── layout.tsx      # Root layout with fonts
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── lib/
│   └── utils.ts        # Utility functions
public/                 # Static assets (if any)
dist/                   # Build output (static export)
```

## Customization

### Colors
Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --primary: #6366f1;    /* Indigo */
  --accent: #8b5cf6;     /* Purple */
  --background: #0a0a0f; /* Dark background */
}
```

### Content
Update text content in each component file under `src/app/components/`.

### Fonts
The site uses Google Fonts (Inter and Playfair Display) loaded via Next.js font optimization. Edit in `src/app/layout.tsx`.

## Deployment

The `dist/` folder contains a completely static website that can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting provider

Simply upload the contents of the `dist/` folder to your hosting platform.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use this template for your own projects.

---

Built with ❤️ by Nexus Solutions
