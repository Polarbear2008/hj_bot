# HJ Family Agency Bot - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        TELEGRAM                              │
│                     (User Interface)                         │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ Webhook (HTTPS)
                         │
┌────────────────────────▼────────────────────────────────────┐
│                    VERCEL / NEXT.JS                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           /api/webhook (API Route)                   │   │
│  │  - Receives Telegram updates                         │   │
│  │  - Validates requests                                │   │
│  │  - Forwards to bot handler                           │   │
│  └────────────────────┬─────────────────────────────────┘   │
│                       │                                      │
│  ┌────────────────────▼─────────────────────────────────┐   │
│  │              BOT CORE (Telegraf)                     │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Middleware Stack                            │   │   │
│  │  │  - Session Management                        │   │   │
│  │  │  - Scene Management                          │   │   │
│  │  │  - Error Handling                            │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Command Handlers                            │   │   │
│  │  │  - /start → startHandler                     │   │   │
│  │  │  - /help → helpHandler                       │   │   │
│  │  │  - /leads → adminHandler (auth required)     │   │   │
│  │  │  - /export → adminHandler (auth required)    │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Callback Query Handlers                     │   │   │
│  │  │  - book_service → Enter booking scene        │   │   │
│  │  │  - about_agency → Show info                  │   │   │
│  │  │  - contact_admin → Show contact              │   │   │
│  │  │  - service_* → Select service                │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Scenes (Wizard Flows)                       │   │   │
│  │  │  - Booking Scene (5 steps)                   │   │   │
│  │  │    1. Collect full name                      │   │   │
│  │  │    2. Collect phone number                   │   │   │
│  │  │    3. Select service type                    │   │   │
│  │  │    4. Collect additional notes               │   │   │
│  │  │    5. Save to database                       │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Utilities                                   │   │   │
│  │  │  - Validators (phone, name, text)            │   │   │
│  │  │  - Formatters (leads, CSV, dates)            │   │   │
│  │  │  - Keyboards (inline buttons)                │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └────────────────────┬─────────────────────────────────┘   │
└────────────────────────┼────────────────────────────────────┘
                         │
                         │ Database Queries
                         │
┌────────────────────────▼────────────────────────────────────┐
│                      SUPABASE                                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  PostgreSQL Database                                 │   │
│  │  ┌────────────────┐  ┌────────────────────────────┐ │   │
│  │  │  users table   │  │  leads table               │ │   │
│  │  │  - id          │  │  - id                      │ │   │
│  │  │  - telegram_id │  │  - telegram_id             │ │   │
│  │  │  - username    │  │  - full_name               │ │   │
│  │  │  - first_name  │  │  - phone_number            │ │   │
│  │  │  - last_name   │  │  - service_type            │ │   │
│  │  │  - created_at  │  │  - additional_notes        │ │   │
│  │  │  - updated_at  │  │  - status                  │ │   │
│  │  └────────────────┘  │  - created_at              │ │   │
│  │                      │  - updated_at              │ │   │
│  │                      └────────────────────────────┘ │   │
│  │                                                      │   │
│  │  Row Level Security (RLS) Enabled                   │   │
│  │  - Service role: Full access                        │   │
│  │  - Anon role: Insert only                           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### User Booking Flow
```
User sends /start
    ↓
Bot saves user to database
    ↓
Bot shows main menu
    ↓
User clicks "Book a Service"
    ↓
Bot enters booking scene
    ↓
Step 1: Collect full name → Validate → Store in session
    ↓
Step 2: Collect phone → Validate → Store in session
    ↓
Step 3: Show service options → User selects → Store in session
    ↓
Step 4: Collect notes → Sanitize → Store in session
    ↓
Step 5: Save all data to Supabase leads table
    ↓
Send confirmation to user
    ↓
Notify all admins
    ↓
Exit scene, show main menu
```

### Admin Lead Export Flow
```
Admin sends /export
    ↓
Bot verifies admin ID
    ↓
Fetch all leads from Supabase
    ↓
Convert to CSV format
    ↓
Generate file buffer
    ↓
Send CSV file to admin
    ↓
Done
```

## 🔐 Security Layers

1. **Input Validation**
   - Phone number format validation
   - Name character validation
   - Text sanitization (remove HTML)
   - Length limits on all inputs

2. **Admin Authentication**
   - Telegram ID verification
   - Environment-based admin list
   - Command-level access control

3. **Database Security**
   - Row Level Security (RLS) enabled
   - Service role for bot operations
   - Anon role for limited access
   - Prepared statements (SQL injection prevention)

4. **API Security**
   - HTTPS only (Telegram requirement)
   - Webhook signature verification (optional)
   - Rate limiting (Telegram-side)
   - Error message sanitization

## 🚀 Deployment Architecture

### Development Mode
```
Local Machine
    ↓
Long Polling (bot.launch())
    ↓
Telegram API
```

### Production Mode
```
Telegram API
    ↓
HTTPS Webhook
    ↓
Vercel Edge Network
    ↓
Next.js API Route
    ↓
Bot Handler
    ↓
Supabase (PostgreSQL)
```

## 📦 Module Dependencies

```
Bot Core (index.js)
    ├── Config (config.js)
    ├── Handlers
    │   ├── Start Handler
    │   └── Admin Handler
    ├── Scenes
    │   └── Booking Scene
    ├── Keyboards
    │   └── Main Menu
    ├── Utils
    │   ├── Validators
    │   └── Formatters
    └── Database
        └── Supabase Client
```

## 🔄 State Management

### Session State
- Managed by Telegraf session middleware
- Stored in memory (production: use Redis)
- Contains wizard state and user data

### Database State
- Persistent storage in Supabase
- Users table: User profiles
- Leads table: Booking requests

## 📈 Scalability Considerations

### Current Capacity
- **Users:** Unlimited (database-limited)
- **Concurrent requests:** Vercel serverless limits
- **Database:** Supabase free tier (500MB, 50,000 rows)

### Scaling Options
1. **Horizontal Scaling**
   - Multiple Vercel instances (automatic)
   - Database connection pooling
   - CDN for static assets

2. **Vertical Scaling**
   - Upgrade Supabase plan
   - Optimize database queries
   - Add caching layer (Redis)

3. **Performance Optimization**
   - Database indexes (already implemented)
   - Query result caching
   - Lazy loading for large datasets
   - Pagination for lead lists

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Bot Framework | Telegraf 4.x | Telegram bot logic |
| Backend | Next.js 14 | API routes & SSR |
| Database | Supabase (PostgreSQL) | Data persistence |
| Hosting | Vercel | Serverless deployment |
| Validation | Validator.js | Input validation |
| CSV Export | csv-stringify | Data export |

## 🔌 Integration Points

### Current Integrations
- ✅ Telegram Bot API
- ✅ Supabase Database
- ✅ Vercel Hosting

### Future Integrations (Planned)
- 🔜 Stripe (Payments)
- 🔜 SendGrid (Email)
- 🔜 Google Calendar (Scheduling)
- 🔜 Slack (Team notifications)
- 🔜 Google Analytics (Tracking)

## 📱 User Journey Map

```
New User
    ↓
/start command
    ↓
User registered in DB
    ↓
Main Menu displayed
    ↓
┌─────────┬──────────────┬─────────────┐
│         │              │             │
Book      Contact        About
Service   Admin          Agency
│         │              │
↓         ↓              ↓
Booking   Contact        Info
Wizard    Info           Display
│         │              │
↓         ↓              ↓
Lead      Back to        Back to
Created   Menu           Menu
│
↓
Confirmation
│
↓
Admin Notified
```

## 🎯 Performance Metrics

### Target Metrics
- Response time: < 500ms
- Uptime: 99.9%
- Error rate: < 0.1%
- Database query time: < 200ms

### Monitoring Points
- Webhook response time
- Database query performance
- Error logs
- User engagement
- Conversion rate

---

**Last Updated:** November 25, 2025  
**Architecture Version:** 1.0.0
