# 🚀 DEPLOY YOUR BOT ONLINE - STEP BY STEP

## ✅ Prerequisites Complete
- ✅ Vercel CLI installed
- ✅ Environment configured
- ✅ Code ready

## 📋 Deployment Steps

### Step 1: Deploy to Vercel

Run this command:

```bash
vercel
```

**You'll be asked:**

1. **"Set up and deploy?"** → Type `Y` and press Enter
2. **"Which scope?"** → Select your account (use arrow keys)
3. **"Link to existing project?"** → Type `N` and press Enter
4. **"What's your project's name?"** → Type `hj-family-bot` and press Enter
5. **"In which directory is your code located?"** → Press Enter (use ./)
6. **"Want to override settings?"** → Type `N` and press Enter

Vercel will deploy and give you a URL like:
```
https://hj-family-bot-xxxxx.vercel.app
```

**COPY THIS URL!** You'll need it in the next steps.

---

### Step 2: Add Environment Variables to Vercel

Go to [vercel.com/dashboard](https://vercel.com/dashboard)

1. Click on your project (`hj-family-bot`)
2. Click **Settings** tab
3. Click **Environment Variables** in the left sidebar
4. Add these variables one by one:

| Variable Name | Value |
|---------------|-------|
| `BOT_TOKEN` | `8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw` |
| `WEBHOOK_DOMAIN` | `https://your-vercel-url.vercel.app` (from Step 1) |
| `WEBHOOK_PATH` | `/api/webhook` |
| `ADMIN_IDS` | `5747916482` |
| `SUPABASE_URL` | `https://yrnuuqfqqgzjkrbthgho.supabase.co` |
| `SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlybnV1cWZxcWd6amtyYnRoZ2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwODU1NzgsImV4cCI6MjA3OTY2MTU3OH0.t48so1mBsPBVu3nKEt__0GiLdZRgCNTxdCVPEXg4RY8` |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlybnV1cWZxcWd6amtyYnRoZ2hvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NDA4NTU3OCwiZXhwIjoyMDc5NjYxNTc4fQ.Jt-MeDTw3uYCp_gF9XZKGgY7XUMRaJLupbihWAaI5JU` |
| `NODE_ENV` | `production` |

For each variable:
- Click **Add New**
- Enter the name
- Enter the value
- Select all environments (Production, Preview, Development)
- Click **Save**

---

### Step 3: Redeploy with Environment Variables

```bash
vercel --prod
```

This will redeploy your bot with all environment variables.

---

### Step 4: Set Telegram Webhook

Replace `YOUR_VERCEL_URL` with your actual Vercel URL from Step 1:

```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/setWebhook?url=YOUR_VERCEL_URL/api/webhook'
```

**Example:**
```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/setWebhook?url=https://hj-family-bot-xxxxx.vercel.app/api/webhook'
```

**Expected response:**
```json
{"ok":true,"result":true,"description":"Webhook was set"}
```

---

### Step 5: Verify Webhook

```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/getWebhookInfo'
```

You should see your webhook URL in the response.

---

### Step 6: Test Your Bot!

1. Open Telegram
2. Search for your bot (the username you got from @BotFather)
3. Send `/start`
4. You should see the welcome menu!

---

## 🎉 Your Bot is Now Live!

Your bot is running 24/7 on Vercel's servers!

### What happens now:
- ✅ Bot responds to messages automatically
- ✅ Saves data to Supabase
- ✅ Sends you admin notifications
- ✅ Available 24/7 worldwide
- ✅ Scales automatically

---

## 🧪 Testing Checklist

Test these features:

- [ ] `/start` - Shows welcome menu
- [ ] Click "Book a Service" - Starts booking
- [ ] Complete booking - Saves to database
- [ ] Check Supabase - Lead appears
- [ ] `/leads` - Shows leads (admin)
- [ ] `/export` - Sends CSV (admin)
- [ ] Receive notification - New booking alert

---

## 📊 Monitor Your Bot

### View Logs
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project
3. Go to **Deployments**
4. Click latest deployment
5. Click **Functions** → See real-time logs

### View Database
1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Click **Table Editor**
3. View `users` and `leads` tables

---

## 🔧 Make Changes

After making code changes:

```bash
vercel --prod
```

This will redeploy your bot with the updates.

---

## 🐛 Troubleshooting

### Bot doesn't respond

**Check webhook:**
```bash
curl 'https://api.telegram.org/bot8224994274:AAHoGH9o-I5Q_ibeZRf3rv9yfz7Kgi0nBWw/getWebhookInfo'
```

**Check Vercel logs:**
- Dashboard → Project → Deployments → Functions

### Database errors

**Verify Supabase schema:**
1. Go to Supabase dashboard
2. SQL Editor → New Query
3. Run `database/schema.sql`

### Environment variables

**Verify in Vercel:**
- Settings → Environment Variables
- Make sure all 8 variables are set

---

## 📞 Your Bot URLs

- **Bot:** `https://t.me/your_bot_username`
- **Webhook:** `https://your-vercel-url.vercel.app/api/webhook`
- **Landing Page:** `https://your-vercel-url.vercel.app`
- **Dashboard:** [vercel.com/dashboard](https://vercel.com/dashboard)

---

## 🎯 Next Steps

1. Share your bot link with clients
2. Monitor incoming leads in Supabase
3. Check Vercel logs regularly
4. Customize messages in `src/bot/config.js`
5. Add more features as needed

---

**🎉 Congratulations! Your bot is live and accepting bookings 24/7!**
