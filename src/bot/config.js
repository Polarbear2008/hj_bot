/**
 * Bot Configuration
 * Central configuration file for the Telegram bot
 */

require('dotenv').config();

const config = {
    // Bot token from BotFather
    botToken: process.env.BOT_TOKEN,

    // Webhook configuration
    webhook: {
        domain: process.env.WEBHOOK_DOMAIN,
        path: process.env.WEBHOOK_PATH || '/api/webhook',
        port: process.env.PORT || 3000
    },

    // Admin user IDs (comma-separated in .env)
    adminIds: process.env.ADMIN_IDS
        ? process.env.ADMIN_IDS.split(',').map(id => parseInt(id.trim()))
        : [],

    // Service types available for booking
    serviceTypes: [
        '📱 Social Media Management',
        '🎨 Graphic Design',
        '📹 Video Production',
        '💼 Business Consulting',
        '🌐 Web Development',
        '📊 Digital Marketing',
        '✍️ Content Writing',
        '📸 Photography'
    ],

    // Bot messages
    messages: {
        welcome: `👋 *Welcome to HJ Family Agency!*\n\nWe're a full-service digital agency helping businesses grow and succeed.\n\nHow can we help you today?`,

        about: `🏢 *About HJ Family Agency*\n\nWe are a premier digital agency specializing in:\n\n📱 Social Media Management\n🎨 Creative Design\n📹 Video Production\n💼 Business Strategy\n🌐 Web Development\n📊 Marketing Solutions\n\nWith years of experience and hundreds of satisfied clients, we're here to take your business to the next level!\n\n✨ *Our Mission:* Empowering businesses through innovative digital solutions.\n\n📧 Contact us anytime for a free consultation!`,

        contactAdmin: `📞 *Contact Information*\n\n📧 Email: contact@hj-family.com\n📱 Phone: +998 (90) 123-4567\n🌐 Website: hj-family.com\n\n💬 You can also send us a message here and our team will get back to you within 24 hours!`,

        bookingStart: `📋 *Let's get started with your booking!*\n\nI'll need to collect some information from you. This will only take a minute.\n\nFirst, please enter your *full name*:`,

        thankYou: `✅ *Thank you for your submission!*\n\nOur team has received your request and will contact you shortly.\n\nWe typically respond within 24 hours during business days.\n\nIs there anything else we can help you with?`,

        adminOnly: `⛔️ This command is only available to administrators.`,

        error: `❌ Oops! Something went wrong. Please try again or contact support.`
    }
};

/**
 * Check if user is an admin
 * @param {number} userId - Telegram user ID
 * @returns {boolean} - True if user is admin
 */
function isAdmin(userId) {
    return config.adminIds.includes(userId);
}

/**
 * Validate configuration
 */
function validateConfig() {
    const required = ['botToken'];
    const missing = required.filter(key => !config[key]);

    if (missing.length > 0) {
        throw new Error(`Missing required configuration: ${missing.join(', ')}`);
    }

    if (config.adminIds.length === 0) {
        console.warn('⚠️  Warning: No admin IDs configured. Admin features will be unavailable.');
    }
}

module.exports = {
    config,
    isAdmin,
    validateConfig
};
