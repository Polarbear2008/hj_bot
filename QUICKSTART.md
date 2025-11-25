# Quick Start Guide

Get your HJ Family Agency bot running in 5 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` and add:
- Your Telegram bot token from [@BotFather](https://t.me/botfather)
- Your Supabase credentials
- Your Telegram user ID as admin

### 3. Set Up Database
1. Go to [Supabase](https://supabase.com)
2. Create a new project
3. Run the SQL from `database/schema.sql` in the SQL Editor

### 4. Run Locally (Development)
```bash
npm run bot:dev
```

Your bot is now running! Open Telegram and send `/start` to your bot.

## 🚀 Deploy to Production

### Quick Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

Then set your webhook:
```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=<YOUR_VERCEL_URL>/api/webhook
```

## 📝 Get Your Telegram User ID

1. Open [@userinfobot](https://t.me/userinfobot) on Telegram
2. Start the bot
3. Copy your user ID
4. Add it to `ADMIN_IDS` in `.env`

## ✅ Test Your Bot

Send these commands to your bot:
- `/start` - See the main menu
- `/help` - Get help
- `/leads` - View leads (admin only)
- `/export` - Export CSV (admin only)

## 🎯 Next Steps

- Customize service types in `src/bot/config.js`
- Update messages and branding
- Add your agency logo
- Configure webhook for production

## 📚 Full Documentation

- [README.md](README.md) - Complete documentation
- [DEPLOYMENT.md](DEPLOYMENT.md) - Detailed deployment guide

## 🆘 Need Help?

Check the troubleshooting section in [DEPLOYMENT.md](DEPLOYMENT.md)

---

**That's it! Your bot is ready to accept bookings! 🎉**
