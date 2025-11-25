#!/bin/bash

# HJ Family Agency Bot - Development Setup Script

echo "🤖 HJ Family Agency Bot - Development Setup"
echo "==========================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "📝 Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo ""
    echo "⚠️  Please edit .env and add your credentials:"
    echo "   - BOT_TOKEN (from @BotFather)"
    echo "   - ADMIN_IDS (your Telegram user ID)"
    echo "   - SUPABASE_URL"
    echo "   - SUPABASE_ANON_KEY"
    echo "   - SUPABASE_SERVICE_ROLE_KEY"
    echo ""
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

# Load environment variables
source .env

# Check required variables
if [ -z "$BOT_TOKEN" ]; then
    echo "❌ BOT_TOKEN is not set in .env"
    exit 1
fi

if [ -z "$ADMIN_IDS" ]; then
    echo "⚠️  Warning: ADMIN_IDS is not set. Admin features will be unavailable."
fi

if [ -z "$SUPABASE_URL" ] || [ -z "$SUPABASE_ANON_KEY" ]; then
    echo "❌ Supabase credentials are not set in .env"
    exit 1
fi

echo "✅ Environment variables loaded"
echo ""
echo "🚀 Starting bot in development mode..."
echo "   Mode: Polling (local development)"
echo "   Press Ctrl+C to stop"
echo ""

# Run the bot
node src/bot/index.js
