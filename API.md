# API Documentation

## Bot API Endpoints

### Webhook Endpoint

**URL:** `/api/webhook`  
**Method:** `POST`  
**Description:** Receives updates from Telegram

**Request Body:**
```json
{
  "update_id": 123456789,
  "message": {
    "message_id": 1,
    "from": {
      "id": 123456789,
      "first_name": "John",
      "username": "johndoe"
    },
    "text": "/start"
  }
}
```

**Response:**
```json
{
  "ok": true
}
```

## Database Operations

### Save User

**Function:** `saveUser(userData)`

**Parameters:**
```javascript
{
  telegram_id: number,
  username: string,
  first_name: string,
  last_name: string
}
```

**Returns:**
```javascript
{
  success: boolean,
  data: object | null,
  error: string | null
}
```

### Create Lead

**Function:** `createLead(leadData)`

**Parameters:**
```javascript
{
  telegram_id: number,
  full_name: string,
  phone_number: string,
  service_type: string,
  additional_notes: string | null
}
```

**Returns:**
```javascript
{
  success: boolean,
  data: object | null,
  error: string | null
}
```

### Get Latest Leads

**Function:** `getLatestLeads(limit)`

**Parameters:**
- `limit` (number): Number of leads to fetch (default: 20)

**Returns:**
```javascript
{
  success: boolean,
  data: array | null,
  error: string | null
}
```

### Get All Leads

**Function:** `getAllLeads()`

**Returns:**
```javascript
{
  success: boolean,
  data: array | null,
  error: string | null
}
```

## Bot Commands

### User Commands

#### /start
- **Description:** Initialize bot and show main menu
- **Access:** All users
- **Response:** Welcome message with inline keyboard

#### /help
- **Description:** Show help information
- **Access:** All users
- **Response:** List of available commands

### Admin Commands

#### /leads
- **Description:** View latest 20 leads
- **Access:** Admin only
- **Response:** Formatted list of leads

#### /export
- **Description:** Export all leads as CSV
- **Access:** Admin only
- **Response:** CSV file attachment

## Callback Queries

### book_service
- **Trigger:** "Book a Service" button
- **Action:** Enter booking scene

### about_agency
- **Trigger:** "About HJ Family Agency" button
- **Action:** Show agency information

### contact_admin
- **Trigger:** "Contact Admin" button
- **Action:** Show contact information

### back_to_menu
- **Trigger:** "Back to Menu" button
- **Action:** Return to main menu

### service_{serviceName}
- **Trigger:** Service selection button
- **Action:** Store selected service and continue booking

## Validation Rules

### Phone Number
- **Format:** International format with or without +
- **Examples:** 
  - `+1234567890`
  - `1234567890`
  - `+44 20 1234 5678`
- **Min Length:** 10 digits
- **Max Length:** 15 digits

### Full Name
- **Min Length:** 2 characters
- **Max Length:** 100 characters
- **Allowed Characters:** Letters, spaces, hyphens, apostrophes
- **Pattern:** `/^[a-zA-Z\s\-']+$/`

### Additional Notes
- **Max Length:** 1000 characters
- **Sanitization:** HTML tags removed
- **Optional:** Can be skipped

## Error Handling

All functions return a standardized error format:

```javascript
{
  success: false,
  error: "Error message here"
}
```

### Common Errors

- **Invalid phone number:** Phone validation failed
- **Invalid name:** Name validation failed
- **Database error:** Supabase connection or query failed
- **Unauthorized:** User is not an admin
- **Webhook error:** Failed to process Telegram update

## Rate Limiting

Telegram API limits:
- **Messages:** 30 messages per second
- **Webhooks:** 1 request per second per chat

## Security

### Admin Verification
```javascript
function isAdmin(userId) {
  return config.adminIds.includes(userId);
}
```

### Input Sanitization
```javascript
function sanitizeText(text, maxLength = 500) {
  let sanitized = text.trim().substring(0, maxLength);
  sanitized = sanitized.replace(/<[^>]*>/g, '');
  return sanitized;
}
```

## Environment Variables

| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `BOT_TOKEN` | string | Yes | Telegram bot token |
| `WEBHOOK_DOMAIN` | string | Yes* | Webhook domain URL |
| `WEBHOOK_PATH` | string | No | Webhook path (default: /api/webhook) |
| `ADMIN_IDS` | string | Yes | Comma-separated admin IDs |
| `SUPABASE_URL` | string | Yes | Supabase project URL |
| `SUPABASE_ANON_KEY` | string | Yes | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | string | Yes | Supabase service role key |

*Required for production webhook mode

## Webhook Setup

### Set Webhook
```bash
curl -X POST "https://api.telegram.org/bot<BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://your-domain.com/api/webhook"}'
```

### Get Webhook Info
```bash
curl "https://api.telegram.org/bot<BOT_TOKEN>/getWebhookInfo"
```

### Delete Webhook
```bash
curl "https://api.telegram.org/bot<BOT_TOKEN>/deleteWebhook"
```

## Testing

### Test Webhook Locally

Use ngrok for local testing:

```bash
ngrok http 3000
```

Then set webhook to ngrok URL:
```
https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=https://your-ngrok-url.ngrok.io/api/webhook
```

### Test Database Connection

```javascript
const { supabase } = require('./src/database/supabase');

async function testConnection() {
  const { data, error } = await supabase
    .from('users')
    .select('count');
  
  console.log(data, error);
}
```

## Performance

### Response Times
- **Webhook processing:** < 100ms
- **Database queries:** < 200ms
- **CSV export:** < 2s (for 1000 leads)

### Optimization Tips
- Use indexes on frequently queried columns
- Limit message length to avoid Telegram API errors
- Cache frequently accessed data
- Use connection pooling for database

## Monitoring

### Logs

Check logs for debugging:

```javascript
console.log('User started bot:', ctx.from.id);
console.error('Error in handler:', error);
```

### Metrics to Track
- Total users
- Total leads
- Conversion rate
- Response time
- Error rate
- Active users (daily/weekly/monthly)

## Future API Extensions

Planned endpoints for future features:

- `GET /api/stats` - Get bot statistics
- `POST /api/payment` - Process payments
- `GET /api/leads/:id` - Get specific lead
- `PATCH /api/leads/:id` - Update lead status
- `GET /api/analytics` - Get analytics data
