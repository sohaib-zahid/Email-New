# Quick Setup Guide

## Step 1: Install Dependencies

```bash
pnpm install
```

## Step 2: Create Environment File

Create a `.env.local` file in the root directory with your OpenAI API key:

```bash
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env.local
```

Or manually create `.env.local` and add:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

**Get your OpenAI API key:**
- Visit: https://platform.openai.com/api-keys
- Sign in or create an account
- Create a new API key
- Copy and paste it into `.env.local`

## Step 3: Run the Project

```bash
pnpm dev
```

The application will be available at: http://localhost:3000

## Troubleshooting

### If AI features don't work:
1. Make sure `.env.local` exists in the root directory
2. Verify your API key is correct
3. Restart the dev server after adding/changing the API key

### If you get build errors:
```bash
rm -rf .next node_modules
pnpm install
pnpm dev
```
