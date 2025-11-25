/**
 * Start Command Handler
 * Handles /start command and main menu interactions
 */

const { config } = require('../config');
const { getMainMenuKeyboard } = require('../keyboards/mainMenu');
const { saveUser } = require('../../database/supabase');

/**
 * Handle /start command
 * @param {Object} ctx - Telegraf context
 */
async function handleStart(ctx) {
    try {
        // Extract user data
        const userData = {
            telegram_id: ctx.from.id,
            username: ctx.from.username,
            first_name: ctx.from.first_name,
            last_name: ctx.from.last_name
        };

        // Save user to database
        const result = await saveUser(userData);

        if (!result.success) {
            console.error('Failed to save user:', result.error);
        }

        // Send welcome message with main menu
        await ctx.reply(
            config.messages.welcome,
            {
                parse_mode: 'Markdown',
                ...getMainMenuKeyboard()
            }
        );
    } catch (error) {
        console.error('Error in start handler:', error);
        await ctx.reply(config.messages.error);
    }
}

/**
 * Handle "About Agency" callback
 * @param {Object} ctx - Telegraf context
 */
async function handleAbout(ctx) {
    try {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            config.messages.about,
            {
                parse_mode: 'Markdown',
                reply_markup: {
                    inline_keyboard: [
                        [{ text: '⬅️ Back to Menu', callback_data: 'back_to_menu' }]
                    ]
                }
            }
        );
    } catch (error) {
        console.error('Error in about handler:', error);
        await ctx.reply(config.messages.error);
    }
}

/**
 * Handle "Contact Admin" callback
 * @param {Object} ctx - Telegraf context
 */
async function handleContact(ctx) {
    try {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            config.messages.contactAdmin,
            {
                parse_mode: 'Markdown',
                reply_markup: {
                    inline_keyboard: [
                        [{ text: '⬅️ Back to Menu', callback_data: 'back_to_menu' }]
                    ]
                }
            }
        );
    } catch (error) {
        console.error('Error in contact handler:', error);
        await ctx.reply(config.messages.error);
    }
}

/**
 * Handle "Back to Menu" callback
 * @param {Object} ctx - Telegraf context
 */
async function handleBackToMenu(ctx) {
    try {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            config.messages.welcome,
            {
                parse_mode: 'Markdown',
                ...getMainMenuKeyboard()
            }
        );
    } catch (error) {
        console.error('Error in back to menu handler:', error);
        await ctx.reply(config.messages.error);
    }
}

module.exports = {
    handleStart,
    handleAbout,
    handleContact,
    handleBackToMenu
};
