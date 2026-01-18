# Call It Life - Social Network for Authentic Vulnerability

A premium social networking app that connects people through authentic vulnerability rather than perfection.

## Features

- **Life Map Onboarding**: Select Dark Matters and Light Matters to build your authentic profile
- **Smart Matching**: Connect with people based on shared experiences and values
- **8-Trophy Accolade System**: Earn recognition for meaningful interactions
- **Premium Glossy UI**: Deep navy backgrounds with purple-to-blue-to-cyan gradients
- **Supabase Integration**: Real authentication and data persistence
- **Responsive Design**: Optimized for mobile and desktop

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Backend**: Supabase (Auth + Database)
- **Deployment**: Vercel
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Environment Variables

Create a `.env` file:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

## Deployment to Vercel

1. Push your code to GitHub (see GIT_SAFE_WORKFLOW.md if you encounter issues)
2. Go to vercel.com/new
3. Import your GitHub repository
4. Framework Preset: **Vite**
5. Build Command: `rm -rf node_modules/.vite && npm run build`
6. Add Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
7. Deploy!

## Important Notes

### Git & Unicode Issues

If you experience issues committing to Git or uploading to other AI editors:

1. **Read** `GIT_SAFE_WORKFLOW.md` - Git configuration for safe commits
2. **Read** `EMOJI_REMOVAL_GUIDE.md` - Remove all Unicode emoji characters

### Storage Modes

The app supports three storage modes (configurable in Settings > Developer):

- **localStorage** (default): Browser-only storage
- **Supabase**: Real backend with auth
- **Hybrid**: Supabase with localStorage fallback

## Project Structure

```
/
├── components/          # React components (31 main + 17 onboarding + 45 UI)
├── data/               # Data models, mock data, matching algorithm
├── hooks/              # Custom React hooks
├── imports/            # Figma assets (35 trophies/icons)
├── styles/             # Global CSS and Tailwind config
├── supabase/           # Supabase functions and utilities
├── utils/              # Helper functions (auth, storage, client)
├── App.tsx             # Main application component
├── main.tsx            # React entry point
└── index.html          # HTML template
```

## Features Deep Dive

### Life Map Onboarding (17 Screens)

- Welcome screen
- Dark Matters selection (challenges)
- Light Matters selection (joys)
- Why are you here form
- Connection preferences
- Sign up / Login

### 8-Trophy System

1. Wise Owl
2. Unsung Hero
3. Rising Phoenix
4. Hype Master
5. Heart of Gold
6. Idea Machine
7. Laughter Legend
8. Limit Breaker

### Views

- **Discover**: Swipeable feed of potential connections
- **Constellation**: Visual map of matches with filtering
- **Connections**: Your network of connected users
- **Messages**: Chat with voice messaging support
- **Profile**: Your profile with trophies and matters
- **Trophies**: Trophy collection (premium paywall)
- **Settings**: Account, privacy, storage mode, developer tools

## Premium Features ($9.99/month)

- Unlock all trophies immediately
- Advanced filtering in Constellation
- Priority matching algorithm
- Voice message transcription
- Exclusive badges

## Development Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Lint code
```

## Troubleshooting

### Build Fails

```bash
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### Git Commit Fails

See `GIT_SAFE_WORKFLOW.md`

### ZIP Upload Fails

See `EMOJI_REMOVAL_GUIDE.md`

### Supabase Connection Issues

1. Check environment variables
2. Verify Supabase URL and keys
3. Check Settings > Developer > Test Connection
4. See `SUPABASE_SETUP.md` (if exists)

## Contributing

This is a prototype. For production:

1. Replace mock data with real API calls
2. Implement proper error boundaries
3. Add comprehensive testing
4. Set up CI/CD pipeline
5. Add analytics and monitoring

## License

Proprietary - Call It Life Project

---

Built with love for authentic human connection

Version: 0.3.2
