# Gift NIFTY Frontend

Modern, professional Next.js frontend for Gift NIFTY futures tracker.

## Features

- 🎨 Modern UI with Tailwind CSS
- ✨ Smooth animations with Framer Motion
- 🌙 Dark theme optimized
- 📱 Fully responsive design
- 🔄 Auto-refresh every 30 seconds
- 📊 Real-time market data display

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Install Dependencies

```bash
npm install
```

### Set Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=https://your-heroku-app.herokuapp.com
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Vercel Dashboard

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variable: `NEXT_PUBLIC_API_URL`
4. Deploy!

### Custom Domain (giftnifty.club)

1. Go to Vercel Project Settings → Domains
2. Add: `giftnifty.club` and `www.giftnifty.club`
3. Update DNS records at your domain registrar:
   - Type: `A` Record, Name: `@`, Value: `76.76.21.21`
   - Type: `CNAME`, Name: `www`, Value: `cname.vercel-dns.com`

## Project Structure

```
frontend/
├── src/
│   └── app/
│       ├── layout.tsx        # Root layout
│       ├── page.tsx          # Main page
│       └── globals.css       # Global styles
├── public/                   # Static files
├── next.config.js           # Next.js config
├── tailwind.config.ts       # Tailwind config
└── package.json
```

## API Integration

Fetches data from Flask backend:

```typescript
GET /api/nifty
```

Response format in `page.tsx` interface.
