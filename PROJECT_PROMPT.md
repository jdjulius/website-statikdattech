# DogmaCode - Website Architecture & Development Prompt

## 🎯 Project Overview

**Project Name**: DogmaCode - Professional Web Development Agency  
**Type**: Corporate Website  
**Target**: B2B (Emprendedores y Startups)  
**Technology Stack**: React + TypeScript + Vite + Tailwind CSS  
**Purpose**: Lead generation and service showcase for web development agency

## 🚀 Tech Stack & Dependencies

### Core Technologies
```json
{
  "runtime": "React 18.3.1",
  "language": "TypeScript 5.6.3",
  "bundler": "Vite 6.3.5",
  "styling": "Tailwind CSS 3.4.17 + tailwindcss-animate",
  "routing": "React Router DOM 7.6.3",
  "email": "@emailjs/browser 4.4.1",
  "analytics": "gtag 1.0.1"
}
```

### Development Tools
```json
{
  "linting": "Biome 1.9.4",
  "formatting": "Prettier 3.5.3 + prettier-plugin-tailwindcss",
  "css-processing": "PostCSS 8.5.3 + Autoprefixer 10.4.21"
}
```

### Commands & Scripts
```json
{
  "dev": "vite --host 0.0.0.0",
  "build": "tsc -b && vite build --outDir dist",
  "lint": "bunx biome lint --write && bunx tsc --noEmit",
  "format": "bunx biome format --write",
  "preview": "vite preview"
}
```

## 📐 Project Architecture

### Directory Structure
```
src/
├── components/sections/          # 36 reusable UI components
├── pages/                       # 11 main application routes
├── services/                    # Email service integration
├── utils/                       # Analytics utilities
└── main application files
```

### Component Organization (32 Active Components)

#### 🧭 Navigation & Layout (3)
- `Navigation.tsx` - Main navigation bar
- `Footer.tsx` - Site footer
- `WhatsAppButton.tsx` - Floating WhatsApp CTA

#### 🎬 Hero/Banner Sections (3)
- `HeroSection.tsx` - Home page hero
- `HeroBannerEmprendedores.tsx` - Entrepreneurs hero
- `SobreNosotrosBanner.tsx` - About page banner

#### 📋 Content Sections (6)
- `SobreNosotros.tsx` - Company overview
- `Servicios.tsx` - Service grid display
- `NuestroProceso.tsx` - Work process timeline
- `Beneficios.tsx` - General benefits
- `BeneficiosEmprendedores.tsx` - Entrepreneur-specific benefits
- `NuestroImpacto.tsx` - Metrics and achievements

#### 💰 Plans & Services (4)
- `Planes.tsx` - Service plans comparison
- `PlanEmprendedores.tsx` - Entrepreneur-specific plan
- `CaracteristicasPaginasWeb.tsx` - Web development features
- `PaginasWebTodoIncluido.tsx` - All-inclusive services

#### 🎨 Portfolio (2)
- `Portafolio.tsx` - Main portfolio grid (14 verified projects)
- `PortfolioShowcase.tsx` - Enhanced portfolio display

#### 💬 Testimonials (3)
- `Testimonios.tsx` - Full testimonials section
- `TestimoniosCompactos.tsx` - Compact testimonials
- `TestimoniosEmprendedores.tsx` - Entrepreneur testimonials

#### 📞 Contact Forms (3)
- `Contacto.tsx` - Main contact form
- `ContactoBanner.tsx` - Contact CTA banner
- `ContactoEmprendedores.tsx` - Entrepreneur contact form

#### 💻 Technology Showcase (5)
- `Tecnologias.tsx` - Tech stack grid
- `TechnologyAtScale.tsx` - Scalability focus
- `OnePlatformSection.tsx` - Unified platform presentation
- `PerformLineUnequaled.tsx` - Performance highlights
- `MarketingCompliance.tsx` - Marketing compliance features

#### 🏢 Marketing & Company (6)
- `MarketingADN.tsx` / `MarketingADN2.tsx` - Marketing DNA sections
- `MisionVision.tsx` - Mission & vision
- `Partners.tsx` - Technology partners
- `WhyWorkingWithUs.tsx` - Company advantages
- `CTAContacto.tsx` - Call-to-action component

## 🌐 Page Structure & Routing

### Route Configuration (11 Pages)
```typescript
const routes = [
  { path: "/", component: "Home" },
  { path: "/nosotros", component: "NosotrosPage" },
  { path: "/tecnologia", component: "TecnologiaPage" },
  { path: "/portafolio", component: "PortafolioPage" },
  { path: "/planes", component: "PlanesPage" },
  { path: "/emprendedores", component: "EmprendedoresPage" },
  { path: "/soporte", component: "SoportePage" },
  { path: "/contacto", component: "ContactoPage" },
  { path: "/terminos", component: "TerminosPage" },
  { path: "/privacidad", component: "PrivacidadPage" },
  { path: "/cookies", component: "CookiesPage" }
];
```

### Page Component Usage Distribution
- **Home** (17 components) - Full showcase page
- **Nosotros** (8 components) - Company information
- **Tecnologia** (10 components) - Technical capabilities
- **Emprendedores** (5 components) - Entrepreneur-focused
- **Contacto** (2 components) - Contact forms
- **Portafolio** (1 component) - Project showcase
- **Planes** (1 component) - Service plans
- **Soporte** (0 components) - Support content (embedded)

## 🎨 Design System & Styling

### Tailwind Configuration
```javascript
// Custom color system with CSS variables
colors: {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  background: "hsl(var(--background))",
  foreground: "hsl(var(--foreground))",
  // Extended color palette with semantic naming
}

// Custom animations
keyframes: {
  "accordion-down": { /* smooth expand */ },
  "accordion-up": { /* smooth collapse */ }
}
```

### Brand Colors
- **Primary Green**: `#25a86b` / `#10b981`
- **Dark Gray**: `#2f3240`
- **Light Backgrounds**: Gradient combinations
- **Accent Colors**: Semantic HSL variables

### UI Patterns
- **Cards**: Rounded corners with shadows
- **Buttons**: Rounded-full with hover animations
- **Animations**: Tailwind-animate + custom keyframes
- **Typography**: Responsive text scaling
- **Spacing**: Consistent padding/margin system

## 📊 Key Features & Functionality

### 🎯 Portfolio System (14 Verified Projects)
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  client?: string;
  results?: {
    metric: string;
    value: string;
  }[];
  url: string; // All projects have live URLs
}
```

**Industries Covered:**
- Health & Wellness (3 projects)
- Fitness & Sports (2 projects)
- Education & Culture (2 projects)
- Business & Enterprise (2 projects)
- E-commerce & Retail (2 projects)
- Art & Creativity (1 project)
- Hospitality (1 project)
- Testing & QA (1 project)

### 📧 Email Integration
- **EmailJS** integration for contact forms
- **Formspree** as backup service
- Form validation with TypeScript interfaces
- Success/error message handling

### 📈 Analytics & Tracking
- **Google Analytics 4** integration
- Page view tracking with `gtag`
- Form submission tracking
- Custom event tracking capabilities

### 📱 Responsive Design
- **Mobile-first** approach
- **Tailwind breakpoints**: sm, md, lg, xl, 2xl
- **Touch-friendly** interfaces
- **Performance optimized** for mobile

## 🔧 Development Configuration

### Vite Configuration
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: false,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: { manualChunks: undefined }
    }
  },
  base: '/'
});
```

### TypeScript Configuration
- **Strict mode** enabled
- **ES2020** target
- **DOM libraries** included
- **Path mapping** for clean imports

### Code Quality Tools
- **Biome** for linting and formatting
- **Prettier** with Tailwind plugin
- **TypeScript** strict type checking
- **Git hooks** for pre-commit validation

## 📋 Component Interface Standards

### Form Components
```typescript
interface ContactFormProps {
  formData: ContactFormData;
  isSubmitting: boolean;
  submitMessage: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
}

interface ContactFormData {
  nombre: string;
  email: string;
  telefono: string;
  tipoPlan: string;
  mensaje: string;
}
```

### Section Components
```typescript
interface SectionProps {
  className?: string;
  children?: React.ReactNode;
}

// Most components are function components with minimal props
const ComponentName: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  return (
    <section className="py-20 bg-white">
      {/* Component content */}
    </section>
  );
};
```

## 🚀 Performance & SEO

### Build Optimization
- **Code splitting** with React.lazy (if needed)
- **Asset optimization** through Vite
- **Tree shaking** for unused code
- **CSS purging** with Tailwind

### SEO Features
- **React Router** for SPA routing
- **Google Analytics** integration
- **Meta tags** management
- **Structured content** for search engines

## 🛠️ Deployment Configuration

### Netlify Configuration
```toml
# netlify.toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Public Assets
- `public/_redirects` - SPA routing support
- `public/web.config` - IIS configuration
- `public/portafolio/` - Portfolio images

## 📝 Content Strategy

### Service Categories
1. **Web Development** - Custom websites and applications
2. **E-commerce** - Online stores and marketplaces
3. **Mobile Apps** - Cross-platform mobile solutions
4. **Digital Marketing** - SEO, analytics, and growth

### Target Personas
1. **Emprendedores** - Startup founders needing web presence
2. **Small Businesses** - Local businesses going digital
3. **Enterprises** - Large companies needing custom solutions

### Value Propositions
- **All-inclusive packages** - Complete web solutions
- **Verified portfolio** - 14 live project examples
- **Industry expertise** - 8+ different sectors
- **Performance focus** - Speed and conversion optimization

## 🎯 Business Model

### Service Tiers
1. **Basic Plan** - Landing pages and simple sites
2. **Professional Plan** - Full websites with CMS
3. **Enterprise Plan** - Custom applications and integrations
4. **Emprendedor Plan** - Special pricing for startups

### Lead Generation Flow
1. **Traffic Sources** - SEO, referrals, direct
2. **Landing Pages** - Service-specific pages
3. **Contact Forms** - Multiple contact points
4. **Follow-up** - Email and WhatsApp integration

This architectural blueprint provides the complete foundation for replicating or extending the DogmaCode website structure, ensuring consistent development patterns and optimal user experience.