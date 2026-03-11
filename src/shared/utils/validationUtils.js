/**
 * Validation Utility Service
 * ----------------------------------------
 * Centralized validation helpers for forms,
 * user input, and data validation.
 */

/* ------------------ EMAIL VALIDATION ------------------ */

/**
 * Validates email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
export const validateEmail = (email) => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
};

/**
 * Gets email validation error message
 * @param {string} email - Email to validate
 * @returns {string|null} - Error message or null if valid
 */
export const getEmailError = (email) => {
    if (!email) return 'Email is required';
    if (!validateEmail(email)) return 'Please enter a valid email address';
    return null;
};

/* ------------------ PASSWORD VALIDATION ------------------ */

/**
 * Validates password requirements
 * @param {string} password - Password to validate
 * @param {number} minLength - Minimum length (default: 6)
 * @returns {boolean} - True if valid password
 */
export const validatePassword = (password, minLength = 6) => {
    if (!password) return false;
    return password.length >= minLength;
};

/**
 * Gets password validation error message
 * @param {string} password - Password to validate
 * @param {number} minLength - Minimum length (default: 6)
 * @returns {string|null} - Error message or null if valid
 */
export const getPasswordError = (password, minLength = 6) => {
    if (!password) return 'Password is required';
    if (password.length < minLength) {
        return `Password must be at least ${minLength} characters`;
    }
    return null;
};

/* ------------------ PHONE VALIDATION ------------------ */

/**
 * Validates phone number (10 digits)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid phone number
 */
export const validatePhone = (phone) => {
    if (!phone) return false;
    const cleanPhone = phone.replace(/\D/g, ''); // Remove non-digits
    return cleanPhone.length === 10 && /^\d+$/.test(cleanPhone);
};

/**
 * Gets phone validation error message
 * @param {string} phone - Phone to validate
 * @returns {string|null} - Error message or null if valid
 */
export const getPhoneError = (phone) => {
    if (!phone) return 'Phone number is required';
    if (!validatePhone(phone)) {
        return 'Please enter a valid 10-digit phone number';
    }
    return null;
};

/* ------------------ NAME VALIDATION ------------------ */

/**
 * Validates name (not empty, min 2 characters)
 * @param {string} name - Name to validate
 * @returns {boolean} - True if valid name
 */
export const validateName = (name) => {
    if (!name) return false;
    return name.trim().length >= 2;
};

/**
 * Gets name validation error message
 * @param {string} name - Name to validate
 * @param {string} fieldLabel - Label for the field (default: 'Name')
 * @returns {string|null} - Error message or null if valid
 */
export const getNameError = (name, fieldLabel = 'Name') => {
    if (!name) return `${fieldLabel} is required`;
    if (name.trim().length < 2) {
        return `${fieldLabel} must be at least 2 characters`;
    }
    return null;
};

/* ------------------ GENERIC VALIDATION ------------------ */

/**
 * Validates required field
 * @param {string} value - Value to validate
 * @returns {boolean} - True if not empty
 */
export const validateRequired = (value) => {
    if (value === null || value === undefined) return false;
    return value.toString().trim().length > 0;
};

/**
 * Gets required field error message
 * @param {string} value - Value to validate
 * @param {string} fieldLabel - Label for the field
 * @returns {string|null} - Error message or null if valid
 */
export const getRequiredError = (value, fieldLabel) => {
    if (!validateRequired(value)) {
        return `${fieldLabel} is required`;
    }
    return null;
};

/* ------------------ FORM VALIDATION HELPER ------------------ */

/**
 * Validates an entire form object
 * @param {object} form - Form data object
 * @param {object} rules - Validation rules object
 * @returns {object} - Object with field errors (empty if valid)
 * 
 * Example usage:
 * const rules = {
 *   email: (value) => getEmailError(value),
 *   password: (value) => getPasswordError(value),
 * };
 * const errors = validateForm(formData, rules);
 */
export const validateForm = (form, rules) => {
    const errors = {};

    Object.keys(rules).forEach((field) => {
        const validator = rules[field];
        const error = validator(form[field]);
        if (error) {
            errors[field] = error;
        }
    });

    return errors;
};

/**
 * Checks if form has any errors
 * @param {object} errors - Errors object from validateForm
 * @returns {boolean} - True if form is valid (no errors)
 */
export const isFormValid = (errors) => {
    return Object.keys(errors).length === 0;
};
