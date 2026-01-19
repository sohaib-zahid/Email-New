# AI Animation States Email Application

A modern, animated email application built with Next.js, React, and Framer Motion, featuring AI-powered email composition, analysis, and management capabilities.

## Features

- 🎨 **Beautiful Animations**: Multiple animation states (analyze, think, connect, intense, deep, transfer)
- 🤖 **AI-Powered Features**:
  - Smart email composition with tone control
  - Email analysis and sentiment detection
  - Smart reply generation
  - Email summarization
  - Text improvement and grammar checking
- ⌨️ **Keyboard Shortcuts**: Fast navigation and actions
- 🎤 **Voice Commands**: Voice-controlled navigation and actions
- 📱 **Responsive Design**: Works on desktop and mobile
- 🎯 **AI Agents Panel**: 28+ AI agents for email management, campaigns, productivity, and analysis
- 🌙 **Theme Support**: Dark/light mode ready

## Prerequisites

- Node.js 18+ (or use the version specified in `.nvmrc` if present)
- pnpm (or npm/yarn)
- OpenAI API key (for AI features)

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

Or using npm:
```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

**Get your OpenAI API key:**
1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Create a new API key
4. Copy and paste it into `.env.local`

### 3. Run the Development Server

```bash
pnpm dev
```

Or using npm:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server (after building)
- `pnpm lint` - Run ESLint

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── ai/           # AI endpoints (compose, analyze, summarize, etc.)
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── ...               # Feature components
├── lib/                   # Utility functions
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Keyboard Shortcuts

- `Cmd/Ctrl + K` - Open command palette
- `Cmd/Ctrl + A` - Open AI copilot
- `Cmd/Ctrl + V` - Start voice command
- `?` - Show keyboard shortcuts help

## AI Features

The application includes several AI-powered features accessible through the API routes:

- **Compose** (`/api/ai/compose`) - Generate emails with different tones
- **Analyze** (`/api/ai/analyze`) - Analyze email sentiment, priority, and extract key points
- **Smart Reply** (`/api/ai/smart-reply`) - Generate contextual replies
- **Summarize** (`/api/ai/summarize`) - Create concise email summaries
- **Improve** (`/api/ai/improve`) - Improve, rephrase, or fix grammar in emails

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Vercel AI SDK** - AI integration
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icons

## Troubleshooting

### API Key Issues

If AI features aren't working:
1. Verify your `.env.local` file exists and contains `OPENAI_API_KEY`
2. Make sure the API key is valid and has credits
3. Restart the development server after adding/changing the API key

### Build Errors

If you encounter build errors:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
pnpm install
```

### Port Already in Use

If port 3000 is already in use:
```bash
# Use a different port
pnpm dev -- -p 3001
```

## License

This project is private and proprietary.

## Support

For issues or questions, please check the codebase or create an issue in your repository.
