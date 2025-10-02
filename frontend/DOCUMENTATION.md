# Gift NIFTY Tracker - Frontend Documentation

## 📋 Overview

Modern, responsive web application built with Next.js 14 that displays real-time Gift NIFTY (SGX NIFTY) futures data. Features auto-refresh, professional dark theme UI, smooth animations, and Google Analytics tracking.

## 🏗️ Architecture

### Technology Stack
- **Framework**: Next.js 14.2.5 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11
- **Icons**: Lucide React 0.395
- **Analytics**: Google Analytics 4
- **Deployment**: Vercel

### Key Features
- ✅ Real-time data display (auto-refresh every 30 seconds)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Professional dark theme UI
- ✅ Smooth animations and transitions
- ✅ Error handling with user-friendly messages
- ✅ Loading states and skeletons
- ✅ Google Analytics 4 tracking
- ✅ SEO optimized with metadata
- ✅ Custom domain support (giftnifty.club)

---

## 📁 Project Structure

```
frontend/
├── src/
│   └── app/
│       ├── layout.tsx           # Root layout with GA tracking
│       ├── page.tsx             # Main page component
│       ├── globals.css          # Global styles & Tailwind
│       └── favicon.ico          # Site favicon
├── public/                      # Static assets
├── .env.local                   # Environment variables (local)
├── .gitignore                   # Git ignore rules
├── next.config.mjs             # Next.js configuration
├── package.json                # Dependencies & scripts
├── tailwind.config.ts          # Tailwind CSS config
├── tsconfig.json               # TypeScript config
├── postcss.config.mjs          # PostCSS config
└── DOCUMENTATION.md            # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18.x or higher
- npm or yarn
- Git

### Local Development

1. **Navigate to frontend folder**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=https://giftnifty-api-a5969e1ad6d6.herokuapp.com
```

4. **Run development server**
```bash
npm run dev
```

Open browser at: `http://localhost:3000`

---

## 📦 Dependencies

### Core Dependencies
```json
{
  "next": "14.2.5",              // React framework
  "react": "^18",                // UI library
  "react-dom": "^18",            // React DOM renderer
  "framer-motion": "^11.3.2",    // Animations
  "lucide-react": "^0.395.0"     // Icon library
}
```

### Dev Dependencies
```json
{
  "typescript": "^5",            // TypeScript support
  "tailwindcss": "^3.4.1",      // Utility-first CSS
  "postcss": "^8",              // CSS processing
  "eslint": "^8",               // Code linting
  "@types/node": "^20",         // Node.js types
  "@types/react": "^18",        // React types
  "@types/react-dom": "^18"     // React DOM types
}
```

---

## 🎨 Components

### Layout Component (`layout.tsx`)

Root layout for all pages with metadata and Google Analytics.

**Key Features:**
- SEO metadata (title, description, keywords)
- Google Analytics 4 tracking
- Font configuration (Inter)
- Global styles import

**Metadata:**
```typescript
export const metadata: Metadata = {
  title: "Gift NIFTY Tracker",
  description: "Real-time Gift NIFTY (SGX NIFTY) futures tracker...",
  keywords: "Gift NIFTY, SGX NIFTY, NIFTY futures...",
  openGraph: { /* Social sharing */ },
  twitter: { /* Twitter card */ }
}
```

**Google Analytics:**
```typescript
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-YYVQ0EC6B6"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-YYVQ0EC6B6');
  `}
</Script>
```

---

### Main Page Component (`page.tsx`)

Displays Gift NIFTY data with auto-refresh functionality.

#### State Management

```typescript
const [niftyData, setNiftyData] = useState<NiftyData | null>(null);
const [loading, setLoading] = useState<boolean>(true);
const [error, setError] = useState<string | null>(null);
const [lastRefresh, setLastRefresh] = useState<string>("");
```

#### Data Interface

```typescript
interface NiftyData {
  openDateTime: string;      // "2025-10-01 15:30:00 IST"
  openValue: number;         // 24959.0
  highAfterClose: number;    // 25017.5
  lowAfterClose: number;     // 24945.5
  cmp: number;               // 24976.5
  change: number;            // 17.5
  changePercent: number;     // 0.07
  lastUpdated: string;       // "2025-10-01 20:49:37 IST"
}
```

#### API Call Function

```typescript
const fetchData = useCallback(async () => {
  try {
    const response = await fetch(`${API_URL}/api/nifty`);
    const result = await response.json();
    
    if (result.success) {
      setNiftyData(result.data);
      setError(null);
    } else {
      setError(result.error || "Failed to fetch data");
    }
  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
    setLastRefresh(new Date().toLocaleTimeString());
  }
}, []);
```

#### Auto-Refresh Logic

```typescript
useEffect(() => {
  fetchData(); // Initial fetch
  const interval = setInterval(fetchData, 30000); // Every 30 seconds
  return () => clearInterval(interval); // Cleanup
}, [fetchData]);
```

#### UI Structure

```
Main Container
├── Header Section
│   ├── TrendingUp Icon
│   ├── Title
│   └── Subtitle
├── Error State (if error)
├── Loading State (if loading)
└── Data Display (if success)
    ├── Last Updated Info
    ├── Metrics Grid
    │   ├── Open Value Card
    │   ├── High Card
    │   ├── Low Card
    │   ├── CMP Card
    │   └── Change Card
    └── Auto-refresh Notice
```

---

## 🎯 Key Features

### 1. Auto-Refresh
- Fetches data every 30 seconds
- Displays last refresh time
- Continues refreshing even when tab is inactive

### 2. Responsive Design

**Breakpoints:**
- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

**Tailwind Classes:**
```typescript
"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
```

### 3. Animations

**Framer Motion Variants:**

**Container Animation:**
```typescript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};
```

**Item Animation:**
```typescript
const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};
```

### 4. Color Coding

**Positive Change:**
- Background: `bg-green-500/20`
- Border: `border-green-500/50`
- Text: `text-green-400`

**Negative Change:**
- Background: `bg-red-500/20`
- Border: `border-red-500/50`
- Text: `text-red-400`

**Neutral:**
- Background: `bg-gray-800/50`
- Border: `border-gray-700`

---

## 🎨 Styling

### Global Styles (`globals.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #0a0a0a;      /* Dark background */
  --foreground: #ededed;      /* Light text */
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: Inter, sans-serif;
}
```

### Tailwind Configuration (`tailwind.config.ts`)

```typescript
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
```

### Design System

**Colors:**
- Background: `#0a0a0a` (near black)
- Cards: `bg-gray-800/50` (semi-transparent gray)
- Borders: `border-gray-700` (medium gray)
- Text Primary: `text-white`
- Text Secondary: `text-gray-400`
- Accent: `text-blue-400`

**Typography:**
- Font Family: Inter (Google Font)
- Headings: Bold, larger sizes
- Body: Regular weight, comfortable reading size

**Spacing:**
- Container Padding: `px-4` to `px-6`
- Card Padding: `p-6`
- Grid Gap: `gap-6`

---

## 🔧 Configuration Files

### Environment Variables (`.env.local`)

```env
# Backend API URL
NEXT_PUBLIC_API_URL=https://giftnifty-api-a5969e1ad6d6.herokuapp.com
```

**Note:** `NEXT_PUBLIC_` prefix required for client-side access!

### Next.js Config (`next.config.mjs`)

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {};

export default nextConfig;
```

### TypeScript Config (`tsconfig.json`)

Key settings:
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "strict": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 📊 Google Analytics Integration

### Tracking ID
**Property ID**: `G-YYVQ0EC6B6`

### Implementation

**1. Script Loading (in `layout.tsx`):**
```typescript
import Script from 'next/script';

<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-YYVQ0EC6B6"
  strategy="afterInteractive"
/>
```

**2. Analytics Configuration:**
```typescript
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-YYVQ0EC6B6');
  `}
</Script>
```

### What's Tracked
- Page views
- User sessions
- Traffic sources
- Device information
- Geographic data
- User engagement metrics

### View Analytics
Dashboard: https://analytics.google.com/  
Property: G-YYVQ0EC6B6

---

## 🚀 Deployment to Vercel

### Prerequisites
- Vercel account
- Vercel CLI installed: `npm i -g vercel`

### Step 1: Login
```bash
vercel login
```

### Step 2: Deploy from Frontend Directory
```bash
cd frontend
vercel
```

Follow prompts:
- Set up and deploy? Yes
- Which scope? Your account
- Link to existing project? No
- Project name: `giftniftyfinal`
- Directory: `./`
- Override settings? No

### Step 3: Set Environment Variable
```bash
vercel env add NEXT_PUBLIC_API_URL
```
Enter value: `https://giftnifty-api-a5969e1ad6d6.herokuapp.com`

Select environments:
- [x] Production
- [x] Preview
- [x] Development

### Step 4: Deploy to Production
```bash
vercel --prod
```

### Step 5: Add Custom Domain
```bash
vercel domains add giftnifty.club
```

Configure DNS:
- Type: A Record
- Name: @
- Value: 76.76.21.21

OR

- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com

---

## 🌐 Live URLs

### Production
- **Primary**: https://giftnifty.club
- **Vercel URL**: https://giftniftyfinal.vercel.app

### Vercel Dashboard
- Project: https://vercel.com/your-username/giftniftyfinal
- Settings: https://vercel.com/your-username/giftniftyfinal/settings

---

## 🧪 Testing

### Local Testing
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

### Manual Testing Checklist
- [ ] Data loads on page open
- [ ] Auto-refresh works (every 30s)
- [ ] Positive change shows green
- [ ] Negative change shows red
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Error states display correctly
- [ ] Loading states show properly
- [ ] Last refresh time updates
- [ ] Google Analytics fires pageview

### Browser Testing
Test on:
- Chrome/Edge (Chromium)
- Firefox
- Safari (Mac/iOS)
- Mobile browsers

---

## 🔍 Troubleshooting

### Issue: API not connecting

**Symptoms:** "Failed to fetch data" error

**Checks:**
1. Verify `.env.local` exists with correct API URL
2. Restart dev server after env changes
3. Check browser console for CORS errors
4. Test API directly: `curl https://giftnifty-api-a5969e1ad6d6.herokuapp.com/api/nifty`

**Solution:**
```bash
# Verify environment variable
echo $env:NEXT_PUBLIC_API_URL  # PowerShell
echo $NEXT_PUBLIC_API_URL      # Bash

# Restart dev server
npm run dev
```

---

### Issue: Auto-refresh not working

**Symptoms:** Data doesn't update after 30 seconds

**Cause:** Interval cleanup issue

**Solution:**
- Check browser console for errors
- Verify useEffect cleanup function runs
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

### Issue: Animations not smooth

**Cause:** Framer Motion not installed or conflicts

**Solution:**
```bash
npm install framer-motion@latest
npm run dev
```

---

### Issue: TypeScript errors

**Common Errors:**
- "Property does not exist on type"
- "Type '...' is not assignable to type '...'"

**Solution:**
```bash
# Check types
npx tsc --noEmit

# Clear cache
rm -rf .next
npm run dev
```

---

### Issue: Vercel deployment fails

**Cause:** Build errors or environment variables missing

**Solution:**
```bash
# Test build locally
npm run build

# Check Vercel logs
vercel logs

# Verify environment variables
vercel env ls
```

---

## 📱 Responsive Design

### Mobile (< 640px)
```css
/* Single column layout */
grid-cols-1
px-4              /* Reduced padding */
text-3xl          /* Smaller heading */
```

### Tablet (640px - 1024px)
```css
/* Two column layout */
sm:grid-cols-2
sm:px-5           /* Medium padding */
sm:text-4xl       /* Medium heading */
```

### Desktop (> 1024px)
```css
/* Three column layout */
lg:grid-cols-3
lg:px-6           /* Full padding */
lg:text-5xl       /* Large heading */
```

---

## ⚡ Performance Optimization

### Current Optimizations
1. **Next.js Image Optimization** (if images added)
2. **Automatic Code Splitting** (Next.js App Router)
3. **Server Components** (reduces client JS)
4. **Font Optimization** (next/font)
5. **Minification** (production builds)

### Recommended Additions
```typescript
// Lazy load components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});

// Memoize expensive calculations
const memoizedValue = useMemo(() => {
  return expensiveOperation(data);
}, [data]);

// Debounce API calls
const debouncedFetch = debounce(fetchData, 500);
```

---

## 🔐 Security

### Current Setup
- Environment variables for API URL
- HTTPS enforced on Vercel
- No sensitive data in client code
- CORS handled by backend

### Best Practices
1. Never commit `.env.local` to Git
2. Use `NEXT_PUBLIC_` prefix only for client-exposed vars
3. Keep API keys server-side only
4. Sanitize user inputs (if form added)
5. Implement Content Security Policy

### Content Security Policy (Future)
```typescript
// next.config.mjs
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;",
          },
        ],
      },
    ];
  },
};
```

---

## 🎓 Learning Resources

### Next.js Documentation
- **App Router**: https://nextjs.org/docs/app
- **Routing**: https://nextjs.org/docs/app/building-your-application/routing
- **Data Fetching**: https://nextjs.org/docs/app/building-your-application/data-fetching

### React Documentation
- **Hooks**: https://react.dev/reference/react
- **useEffect**: https://react.dev/reference/react/useEffect
- **useState**: https://react.dev/reference/react/useState

### Tailwind CSS
- **Documentation**: https://tailwindcss.com/docs
- **Playground**: https://play.tailwindcss.com/

### Framer Motion
- **Documentation**: https://www.framer.com/motion/
- **Examples**: https://www.framer.com/motion/examples/

### TypeScript
- **Handbook**: https://www.typescriptlang.org/docs/handbook/intro.html
- **React with TypeScript**: https://react-typescript-cheatsheet.netlify.app/

---

## 🔄 Update & Redeploy

### Development Changes
```bash
# 1. Make changes to code
# 2. Test locally
npm run dev

# 3. Build to verify
npm run build

# 4. Commit changes
git add .
git commit -m "Your change description"

# 5. Deploy to Vercel
vercel --prod
```

### Quick Deploy
```bash
# Deploy from frontend folder
cd frontend
vercel --prod
```

---

## 💡 Future Enhancements

### UI/UX Improvements
- [ ] Dark/Light mode toggle
- [ ] Chart visualization (candlestick, line)
- [ ] Historical data view
- [ ] Price alerts configuration
- [ ] Sound notifications
- [ ] PWA support (offline access)
- [ ] Multi-language support

### Features
- [ ] Bank NIFTY display
- [ ] Multiple timeframes
- [ ] Technical indicators
- [ ] News feed integration
- [ ] User authentication
- [ ] Watchlist functionality
- [ ] Export data to CSV/Excel

### Analytics
- [ ] Custom event tracking
- [ ] User interaction metrics
- [ ] A/B testing setup
- [ ] Performance monitoring

---

## 📊 Project Scripts

```json
{
  "scripts": {
    "dev": "next dev",              // Development server
    "build": "next build",          // Production build
    "start": "next start",          // Start production server
    "lint": "next lint"             // Run ESLint
  }
}
```

### Custom Scripts (Add to package.json)
```json
{
  "scripts": {
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "clean": "rm -rf .next out"
  }
}
```

---

## 🐛 Common Errors

### Hydration Errors
**Error:** "Text content does not match server-rendered HTML"

**Solution:** Use `suppressHydrationWarning` or ensure server/client render same content

### Module Not Found
**Error:** "Cannot find module '@/...'"

**Solution:** Check `tsconfig.json` paths configuration

### Environment Variable Undefined
**Error:** `process.env.NEXT_PUBLIC_API_URL` is undefined

**Solution:**
1. Restart dev server
2. Verify `.env.local` exists
3. Check variable has `NEXT_PUBLIC_` prefix

---

## 📞 Support & Maintenance

### Vercel Project
- **Name**: giftniftyfinal
- **URL**: https://giftnifty.club
- **Dashboard**: https://vercel.com/dashboard

### Useful Commands
```bash
# View deployments
vercel list

# View logs
vercel logs

# View environment variables
vercel env ls

# Remove deployment
vercel remove [deployment-url]

# Link to project
vercel link
```

---

## 📝 Notes

### Important Considerations
1. **Auto-refresh**: 30 seconds (can adjust in code)
2. **API dependency**: Requires backend API to be running
3. **Data source**: Displays data from backend API
4. **Browser support**: Modern browsers (last 2 versions)
5. **Mobile-first**: Designed for mobile, scales up to desktop

### Performance Tips
- Use `next/image` for images (adds later)
- Implement lazy loading for heavy components
- Consider React Server Components for static content
- Use `key` prop correctly in lists
- Avoid excessive re-renders

---

## 📜 License

This project is for educational and informational purposes only.

**Disclaimer**: Not financial advice. Market data may have delays. Use at your own risk.

---

**Last Updated**: October 1, 2025  
**Version**: 1.0  
**Framework**: Next.js 14.2.5  
**Deployment**: Vercel  
**Domain**: giftnifty.club
