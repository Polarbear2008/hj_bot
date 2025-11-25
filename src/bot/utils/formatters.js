/**
 * Formatting Utilities
 * Functions for formatting data for display
 */

const { stringify } = require('csv-stringify/sync');

/**
 * Format lead data for display
 * @param {Object} lead - Lead object from database
 * @returns {string} - Formatted lead information
 */
function formatLead(lead) {
    const date = new Date(lead.created_at).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return `
📋 *Lead #${lead.id}*
━━━━━━━━━━━━━━━━
👤 *Name:* ${lead.full_name}
📱 *Phone:* ${lead.phone_number}
🔧 *Service:* ${lead.service_type}
📝 *Notes:* ${lead.additional_notes || 'None'}
📅 *Date:* ${date}
🔖 *Status:* ${lead.status}
━━━━━━━━━━━━━━━━
  `.trim();
}

/**
 * Format multiple leads for display
 * @param {Array} leads - Array of lead objects
 * @returns {string} - Formatted leads list
 */
function formatLeadsList(leads) {
    if (!leads || leads.length === 0) {
        return '📭 No leads found.';
    }

    const header = `📊 *Latest ${leads.length} Leads*\n\n`;
    const formattedLeads = leads.map(lead => formatLead(lead)).join('\n\n');

    return header + formattedLeads;
}

/**
 * Convert leads to CSV format
 * @param {Array} leads - Array of lead objects
 * @returns {string} - CSV string
 */
function leadsToCSV(leads) {
    if (!leads || leads.length === 0) {
        return 'No leads to export';
    }

    // Prepare data for CSV
    const records = leads.map(lead => ({
        'ID': lead.id,
        'Telegram ID': lead.telegram_id,
        'Full Name': lead.full_name,
        'Phone Number': lead.phone_number,
        'Service Type': lead.service_type,
        'Additional Notes': lead.additional_notes || '',
        'Status': lead.status,
        'Created At': new Date(lead.created_at).toISOString()
    }));

    // Generate CSV
    const csv = stringify(records, {
        header: true,
        columns: [
            'ID',
            'Telegram ID',
            'Full Name',
            'Phone Number',
            'Service Type',
            'Additional Notes',
            'Status',
            'Created At'
        ]
    });

    return csv;
}

/**
 * Escape markdown special characters
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeMarkdown(text) {
    if (!text) return '';
    return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&');
}

/**
 * Format date for display
 * @param {Date|string} date - Date to format
 * @returns {string} - Formatted date string
 */
function formatDate(date) {
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short'
    });
}

module.exports = {
    formatLead,
    formatLeadsList,
    leadsToCSV,
    escapeMarkdown,
    formatDate
};
