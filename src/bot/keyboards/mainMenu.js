/**
 * Main Menu Keyboard
 * Inline keyboard for the main menu
 */

const { Markup } = require('telegraf');

/**
 * Get main menu keyboard
 * @returns {Object} - Telegraf inline keyboard markup
 */
function getMainMenuKeyboard() {
    return Markup.inlineKeyboard([
        [Markup.button.callback('📅 Book a Service', 'book_service')],
        [Markup.button.callback('📞 Contact Admin', 'contact_admin')],
        [Markup.button.callback('ℹ️ About HJ Family Agency', 'about_agency')]
    ]);
}

/**
 * Get service selection keyboard
 * @param {Array} services - Array of service names
 * @returns {Object} - Telegraf inline keyboard markup
 */
function getServiceSelectionKeyboard(services) {
    const buttons = services.map(service =>
        [Markup.button.callback(service, `service_${service}`)]
    );

    // Add back button
    buttons.push([Markup.button.callback('⬅️ Back to Menu', 'back_to_menu')]);

    return Markup.inlineKeyboard(buttons);
}

/**
 * Get back to menu keyboard
 * @returns {Object} - Telegraf inline keyboard markup
 */
function getBackToMenuKeyboard() {
    return Markup.inlineKeyboard([
        [Markup.button.callback('⬅️ Back to Menu', 'back_to_menu')]
    ]);
}

/**
 * Get confirmation keyboard
 * @returns {Object} - Telegraf inline keyboard markup
 */
function getConfirmationKeyboard() {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback('✅ Confirm', 'confirm_booking'),
            Markup.button.callback('❌ Cancel', 'cancel_booking')
        ]
    ]);
}

module.exports = {
    getMainMenuKeyboard,
    getServiceSelectionKeyboard,
    getBackToMenuKeyboard,
    getConfirmationKeyboard
};
