/**
 * Admin Command Handlers
 * Handles admin-only commands like /leads and /export
 */

const { config, isAdmin } = require('../config');
const { getLatestLeads, getAllLeads } = require('../../database/supabase');
const { formatLeadsList, leadsToCSV, formatLead } = require('../utils/formatters');

/**
 * Handle /leads command
 * Shows latest 20 leads to admin
 * @param {Object} ctx - Telegraf context
 */
async function handleLeads(ctx) {
    try {
        // Check if user is admin
        if (!isAdmin(ctx.from.id)) {
            await ctx.reply(config.messages.adminOnly);
            return;
        }

        // Fetch latest leads
        const result = await getLatestLeads(20);

        if (!result.success) {
            await ctx.reply('❌ Failed to fetch leads. Please try again.');
            return;
        }

        // Format and send leads
        const formattedLeads = formatLeadsList(result.data);

        // Split message if too long (Telegram limit is 4096 characters)
        if (formattedLeads.length > 4000) {
            const chunks = splitMessage(formattedLeads, 4000);
            for (const chunk of chunks) {
                await ctx.reply(chunk, { parse_mode: 'Markdown' });
            }
        } else {
            await ctx.reply(formattedLeads, { parse_mode: 'Markdown' });
        }
    } catch (error) {
        console.error('Error in leads handler:', error);
        await ctx.reply(config.messages.error);
    }
}

/**
 * Handle /export command
 * Exports all leads as CSV file
 * @param {Object} ctx - Telegraf context
 */
async function handleExport(ctx) {
    try {
        // Check if user is admin
        if (!isAdmin(ctx.from.id)) {
            await ctx.reply(config.messages.adminOnly);
            return;
        }

        await ctx.reply('📊 Generating CSV export...');

        // Fetch all leads
        const result = await getAllLeads();

        if (!result.success) {
            await ctx.reply('❌ Failed to export leads. Please try again.');
            return;
        }

        if (!result.data || result.data.length === 0) {
            await ctx.reply('📭 No leads to export.');
            return;
        }

        // Convert to CSV
        const csv = leadsToCSV(result.data);

        // Create filename with timestamp
        const timestamp = new Date().toISOString().split('T')[0];
        const filename = `hj_agency_leads_${timestamp}.csv`;

        // Send CSV file
        await ctx.replyWithDocument(
            {
                source: Buffer.from(csv, 'utf-8'),
                filename: filename
            },
            {
                caption: `✅ *Export Complete*\n\nTotal leads: ${result.data.length}\nGenerated: ${new Date().toLocaleString()}`,
                parse_mode: 'Markdown'
            }
        );
    } catch (error) {
        console.error('Error in export handler:', error);
        await ctx.reply(config.messages.error);
    }
}

/**
 * Notify all admins about new lead
 * @param {Object} ctx - Telegraf context
 * @param {Object} lead - Lead data
 */
async function notifyAdmins(ctx, lead) {
    try {
        const notification = `
🔔 *New Lead Received!*

${formatLead(lead)}

👤 Submitted by: ${ctx.from.first_name} ${ctx.from.last_name || ''}
🆔 Telegram ID: ${ctx.from.id}
    `.trim();

        // Send notification to all admins
        for (const adminId of config.adminIds) {
            try {
                await ctx.telegram.sendMessage(adminId, notification, {
                    parse_mode: 'Markdown'
                });
            } catch (error) {
                console.error(`Failed to notify admin ${adminId}:`, error.message);
            }
        }
    } catch (error) {
        console.error('Error notifying admins:', error);
    }
}

/**
 * Split long message into chunks
 * @param {string} text - Text to split
 * @param {number} maxLength - Maximum length per chunk
 * @returns {Array<string>} - Array of text chunks
 */
function splitMessage(text, maxLength = 4000) {
    const chunks = [];
    let currentChunk = '';

    const lines = text.split('\n');

    for (const line of lines) {
        if ((currentChunk + line + '\n').length > maxLength) {
            chunks.push(currentChunk);
            currentChunk = line + '\n';
        } else {
            currentChunk += line + '\n';
        }
    }

    if (currentChunk) {
        chunks.push(currentChunk);
    }

    return chunks;
}

module.exports = {
    handleLeads,
    handleExport,
    notifyAdmins
};
