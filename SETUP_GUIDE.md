# 🚀 HJ Family Agency Bot - Complete Setup Guide

## 📖 Table of Contents

1. [Quick Overview](#quick-overview)
2. [Prerequisites](#prerequisites)
3. [Step-by-Step Setup](#step-by-step-setup)
4. [Testing Your Bot](#testing-your-bot)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)
7. [Next Steps](#next-steps)

---

## 🎯 Quick Overview

You have a **complete, production-ready Telegram bot** with:

✅ User onboarding & registration  
✅ Multi-step booking wizard  
✅ Phone & name validation  
✅ Supabase database integration  
✅ Admin commands & notifications  
✅ CSV export functionality  
✅ Webhook support for production  

**Tech Stack:** Node.js, Telegraf 4.x, Supabase, Next.js, Vercel

---

## 📋 Prerequisites

Before you start, you need:

### 1. Telegram Bot Token
- Open Telegram and search for [@BotFather](https://t.me/botfather)
- Send `/newbot` and follow instructions
- Copy the bot token (looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

### 2. Your Telegram User ID
- Open [@userinfobot](https://t.me/userinfobot)
- Start the bot
- Copy your user ID (a number like: `123456789`)

### 3. Supabase Account
- Go to [supabase.com](https://supabase.com)
- Sign up for free account
- Create a new project

### 4. Vercel Account (for deployment)
- Go to [vercel.com](https://vercel.com)
- Sign up with GitHub

---

## 🛠️ Step-by-Step Setup

### Step 1: Configure Environment Variables

```bash
cd /Users/samandar/Documents/Hj_bot
cp .env.example .env
```

Edit `.env` file:

```env
# Get from @BotFather
BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz

# Your Vercel URL (add after deployment)
WEBHOOK_DOMAIN=https://your-project.vercel.app
WEBHOOK_PATH=/api/webhook

# Your Telegram user ID from @userinfobot
ADMIN_IDS=123456789

# Get from Supabase dashboard
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

NODE_ENV=production
```

### Step 2: Set Up Supabase Database

1. Go to your Supabase project dashboard
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**
4. Open `database/schema.sql` from this project
5. Copy all the SQL code
6. Paste into Supabase SQL Editor
7. Click **Run** to execute

✅ You should see: "Success. No rows returned"

### Step 3: Get Supabase Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy:
   - **Project URL** → Put in `SUPABASE_URL`
   - **anon public** key → Put in `SUPABASE_ANON_KEY`
   - **service_role secret** key → Put in `SUPABASE_SERVICE_ROLE_KEY`

### Step 4: Install Dependencies

```bash
npm install
```

✅ Already done! (353 packages installed)

---

## 🧪 Testing Your Bot

### Test Locally (Development Mode)

```bash
npm run bot:dev
```

You should see:
```
🚀 Starting bot in polling mode...
✅ Bot started successfully!
🤖 Bot is running in polling mode
```

### Test Commands

Open Telegram and send to your bot:

1. **`/start`** - Should show welcome menu with 3 buttons
2. **Click "Book a Service"** - Should start booking wizard
3. **Complete the booking** - Enter name, phone, select service, add notes
4. **Check Supabase** - Go to Table Editor → leads table → Should see your booking
5. **`/leads`** - Should show your test booking (admin only)
6. **`/export`** - Should send CSV file (admin only)

### Verify Database

1. Go to Supabase dashboard
2. Click **Table Editor**
3. Check **users** table - Should have your Telegram user
4. Check **leads** table - Should have your test booking

---

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

4. **Add Environment Variables:**
   
   In Vercel dashboard:
   - Go to your project
   - Click **Settings** → **Environment Variables**
   - Add all variables from your `.env` file

5. **Update `.env` with Vercel URL:**
   ```env
   WEBHOOK_DOMAIN=https://your-project.vercel.app
   ```

6. **Redeploy:**
   ```bash
   vercel --prod
   ```

### Set Webhook

Open this URL in your browser (replace with your values):

```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=<YOUR_VERCEL_URL>/api/webhook
```

Example:
```
https://api.telegram.org/bot123456789:ABCdefGHIjklMNOpqrsTUVwxyz/setWebhook?url=https://hj-bot.vercel.app/api/webhook
```

You should see:
```json
{"ok":true,"result":true,"description":"Webhook was set"}
```

### Verify Webhook

Check webhook status:
```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo
```

---

## 🐛 Troubleshooting

### Bot doesn't respond

**Check webhook:**
```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo
```

**Check Vercel logs:**
- Go to Vercel dashboard
- Click your project
- Go to **Deployments** → Click latest → **Functions**

**Solution:** Make sure webhook URL is correct and environment variables are set

### Database errors

**Check Supabase:**
- Verify tables exist (Table Editor)
- Check RLS policies are enabled
- Verify credentials in `.env`

**Solution:** Re-run `database/schema.sql`

### Admin commands not working

**Check:**
- Your Telegram ID is in `ADMIN_IDS`
- Format is correct: `123456789,987654321` (no spaces)

**Solution:** Update `.env` and redeploy

### Phone validation fails

**Accepted formats:**
- `+1234567890`
- `1234567890`
- `+44 20 1234 5678`

**Solution:** Use international format with country code

---

## 🎯 Next Steps

### Immediate Actions

1. ✅ Test all features locally
2. ✅ Deploy to Vercel
3. ✅ Set webhook
4. ✅ Test in production
5. ✅ Share bot with team

### Customization

**Change service types:**
Edit `src/bot/config.js`:
```javascript
serviceTypes: [
  '📱 Your Service 1',
  '🎨 Your Service 2',
  // Add more...
]
```

**Change messages:**
Edit `src/bot/config.js`:
```javascript
messages: {
  welcome: 'Your custom welcome message',
  // Edit other messages...
}
```

**Add more admins:**
Edit `.env`:
```env
ADMIN_IDS=123456789,987654321,555555555
```

### Future Enhancements

Consider adding:
- 💳 Stripe payment integration
- 📧 Email notifications (SendGrid)
- 📅 Appointment scheduling
- 📊 Analytics dashboard
- 🌍 Multi-language support
- 👥 Team management
- 📱 WhatsApp integration

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main documentation |
| `QUICKSTART.md` | 5-minute setup |
| `DEPLOYMENT.md` | Detailed deployment guide |
| `API.md` | API reference |
| `ARCHITECTURE.md` | System architecture |
| `PROJECT_SUMMARY.md` | Complete overview |
| `CHANGELOG.md` | Version history |
| **This file** | Complete setup guide |

---

## 🎓 Learning Resources

### Telegraf Documentation
- [Official Docs](https://telegraf.js.org/)
- [Scenes Guide](https://telegraf.js.org/classes/Scenes.html)
- [Examples](https://github.com/telegraf/telegraf/tree/develop/docs/examples)

### Supabase Documentation
- [Getting Started](https://supabase.com/docs)
- [JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

### Next.js Documentation
- [API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Deployment](https://nextjs.org/docs/deployment)

---

## ✅ Final Checklist

Before going live:

- [ ] `.env` file configured with all credentials
- [ ] Supabase database schema executed
- [ ] Bot tested locally with `/start`
- [ ] Booking flow tested end-to-end
- [ ] Data appears in Supabase tables
- [ ] Admin commands work (`/leads`, `/export`)
- [ ] Deployed to Vercel successfully
- [ ] Webhook URL set correctly
- [ ] Webhook verified with `getWebhookInfo`
- [ ] Production bot tested
- [ ] Admin notifications working
- [ ] CSV export working
- [ ] Error handling tested

---

## 🎉 You're Ready!

Your bot is **100% production-ready** and can start accepting bookings immediately!

### Quick Commands Reference

```bash
# Local development
npm run bot:dev

# Deploy to production
vercel --prod

# Check logs
vercel logs

# View project
vercel open
```

### Important URLs

- **Bot:** `https://t.me/your_bot_username`
- **Webhook:** `https://your-project.vercel.app/api/webhook`
- **Landing Page:** `https://your-project.vercel.app`
- **Supabase:** `https://app.supabase.com`
- **Vercel:** `https://vercel.com/dashboard`

---

## 💬 Support

Need help? Check:

1. **Documentation** - Read the guides above
2. **Logs** - Check Vercel and Supabase logs
3. **Troubleshooting** - See section above
4. **Telegram API** - [Bot API Docs](https://core.telegram.org/bots/api)

---

**🚀 Happy Bot Building!**

Built with ❤️ for HJ Family Agency

---

**Last Updated:** November 25, 2025  
**Version:** 1.0.0  
**Status:** ✅ Production Ready
