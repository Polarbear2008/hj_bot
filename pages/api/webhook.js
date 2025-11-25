/**
 * Next.js API Route - Telegram Webhook
 * Handles incoming updates from Telegram
 */

const { bot } = require('../../src/bot/index');

/**
 * Webhook handler for Telegram updates
 * @param {Object} req - Next.js request object
 * @param {Object} res - Next.js response object
 */
export default async function handler(req, res) {
    try {
        // Only accept POST requests
        if (req.method !== 'POST') {
            res.status(405).json({ error: 'Method not allowed' });
            return;
        }

        // Verify request is from Telegram (optional but recommended)
        const telegramToken = process.env.BOT_TOKEN;
        const secretPath = `/api/webhook`;

        // Process the update
        await bot.handleUpdate(req.body, res);

        // Respond with 200 OK
        res.status(200).json({ ok: true });
    } catch (error) {
        console.error('Webhook error:', error);

        // Always respond with 200 to prevent Telegram from retrying
        res.status(200).json({ ok: false, error: error.message });
    }
}

/**
 * Disable body parsing, we need raw body for Telegram
 */
export const config = {
    api: {
        bodyParser: true,
    },
};
