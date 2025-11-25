# 📚 HJ Family Agency Bot - Documentation Index

Welcome to the complete documentation for the HJ Family Agency Telegram Bot!

## 🚀 Getting Started

**New to this project?** Start here:

1. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** ⭐ **START HERE**
   - Complete step-by-step setup instructions
   - Prerequisites and requirements
   - Local testing guide
   - Deployment walkthrough
   - Troubleshooting section

2. **[QUICKSTART.md](QUICKSTART.md)**
   - 5-minute quick setup
   - Essential commands only
   - Fast track to deployment

3. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)**
   - Complete project overview
   - What's included
   - Key features explained
   - Success checklist

---

## 📖 Main Documentation

### Core Documentation

**[README.md](README.md)**
- Project introduction
- Features overview
- Installation instructions
- Environment variables
- Database schema
- Basic usage

**[ARCHITECTURE.md](ARCHITECTURE.md)**
- System architecture diagrams
- Data flow explanations
- Module dependencies
- Security layers
- Scalability considerations
- Technology stack details

**[API.md](API.md)**
- API endpoints reference
- Database operations
- Bot commands
- Validation rules
- Error handling
- Testing examples

---

## 🚢 Deployment

**[DEPLOYMENT.md](DEPLOYMENT.md)**
- Step-by-step deployment guide
- Vercel deployment
- Alternative hosting options
- Webhook configuration
- Environment setup
- Post-deployment checklist
- Monitoring and logs

---

## 📝 Reference

**[CHANGELOG.md](CHANGELOG.md)**
- Version history
- Feature additions
- Future roadmap
- Contributing guidelines
- Credits and acknowledgments

**[LICENSE](LICENSE)**
- MIT License
- Usage terms
- Copyright information

---

## 🗂️ Project Files

### Source Code

```
src/
├── bot/
│   ├── index.js              # Main bot entry point
│   ├── config.js             # Configuration & messages
│   ├── handlers/
│   │   ├── startHandler.js   # /start command & menu
│   │   └── adminHandler.js   # Admin commands
│   ├── scenes/
│   │   └── bookingScene.js   # Booking wizard
│   ├── keyboards/
│   │   └── mainMenu.js       # Inline keyboards
│   └── utils/
│       ├── validators.js     # Input validation
│       └── formatters.js     # Data formatting
└── database/
    └── supabase.js           # Database client
```

### Backend

```
pages/
├── index.js                  # Landing page
├── _app.js                   # Next.js wrapper
└── api/
    └── webhook.js            # Telegram webhook
```

### Database

```
database/
└── schema.sql                # Supabase schema
```

### Configuration

```
├── package.json              # Dependencies
├── next.config.js            # Next.js config
├── vercel.json               # Vercel config
├── .env.example              # Environment template
├── .gitignore                # Git ignore
└── dev.sh                    # Dev script
```

---

## 🎯 Quick Reference

### Essential Commands

```bash
# Install dependencies
npm install

# Run locally (development)
npm run bot:dev

# Run Next.js dev server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

### Bot Commands

**User Commands:**
- `/start` - Start bot and show menu
- `/help` - Show help message

**Admin Commands:**
- `/leads` - View latest 20 leads
- `/export` - Export all leads as CSV

### Environment Variables

```env
BOT_TOKEN=              # From @BotFather
WEBHOOK_DOMAIN=         # Your Vercel URL
ADMIN_IDS=              # Comma-separated IDs
SUPABASE_URL=           # Supabase project URL
SUPABASE_ANON_KEY=      # Supabase anon key
SUPABASE_SERVICE_ROLE_KEY=  # Supabase service key
```

---

## 📊 Documentation by Use Case

### I want to...

**Set up the bot for the first time**
→ Read [SETUP_GUIDE.md](SETUP_GUIDE.md)

**Deploy to production quickly**
→ Read [QUICKSTART.md](QUICKSTART.md)

**Understand the architecture**
→ Read [ARCHITECTURE.md](ARCHITECTURE.md)

**Deploy to Vercel**
→ Read [DEPLOYMENT.md](DEPLOYMENT.md)

**Use the API**
→ Read [API.md](API.md)

**Customize the bot**
→ Read [README.md](README.md) + `src/bot/config.js`

**Troubleshoot issues**
→ Read [DEPLOYMENT.md](DEPLOYMENT.md) → Troubleshooting section

**Contribute to the project**
→ Read [CHANGELOG.md](CHANGELOG.md) → Contributing section

**Understand what's included**
→ Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## 🎓 Learning Path

### For Beginners

1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Understand what you have
2. Read [SETUP_GUIDE.md](SETUP_GUIDE.md) - Set up step by step
3. Test locally following the guide
4. Read [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy to production
5. Read [README.md](README.md) - Learn customization options

### For Developers

1. Read [ARCHITECTURE.md](ARCHITECTURE.md) - Understand the system
2. Read [API.md](API.md) - Learn the API
3. Review source code in `src/` directory
4. Read [CHANGELOG.md](CHANGELOG.md) - See roadmap
5. Start customizing and extending

### For Admins

1. Read [QUICKSTART.md](QUICKSTART.md) - Quick setup
2. Read [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy
3. Learn admin commands in [README.md](README.md)
4. Monitor using Vercel/Supabase dashboards

---

## 🔗 External Resources

### Telegram
- [Bot API Documentation](https://core.telegram.org/bots/api)
- [@BotFather](https://t.me/botfather) - Create bots
- [@userinfobot](https://t.me/userinfobot) - Get user ID

### Frameworks & Tools
- [Telegraf Documentation](https://telegraf.js.org/)
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)

### Libraries
- [Validator.js](https://github.com/validatorjs/validator.js)
- [csv-stringify](https://csv.js.org/stringify/)

---

## 📞 Support

### Documentation Issues
If you find any issues with the documentation:
1. Check if it's already addressed in [DEPLOYMENT.md](DEPLOYMENT.md) troubleshooting
2. Review the relevant documentation file
3. Check external resources above

### Bot Issues
1. Check [DEPLOYMENT.md](DEPLOYMENT.md) → Troubleshooting
2. Review Vercel logs
3. Check Supabase logs
4. Verify environment variables

---

## ✅ Documentation Checklist

Before deploying, make sure you've read:

- [ ] [SETUP_GUIDE.md](SETUP_GUIDE.md) - Setup instructions
- [ ] [README.md](README.md) - Project overview
- [ ] [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- [ ] `.env.example` - Required environment variables

---

## 🎯 Quick Navigation

| I need to... | Read this |
|--------------|-----------|
| Set up from scratch | [SETUP_GUIDE.md](SETUP_GUIDE.md) |
| Deploy quickly | [QUICKSTART.md](QUICKSTART.md) |
| Understand architecture | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Use the API | [API.md](API.md) |
| Deploy to Vercel | [DEPLOYMENT.md](DEPLOYMENT.md) |
| See what's included | [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) |
| Customize messages | `src/bot/config.js` |
| Modify database | `database/schema.sql` |
| Troubleshoot | [DEPLOYMENT.md](DEPLOYMENT.md) |
| Contribute | [CHANGELOG.md](CHANGELOG.md) |

---

## 📈 Documentation Stats

- **Total Documentation Files:** 8
- **Total Pages:** ~50+ pages
- **Code Files:** 12
- **Configuration Files:** 7
- **Total Project Files:** 27

---

## 🎉 You're All Set!

This documentation covers everything you need to:
- ✅ Set up the bot
- ✅ Deploy to production
- ✅ Customize features
- ✅ Troubleshoot issues
- ✅ Extend functionality

**Start with [SETUP_GUIDE.md](SETUP_GUIDE.md) and you'll be live in 15 minutes!**

---

**Documentation Version:** 1.0.0  
**Last Updated:** November 25, 2025  
**Status:** ✅ Complete

**Built with ❤️ for HJ Family Agency**
