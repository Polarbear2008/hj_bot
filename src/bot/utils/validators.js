/**
 * Validation Utilities
 * Functions for validating user input
 */

const validator = require('validator');

/**
 * Validate phone number
 * Accepts various international formats
 * @param {string} phone - Phone number to validate
 * @returns {Object} - { valid: boolean, message: string }
 */
function validatePhoneNumber(phone) {
    // Remove all spaces, dashes, and parentheses
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');

    // Check if it's a valid mobile phone (international format)
    if (validator.isMobilePhone(cleaned, 'any', { strictMode: false })) {
        return { valid: true, cleaned };
    }

    // Additional check for numbers with + prefix
    if (cleaned.startsWith('+') && cleaned.length >= 10 && /^\+\d+$/.test(cleaned)) {
        return { valid: true, cleaned };
    }

    return {
        valid: false,
        message: '❌ Invalid phone number. Please enter a valid phone number (e.g., +1234567890 or 1234567890)'
    };
}

/**
 * Validate full name
 * Must be at least 2 characters and contain only letters and spaces
 * @param {string} name - Name to validate
 * @returns {Object} - { valid: boolean, message: string }
 */
function validateFullName(name) {
    const trimmed = name.trim();

    if (trimmed.length < 2) {
        return {
            valid: false,
            message: '❌ Name is too short. Please enter your full name (at least 2 characters).'
        };
    }

    if (trimmed.length > 100) {
        return {
            valid: false,
            message: '❌ Name is too long. Please enter a valid name (max 100 characters).'
        };
    }

    // Allow letters, spaces, hyphens, and apostrophes
    if (!/^[a-zA-Z\s\-']+$/.test(trimmed)) {
        return {
            valid: false,
            message: '❌ Name can only contain letters, spaces, hyphens, and apostrophes.'
        };
    }

    return { valid: true, cleaned: trimmed };
}

/**
 * Sanitize text input
 * Remove potentially harmful characters
 * @param {string} text - Text to sanitize
 * @param {number} maxLength - Maximum length
 * @returns {string} - Sanitized text
 */
function sanitizeText(text, maxLength = 500) {
    if (!text) return '';

    // Trim and limit length
    let sanitized = text.trim().substring(0, maxLength);

    // Remove any HTML tags
    sanitized = sanitized.replace(/<[^>]*>/g, '');

    return sanitized;
}

/**
 * Validate additional notes
 * @param {string} notes - Notes to validate
 * @returns {Object} - { valid: boolean, cleaned: string }
 */
function validateNotes(notes) {
    const cleaned = sanitizeText(notes, 1000);
    return { valid: true, cleaned };
}

module.exports = {
    validatePhoneNumber,
    validateFullName,
    sanitizeText,
    validateNotes
};
