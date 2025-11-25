/**
 * Telegram Bot Main Entry Point
 * HJ Family Agency Bot
 */

const { Telegraf, Scenes, session } = require('telegraf');
const { config, validateConfig } = require('./config');
const { handleStart, handleAbout, handleContact, handleBackToMenu } = require('./handlers/startHandler');
const { handleLeads, handleExport } = require('./handlers/adminHandler');
const bookingScene = require('./scenes/bookingScene');

// Validate configuration
validateConfig();

// Initialize bot
const bot = new Telegraf(config.botToken);

// Create stage for scenes
const stage = new Scenes.Stage([bookingScene]);

// Middleware
bot.use(session());
bot.use(stage.middleware());

// Error handling middleware
bot.catch((err, ctx) => {
    console.error('Bot error:', err);
    ctx.reply(config.messages.error).catch(console.error);
});

// ============================================
// COMMAND HANDLERS
// ============================================

// Start command
bot.command('start', handleStart);

// Admin commands
bot.command('leads', handleLeads);
bot.command('export', handleExport);

// Help command
bot.command('help', async (ctx) => {
    const helpMessage = `
🤖 *HJ Family Agency Bot - Help*

*Available Commands:*
/start - Start the bot and show main menu
/help - Show this help message

*For Admins:*
/leads - View latest 20 leads
/export - Export all leads as CSV

*Main Features:*
📅 Book a Service - Submit a service request
📞 Contact Admin - Get contact information
ℹ️ About - Learn about HJ Family Agency

Need assistance? Contact our support team!
  `.trim();

    await ctx.reply(helpMessage, { parse_mode: 'Markdown' });
});

// ============================================
// CALLBACK QUERY HANDLERS
// ============================================

// Book service - enter booking scene
bot.action('book_service', async (ctx) => {
    await ctx.answerCbQuery();
    await ctx.scene.enter('booking');
});

// About agency
bot.action('about_agency', handleAbout);

// Contact admin
bot.action('contact_admin', handleContact);

// Back to menu
bot.action('back_to_menu', handleBackToMenu);

// ============================================
// MESSAGE HANDLERS
// ============================================

// Handle any text message (fallback)
bot.on('text', async (ctx) => {
    // If not in a scene, show main menu
    if (!ctx.scene.current) {
        await ctx.reply(
            '👋 Use /start to see the main menu or /help for available commands.',
            { parse_mode: 'Markdown' }
        );
    }
});

// ============================================
// BOT LAUNCH
// ============================================

/**
 * Start bot in webhook mode
 * Used for production deployment
 */
async function startWebhook() {
    try {
        const webhookUrl = `${config.webhook.domain}${config.webhook.path}`;

        console.log('🚀 Starting bot in webhook mode...');
        console.log(`📡 Webhook URL: ${webhookUrl}`);

        // Set webhook
        await bot.telegram.setWebhook(webhookUrl);

        console.log('✅ Webhook set successfully!');
        console.log('🤖 Bot is ready to receive updates via webhook');

        return bot;
    } catch (error) {
        console.error('❌ Failed to start webhook:', error);
        throw error;
    }
}

/**
 * Start bot in polling mode
 * Used for local development
 */
async function startPolling() {
    try {
        console.log('🚀 Starting bot in polling mode...');

        // Remove webhook if exists
        await bot.telegram.deleteWebhook();

        // Launch bot
        await bot.launch();

        console.log('✅ Bot started successfully!');
        console.log('🤖 Bot is running in polling mode');

        // Enable graceful stop
        process.once('SIGINT', () => bot.stop('SIGINT'));
        process.once('SIGTERM', () => bot.stop('SIGTERM'));
    } catch (error) {
        console.error('❌ Failed to start bot:', error);
        throw error;
    }
}

// Export bot and start functions
module.exports = {
    bot,
    startWebhook,
    startPolling
};

// If running directly (not imported), start in polling mode
if (require.main === module) {
    startPolling();
}
