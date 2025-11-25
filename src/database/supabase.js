/**
 * Supabase Database Client
 * Handles all database operations for the Telegram bot
 */

const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Save or update user information
 * @param {Object} userData - User data from Telegram
 * @returns {Promise<Object>} - Created/updated user record
 */
async function saveUser(userData) {
  try {
    const { data, error } = await supabase
      .from('users')
      .upsert({
        telegram_id: userData.telegram_id,
        username: userData.username || null,
        first_name: userData.first_name || null,
        last_name: userData.last_name || null,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'telegram_id'
      })
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error saving user:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Create a new lead from booking form
 * @param {Object} leadData - Lead information
 * @returns {Promise<Object>} - Created lead record
 */
async function createLead(leadData) {
  try {
    const { data, error } = await supabase
      .from('leads')
      .insert({
        telegram_id: leadData.telegram_id,
        full_name: leadData.full_name,
        phone_number: leadData.phone_number,
        service_type: leadData.service_type,
        additional_notes: leadData.additional_notes || null,
        status: 'new',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error creating lead:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get latest leads (for admin)
 * @param {number} limit - Number of leads to fetch
 * @returns {Promise<Array>} - Array of lead records
 */
async function getLatestLeads(limit = 20) {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error fetching leads:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get all leads for export (for admin)
 * @returns {Promise<Array>} - All lead records
 */
async function getAllLeads() {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error fetching all leads:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Check if user exists in database
 * @param {number} telegramId - Telegram user ID
 * @returns {Promise<boolean>} - True if user exists
 */
async function userExists(telegramId) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('telegram_id')
      .eq('telegram_id', telegramId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  } catch (error) {
    console.error('Error checking user existence:', error);
    return false;
  }
}

module.exports = {
  supabase,
  saveUser,
  createLead,
  getLatestLeads,
  getAllLeads,
  userExists
};
