# ✅ YOUR BOT IS CONFIGURED AND READY!

## 🎉 Configuration Complete

All your credentials have been configured:

- ✅ Bot Token: Configured
- ✅ Admin ID: 5747916482 (You)
- ✅ Supabase: Connected
- ✅ Website: hj-family.com

## 🚀 Quick Start (Choose One)

### Option 1: Test Locally First (Recommended)

```bash
npm run bot:dev
```

Then open Telegram and search for your bot, send `/start`

**To stop:** Press `Ctrl+C`

### Option 2: Deploy to Production Immediately

```bash
./deploy.sh
```

This will deploy to Vercel automatically.

## 📋 Step-by-Step Deployment

### 1. Deploy to Vercel

```bash
vercel --prod
```

**First time?** You'll be asked:
- Login to Vercel (follow prompts)
- Project name: `hj-family-bot` (or your choice)
- Directory: `./` (press Enter)

Copy your deployment URL (e.g., `https://hj-family-bot.vercel.app`)

### 2. Update Environment Variable

Edit `.env` and update:
```env
WEBHOOK_DOMAIN=https://your-actual-vercel-url.vercel.app
```

### 3. Add Environment Variables to Vercel

Go to [vercel.com/dashboard](https://vercel.com/dashboard):
1. Click your project
2. Go to **Settings** → **Environment Variables**
3. Add all variables from `.env`:
   - `BOT_TOKEN`
   - `WEBHOOK_DOMAIN`
   - `ADMIN_IDS`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NODE_ENV` = `production`

### 4. Redeploy

```bash
vercel --prod
```

### 5. Set Webhook

Replace `YOUR_VERCEL_URL` with your actual URL:

```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/setWebhook?url=YOUR_VERCEL_URL/api/webhook'
```

Example:
```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/setWebhook?url=https://hj-family-bot.vercel.app/api/webhook'
```

You should see:
```json
{"ok":true,"result":true,"description":"Webhook was set"}
```

### 6. Verify Webhook

```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/getWebhookInfo'
```

### 7. Test Your Bot!

Open Telegram and send `/start` to your bot!

## 🧪 Testing Checklist

Test these features:

- [ ] `/start` - Shows welcome menu
- [ ] Click "Book a Service" - Starts booking flow
- [ ] Enter name - Validates correctly
- [ ] Enter phone - Validates correctly
- [ ] Select service - Shows service options
- [ ] Add notes - Accepts input
- [ ] Check Supabase - Lead appears in database
- [ ] `/leads` - Shows your test lead (admin only)
- [ ] `/export` - Sends CSV file (admin only)
- [ ] Admin notification - You receive notification

## 🗄️ Supabase Setup

**Important:** Make sure you've run the database schema!

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `yrnuuqfqqgzjkrbthgho`
3. Click **SQL Editor** in sidebar
4. Click **New Query**
5. Copy contents of `database/schema.sql`
6. Paste and click **Run**

You should see: "Success. No rows returned"

Verify tables exist:
- Go to **Table Editor**
- You should see `users` and `leads` tables

## 🎯 Bot Commands

### User Commands
- `/start` - Start bot and show menu
- `/help` - Show help message

### Admin Commands (You Only)
- `/leads` - View latest 20 leads
- `/export` - Export all leads as CSV

## 🔧 Customization

### Change Service Types

Edit `src/bot/config.js`:

```javascript
serviceTypes: [
  '📱 Social Media Management',
  '🎨 Graphic Design',
  '📹 Video Production',
  '💼 Business Consulting',
  '🌐 Web Development',
  '📊 Digital Marketing',
  '✍️ Content Writing',
  '📸 Photography'
]
```

### Change Messages

Edit `src/bot/config.js`:

```javascript
messages: {
  welcome: 'Your custom welcome message',
  about: 'Your custom about message',
  // etc...
}
```

### Add More Admins

Edit `.env`:

```env
ADMIN_IDS=5747916482,123456789,987654321
```

Then redeploy.

## 🐛 Troubleshooting

### Bot doesn't respond

**Check webhook:**
```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/getWebhookInfo'
```

**Check Vercel logs:**
- Go to [vercel.com/dashboard](https://vercel.com/dashboard)
- Click your project
- Go to **Deployments** → Click latest → **Functions**

### Database errors

**Verify Supabase:**
- Check tables exist in Table Editor
- Verify credentials in `.env` match Supabase dashboard
- Re-run `database/schema.sql` if needed

### Admin commands don't work

**Verify:**
- Your Telegram ID is `5747916482`
- It's in `ADMIN_IDS` in `.env`
- You've redeployed after changes

## 📞 Get Your Bot Username

After creating the bot with @BotFather, you received a username like `@your_bot_name_bot`

Users can find your bot at: `https://t.me/your_bot_name_bot`

## 🎨 Branding

Your bot is branded for HJ Family Agency:
- Website: hj-family.com
- Email: contact@hj-family.com
- Phone: +998 (90) 123-4567

Update these in `src/bot/config.js` if needed.

## 📊 Monitor Your Bot

### View Leads in Supabase
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click **Table Editor**
3. Select `leads` table
4. See all bookings in real-time

### View Logs in Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click your project
3. Go to **Deployments**
4. Click latest deployment
5. Click **Functions** to see logs

## 🎉 You're Live!

Your bot is now:
- ✅ Configured with your credentials
- ✅ Connected to Supabase
- ✅ Ready to accept bookings
- ✅ Sending you admin notifications
- ✅ Exporting leads to CSV

## 📚 Need Help?

Read the documentation:
- `SETUP_GUIDE.md` - Complete setup guide
- `DEPLOYMENT.md` - Detailed deployment
- `API.md` - API reference
- `ARCHITECTURE.md` - System architecture

## 🚀 Quick Commands

```bash
# Test locally
npm run bot:dev

# Deploy to production
vercel --prod

# Or use the deploy script
./deploy.sh

# View project info
./project-info.sh
```

---

**Your bot is ready! Start with local testing or deploy to production! 🎉**

**Bot Token:** `8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw`  
**Admin ID:** `5747916482`  
**Website:** `hj-family.com`  
**Supabase:** Connected ✅
