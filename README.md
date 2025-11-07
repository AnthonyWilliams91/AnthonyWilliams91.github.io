# Mount West Watch Co. 🏔️⌚

A modern, production-ready e-commerce website for a premium watch brand built with Next.js 14, TypeScript, and Tailwind CSS.

![Mount West Watch Co.](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop)

## 🎯 Project Overview

Mount West Watch Co. is a direct-to-consumer watch brand specializing in Swiss-made automatic watches designed for adventure. This website features a complete e-commerce experience including product browsing, shopping cart, checkout flow, and brand storytelling.

### Key Features

✅ **Phase 1 Complete** - All core functionality implemented:

- 🏠 **Homepage** - Hero section, featured collections, brand story teaser, newsletter signup
- 🛍️ **Product Collection** - Grid view of all 4 watch models with filtering capabilities
- 📱 **Product Detail Pages** - Dynamic routing, image gallery, specifications, add to cart
- 📖 **About Page** - Brand story, values, craftsmanship details
- 📧 **Contact Page** - Contact form with FAQ section
- 🛒 **Shopping Cart** - Full cart management with quantity controls
- 💳 **Checkout Flow** - Multi-step checkout with Stripe integration ready
- 📦 **Order Confirmation** - Success page with order details
- 🔔 **Newsletter Signup** - Email capture throughout the site
- 📱 **Fully Responsive** - Mobile-first design that works on all devices

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Icons**: React Icons (Feather Icons)
- **Payment**: Stripe (integration ready)
- **Deployment**: Vercel / GitHub Pages ready

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/AnthonyWilliams91/AnthonyWilliams91.github.io.git
   cd AnthonyWilliams91.github.io
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your API keys:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   EMAIL_SERVICE_API_KEY=your_email_service_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Homepage
│   ├── products/            # Product pages
│   │   ├── page.tsx        # Products grid
│   │   └── [id]/page.tsx   # Individual product
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── cart/                # Shopping cart
│   ├── checkout/            # Checkout flow
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── layout/             # Header, Footer
│   ├── product/            # ProductCard
│   ├── cart/               # Cart components
│   └── ui/                 # Reusable UI components
├── lib/                     # Utilities and context
│   └── CartContext.tsx     # Shopping cart state
├── data/                    # Product data
│   └── watches.ts          # Watch collection data
└── types/                   # TypeScript types
    └── index.ts            # Type definitions
```

## 🎨 Design System

### Color Palette

**Forest Green** (Primary)
- Represents nature and mountain landscapes
- Used for CTAs and important elements

**Slate Gray** (Neutral)
- Clean, modern, professional
- Body text and backgrounds

**Copper** (Accent)
- Warm, premium feel
- Highlights and accents

### Typography

- **Font**: Inter (clean, modern sans-serif)
- **Hierarchy**: Clear distinction between headings and body text
- **Readability**: Optimized line heights and spacing

## 💼 Business Details

### Product Information

**4 Watch Models:**

1. **Summit Steel** - $1,450
   - 40mm stainless steel
   - Peak Collection

2. **Ridge Bronze** - $1,575
   - 42mm bronze with patina
   - Peak Collection

3. **Alpine Black** - $1,525
   - 41mm DLC-coated steel
   - Expedition Series

4. **Glacier Blue** - $1,675
   - 40mm titanium
   - Expedition Series

**All watches feature:**
- Swiss Sellita SW200-1 automatic movement
- Sapphire crystal with AR coating
- 5-year international warranty
- Free worldwide shipping
- Pre-order now, ships March 2026

### Payment Methods

Ready to integrate:
- Credit/Debit Cards (Visa, Mastercard, Amex)
- Apple Pay
- PayPal
- Shop Pay
- Klarna (Buy now, pay later)

## 🔐 Stripe Integration

The checkout is configured to work with Stripe. To enable live payments:

1. **Create a Stripe account** at [stripe.com](https://stripe.com)

2. **Get your API keys** from the Stripe Dashboard

3. **Add keys to `.env.local`**:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```

4. **Create Stripe checkout session** (already set up in the code structure)

5. **Test with Stripe test cards**:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`

## 📧 Email Integration

For newsletter and contact forms, integrate with:

- **Mailchimp** - Email marketing
- **SendGrid** - Transactional emails
- **ConvertKit** - Creator-focused email
- **Resend** - Developer-first email API

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

```bash
npm run build
```

### Deploy to Netlify

```bash
npm run build
# Follow Netlify deployment instructions
```

### Static Export (GitHub Pages)

```bash
# Add to next.config.js
output: 'export'

npm run build
# Deploy the 'out' directory
```

## 🗺️ Roadmap

### Phase 1 ✅ (Complete)
- [x] Homepage with hero and collections
- [x] Product pages
- [x] Shopping cart
- [x] Checkout flow
- [x] About and Contact pages
- [x] Mobile responsive design

### Phase 2 (Future)
- [ ] Customer reviews and testimonials
- [ ] Watch strap customizer
- [ ] Size guide and fit tool
- [ ] User account system
- [ ] Order tracking portal
- [ ] Blog for content marketing

### Phase 3 (Growth)
- [ ] Warranty registration
- [ ] Watch care guides
- [ ] Ambassador program
- [ ] Referral system
- [ ] Live chat support
- [ ] AR try-on feature

## 📱 Responsive Design

Fully optimized for:
- 📱 Mobile (320px - 768px)
- 📊 Tablet (768px - 1024px)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting (recommended)

## 📄 License

This project is proprietary and confidential.

## 🤝 Contact

For questions or support:
- Email: contact@mountwestwatch.com
- Website: [mountwestwatch.com](https://mountwestwatch.com)

---

**Built with ❤️ for adventurers who demand precision**

Mount West Watch Co. - *Crafted for the Summit*
