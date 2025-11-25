# HJ Family Agency Bot - Deployment Guide

Complete guide for deploying your Telegram bot to production.

## 📋 Prerequisites

Before deploying, ensure you have:

1. ✅ Telegram Bot Token from [@BotFather](https://t.me/botfather)
2. ✅ Supabase account and project
3. ✅ Vercel account (or alternative hosting)
4. ✅ Admin Telegram user IDs

## 🎯 Step-by-Step Deployment

### Step 1: Create Telegram Bot

1. Open Telegram and search for [@BotFather](https://t.me/botfather)
2. Send `/newbot` command
3. Follow instructions to name your bot
4. Copy the bot token (looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)
5. **Important**: Send `/setcommands` to BotFather and paste:
   ```
   start - Start the bot
   help - Show help message
   leads - View latest leads (admin only)
   export - Export leads as CSV (admin only)
   ```

### Step 2: Set Up Supabase

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for project to be ready (~2 minutes)
4. Go to **SQL Editor** in the left sidebar
5. Click **New Query**
6. Copy and paste the entire contents of `database/schema.sql`
7. Click **Run** to execute the SQL
8. Go to **Settings** → **API**
9. Copy:
   - Project URL
   - `anon` `public` key
   - `service_role` `secret` key

### Step 3: Get Your Telegram User ID

You need your Telegram user ID to set yourself as admin:

1. Open Telegram and search for [@userinfobot](https://t.me/userinfobot)
2. Start the bot
3. Copy your user ID (it's a number like `123456789`)
4. If you have multiple admins, get their IDs too

### Step 4: Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Navigate to your project:
   ```bash
   cd /Users/samandar/Documents/Hj_bot
   ```

4. Deploy:
   ```bash
   vercel
   ```

5. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **hj-agency-bot** (or your choice)
   - Directory? **./** (press Enter)
   - Override settings? **N**

6. After deployment, note the deployment URL (e.g., `https://hj-agency-bot.vercel.app`)

7. Add environment variables:
   ```bash
   vercel env add BOT_TOKEN
   # Paste your bot token and press Enter
   
   vercel env add WEBHOOK_DOMAIN
   # Paste your Vercel URL (e.g., https://hj-agency-bot.vercel.app)
   
   vercel env add ADMIN_IDS
   # Paste your admin IDs (e.g., 123456789,987654321)
   
   vercel env add SUPABASE_URL
   # Paste your Supabase project URL
   
   vercel env add SUPABASE_ANON_KEY
   # Paste your Supabase anon key
   
   vercel env add SUPABASE_SERVICE_ROLE_KEY
   # Paste your Supabase service role key
   ```

8. Redeploy with environment variables:
   ```bash
   vercel --prod
   ```

#### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Import your Git repository (or upload folder)
4. Configure project:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
5. Add environment variables in the dashboard:
   - `BOT_TOKEN`
   - `WEBHOOK_DOMAIN`
   - `ADMIN_IDS`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. Click **Deploy**

### Step 5: Set Webhook

After deployment, set the webhook:

1. Open your browser and go to:
   ```
   https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=<YOUR_VERCEL_URL>/api/webhook
   ```
   
   Replace:
   - `<YOUR_BOT_TOKEN>` with your actual bot token
   - `<YOUR_VERCEL_URL>` with your Vercel deployment URL
   
   Example:
   ```
   https://api.telegram.org/bot123456789:ABCdefGHIjklMNOpqrsTUVwxyz/setWebhook?url=https://hj-agency-bot.vercel.app/api/webhook
   ```

2. You should see a response like:
   ```json
   {"ok":true,"result":true,"description":"Webhook was set"}
   ```

### Step 6: Test Your Bot

1. Open Telegram
2. Search for your bot by username
3. Send `/start`
4. You should see the welcome menu!

## 🔍 Verification Checklist

- [ ] Bot responds to `/start` command
- [ ] Main menu buttons work
- [ ] Booking flow completes successfully
- [ ] Data appears in Supabase `leads` table
- [ ] Admin receives notification for new lead
- [ ] `/leads` command works for admin
- [ ] `/export` command generates CSV

## 🐛 Troubleshooting

### Bot doesn't respond

1. Check webhook status:
   ```
   https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo
   ```

2. Check Vercel logs:
   - Go to Vercel dashboard
   - Click on your project
   - Go to **Deployments**
   - Click on latest deployment
   - Check **Functions** logs

3. Verify environment variables are set correctly

### Database errors

1. Check Supabase connection:
   - Verify URL and keys in environment variables
   - Check if tables were created (go to Table Editor)
   - Check RLS policies are enabled

2. Check Supabase logs:
   - Go to Supabase dashboard
   - Click **Logs** in sidebar
   - Look for errors

### Admin commands not working

1. Verify your Telegram ID is in `ADMIN_IDS`
2. Check format: `123456789,987654321` (comma-separated, no spaces)
3. Restart the bot (redeploy on Vercel)

## 🔄 Alternative Hosting Options

### Railway

1. Go to [railway.app](https://railway.app)
2. Create new project from GitHub
3. Add environment variables
4. Deploy
5. Copy the deployment URL
6. Set webhook as described above

### Render

1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Add environment variables
5. Deploy
6. Set webhook

### DigitalOcean App Platform

1. Go to DigitalOcean
2. Create new App
3. Connect GitHub repository
4. Add environment variables
5. Deploy
6. Set webhook

## 📊 Monitoring

### Check Bot Status

```bash
curl https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getMe
```

### Check Webhook Info

```bash
curl https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo
```

### View Logs

- **Vercel**: Dashboard → Project → Deployments → Functions
- **Railway**: Dashboard → Project → Deployments → Logs
- **Render**: Dashboard → Service → Logs

## 🔐 Security Best Practices

1. **Never commit `.env` file** - It's in `.gitignore`
2. **Use environment variables** for all secrets
3. **Rotate keys periodically** - Update bot token and Supabase keys
4. **Monitor admin access** - Check who has admin privileges
5. **Enable 2FA** on Vercel/Supabase accounts

## 🚀 Post-Deployment

1. **Test thoroughly** - Try all features
2. **Monitor logs** - Check for errors
3. **Set up alerts** - Use Vercel/Supabase monitoring
4. **Document custom changes** - Keep track of modifications
5. **Plan backups** - Export Supabase data regularly

## 📞 Support

If you encounter issues:

1. Check the logs first
2. Verify all environment variables
3. Test webhook connection
4. Check Supabase table structure
5. Review Telegram Bot API documentation

## 🎉 Success!

Your bot is now live and ready to accept bookings! 

Next steps:
- Share bot link with clients
- Monitor incoming leads
- Customize messages and services
- Add new features as needed

---

**Deployment URL Format:**
```
https://your-project-name.vercel.app
```

**Webhook URL:**
```
https://your-project-name.vercel.app/api/webhook
```

**Bot Link:**
```
https://t.me/your_bot_username
```
