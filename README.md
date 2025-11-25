# HJ Family Agency Telegram Bot

A production-ready Telegram bot for HJ Family Agency built with Node.js, Telegraf 4.x, Supabase, and Next.js.

## 🚀 Features

- **User Onboarding**: Welcome menu with inline buttons for booking, contact, and information
- **Booking Flow**: Multi-step form with validation for collecting user information
- **Database Integration**: Automatic storage of users and leads in Supabase
- **Admin Features**: View leads, export CSV, and receive real-time notifications
- **Webhook Support**: Production-ready webhook endpoint for deployment
- **Modular Architecture**: Clean, scalable code structure for future enhancements

## 📁 Project Structure

```
Hj_bot/
├── src/
│   ├── bot/
│   │   ├── index.js              # Main bot entry point
│   │   ├── config.js             # Bot configuration
│   │   ├── handlers/
│   │   │   ├── startHandler.js   # /start and menu handlers
│   │   │   └── adminHandler.js   # Admin commands
│   │   ├── scenes/
│   │   │   └── bookingScene.js   # Booking wizard
│   │   ├── keyboards/
│   │   │   └── mainMenu.js       # Inline keyboards
│   │   └── utils/
│   │       ├── validators.js     # Input validation
│   │       └── formatters.js     # Data formatting
│   └── database/
│       └── supabase.js           # Database client
├── pages/
│   ├── index.js                  # Landing page
│   └── api/
│       └── webhook.js            # Webhook endpoint
├── database/
│   └── schema.sql                # Supabase schema
├── package.json
├── .env.example
└── README.md
```

## 🛠️ Installation

### 1. Clone and Install Dependencies

```bash
cd /Users/samandar/Documents/Hj_bot
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
BOT_TOKEN=your_telegram_bot_token_from_botfather
WEBHOOK_DOMAIN=https://your-domain.vercel.app
WEBHOOK_PATH=/api/webhook

ADMIN_IDS=123456789,987654321

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

NODE_ENV=production
```

### 3. Set Up Supabase Database

1. Go to [Supabase](https://supabase.com) and create a new project
2. Go to SQL Editor
3. Run the SQL from `database/schema.sql`
4. Copy your project URL and keys to `.env`

## 🚀 Running the Bot

### Local Development (Polling Mode)

```bash
npm run bot:dev
```

### Production (Webhook Mode)

Deploy to Vercel:

```bash
npm run build
vercel --prod
```

After deployment, the webhook will be automatically set at `/api/webhook`.

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `BOT_TOKEN` | Telegram bot token from @BotFather | ✅ Yes |
| `WEBHOOK_DOMAIN` | Your deployment domain | ✅ Yes (production) |
| `WEBHOOK_PATH` | Webhook endpoint path | No (default: /api/webhook) |
| `ADMIN_IDS` | Comma-separated admin Telegram IDs | ✅ Yes |
| `SUPABASE_URL` | Supabase project URL | ✅ Yes |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | ✅ Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | ✅ Yes |

## 🎯 Bot Commands

### User Commands
- `/start` - Start the bot and show main menu
- `/help` - Show help message

### Admin Commands
- `/leads` - View latest 20 leads
- `/export` - Export all leads as CSV

## 🔧 Configuration

### Adding Service Types

Edit `src/bot/config.js`:

```javascript
serviceTypes: [
  '📱 Social Media Management',
  '🎨 Graphic Design',
  // Add more services here
]
```

### Customizing Messages

Edit `src/bot/config.js` in the `messages` object.

## 📊 Database Schema

### Users Table
- `id` - UUID primary key
- `telegram_id` - Telegram user ID (unique)
- `username` - Telegram username
- `first_name` - User's first name
- `last_name` - User's last name
- `created_at` - Registration timestamp
- `updated_at` - Last update timestamp

### Leads Table
- `id` - Serial primary key
- `telegram_id` - Telegram user ID
- `full_name` - Full name from form
- `phone_number` - Phone number
- `service_type` - Selected service
- `additional_notes` - Optional notes
- `status` - Lead status (new, contacted, converted, rejected)
- `created_at` - Submission timestamp
- `updated_at` - Last update timestamp

## 🚢 Deployment

### Vercel Deployment

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

3. Add environment variables in Vercel dashboard

4. The webhook will be automatically configured

### Alternative: Railway/Render

1. Connect your GitHub repository
2. Add environment variables
3. Deploy
4. Set webhook URL to `https://your-domain.com/api/webhook`

## 🔒 Security

- All user input is validated and sanitized
- Phone numbers are validated using international formats
- Admin commands are protected by ID verification
- Row Level Security (RLS) enabled on Supabase tables
- Environment variables for sensitive data

## 🎨 Future Enhancements

This bot is designed to be easily extensible. Potential additions:

- **Stripe Integration**: Accept payments for services
- **Client Dashboard**: Web interface for clients to track orders
- **Analytics**: Track conversion rates and popular services
- **Multi-language Support**: i18n for international clients
- **Appointment Scheduling**: Calendar integration
- **File Uploads**: Allow clients to upload briefs/assets

## 📞 Support

For issues or questions, contact the development team or open an issue on GitHub.

## 📄 License

MIT License - feel free to use this for your agency!
