/**
 * Booking Scene
 * Handles the multi-step booking flow using Telegraf Scenes
 */

const { Scenes } = require('telegraf');
const { config } = require('../config');
const { validatePhoneNumber, validateFullName, validateNotes } = require('../utils/validators');
const { getServiceSelectionKeyboard, getMainMenuKeyboard } = require('../keyboards/mainMenu');
const { createLead } = require('../../database/supabase');
const { notifyAdmins } = require('../handlers/adminHandler');

// Create booking wizard scene
const bookingScene = new Scenes.WizardScene(
    'booking',

    // Step 1: Collect full name
    async (ctx) => {
        await ctx.reply(config.messages.bookingStart);
        return ctx.wizard.next();
    },

    // Step 2: Validate name and collect phone number
    async (ctx) => {
        const fullName = ctx.message?.text;

        if (!fullName) {
            await ctx.reply('❌ Please enter your full name:');
            return;
        }

        const validation = validateFullName(fullName);
        if (!validation.valid) {
            await ctx.reply(validation.message);
            return;
        }

        // Store full name in session
        ctx.wizard.state.fullName = validation.cleaned;

        await ctx.reply('✅ Great! Now, please enter your *phone number*:\n\n(e.g., +1234567890 or 1234567890)', {
            parse_mode: 'Markdown'
        });

        return ctx.wizard.next();
    },

    // Step 3: Validate phone and show service selection
    async (ctx) => {
        const phoneNumber = ctx.message?.text;

        if (!phoneNumber) {
            await ctx.reply('❌ Please enter your phone number:');
            return;
        }

        const validation = validatePhoneNumber(phoneNumber);
        if (!validation.valid) {
            await ctx.reply(validation.message);
            return;
        }

        // Store phone number in session
        ctx.wizard.state.phoneNumber = validation.cleaned;

        await ctx.reply(
            '✅ Perfect! Now, please select the *service* you\'re interested in:',
            {
                parse_mode: 'Markdown',
                ...getServiceSelectionKeyboard(config.serviceTypes)
            }
        );

        return ctx.wizard.next();
    },

    // Step 4: Handle service selection and collect notes
    async (ctx) => {
        // This step is handled by callback query in the handler
        // If user sends text instead of clicking button
        if (ctx.message?.text) {
            await ctx.reply(
                '⚠️ Please select a service from the buttons above:',
                getServiceSelectionKeyboard(config.serviceTypes)
            );
            return;
        }

        // Wait for callback
        return;
    },

    // Step 5: Collect additional notes
    async (ctx) => {
        const notes = ctx.message?.text;

        if (!notes) {
            await ctx.reply('❌ Please enter your additional notes or type "skip" to skip:');
            return;
        }

        // Allow skipping notes
        const validation = notes.toLowerCase() === 'skip'
            ? { valid: true, cleaned: null }
            : validateNotes(notes);

        ctx.wizard.state.additionalNotes = validation.cleaned;

        // Prepare lead data
        const leadData = {
            telegram_id: ctx.from.id,
            full_name: ctx.wizard.state.fullName,
            phone_number: ctx.wizard.state.phoneNumber,
            service_type: ctx.wizard.state.serviceType,
            additional_notes: ctx.wizard.state.additionalNotes
        };

        // Save to database
        const result = await createLead(leadData);

        if (!result.success) {
            await ctx.reply(config.messages.error);
            return ctx.scene.leave();
        }

        // Send confirmation to user
        await ctx.reply(
            config.messages.thankYou,
            getMainMenuKeyboard()
        );

        // Notify admins
        await notifyAdmins(ctx, result.data);

        // Leave scene
        return ctx.scene.leave();
    }
);

// Handle service selection callback
bookingScene.action(/^service_(.+)$/, async (ctx) => {
    const service = ctx.match[1];

    // Store service type
    ctx.wizard.state.serviceType = service;

    await ctx.answerCbQuery();
    await ctx.editMessageText(
        `✅ You selected: *${service}*\n\nFinally, please share any *additional notes* or specific requirements:\n\n(Type "skip" if you don't have any)`,
        { parse_mode: 'Markdown' }
    );

    // Move to next step
    return ctx.wizard.next();
});

// Handle back to menu
bookingScene.action('back_to_menu', async (ctx) => {
    await ctx.answerCbQuery();
    await ctx.editMessageText(
        config.messages.welcome,
        {
            parse_mode: 'Markdown',
            ...getMainMenuKeyboard()
        }
    );
    return ctx.scene.leave();
});

module.exports = bookingScene;
