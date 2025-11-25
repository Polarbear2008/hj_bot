#!/bin/bash

# HJ Family Agency Bot - Quick Deploy Script

echo "🚀 HJ Family Agency Bot - Deployment"
echo "====================================="
echo ""

# Check if vercel is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Vercel CLI not found. Installing..."
    npm install -g vercel
fi

echo "✅ Vercel CLI ready"
echo ""

# Deploy
echo "🚀 Deploying to Vercel..."
echo ""
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📋 Next steps:"
echo "1. Copy your Vercel URL from above"
echo "2. Update WEBHOOK_DOMAIN in .env with your Vercel URL"
echo "3. Set webhook with this command:"
echo ""
echo "   curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/setWebhook?url=YOUR_VERCEL_URL/api/webhook'"
echo ""
echo "4. Test your bot on Telegram!"
echo ""
