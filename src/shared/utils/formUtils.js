/**
 * Form Handling Utility Service
 * ----------------------------------------
 * Reusable helpers for managing form state,
 * validation, and error handling.
 */

import { useState } from 'react';

/**
 * Custom hook for form state management with validation
 * @param {object} initialState - Initial form values
 * @param {object} validationRules - Validation rules for each field
 * @returns {object} - Form state, handlers, and validation
 * 
 * Example usage:
 * const { form, errors, handleChange, validateForm, resetForm } = useForm(
 *   { email: '', password: '' },
 *   {
 *     email: (value) => getEmailError(value),
 *     password: (value) => getPasswordError(value),
 *   }
 * );
 */
export const useForm = (initialState = {}, validationRules = {}) => {
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});

    /**
     * Handle input change and clear error for that field
     */
    const handleChange = (name, value) => {
        setForm((prev) => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    /**
     * Handle multiple fields at once
     */
    const handleChangeMultiple = (updates) => {
        setForm((prev) => ({ ...prev, ...updates }));
    };

    /**
     * Set a specific error
     */
    const setError = (name, error) => {
        setErrors((prev) => ({ ...prev, [name]: error }));
    };

    /**
     * Set multiple errors
     */
    const setMultipleErrors = (newErrors) => {
        setErrors(newErrors);
    };

    /**
     * Clear all errors
     */
    const clearErrors = () => {
        setErrors({});
    };

    /**
     * Clear specific field error
     */
    const clearError = (name) => {
        setErrors((prev) => {
            const newErrors = { ...prev };
            delete newErrors[name];
            return newErrors;
        });
    };

    /**
     * Validate entire form based on provided rules
     * @returns {boolean} - True if form is valid
     */
    const validateForm = () => {
        const newErrors = {};

        Object.keys(validationRules).forEach((field) => {
            const validator = validationRules[field];
            const error = validator(form[field]);
            if (error) {
                newErrors[field] = error;
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    /**
     * Validate a single field
     */
    const validateField = (name) => {
        if (validationRules[name]) {
            const error = validationRules[name](form[name]);
            if (error) {
                setError(name, error);
                return false;
            } else {
                clearError(name);
                return true;
            }
        }
        return true;
    };

    /**
     * Reset form to initial state
     */
    const resetForm = () => {
        setForm(initialState);
        setErrors({});
    };

    /**
     * Check if form is valid (no errors)
     */
    const isValid = Object.keys(errors).length === 0;

    /**
     * Check if form has been modified
     */
    const isDirty = JSON.stringify(form) !== JSON.stringify(initialState);

    return {
        form,
        errors,
        handleChange,
        handleChangeMultiple,
        setError,
        setMultipleErrors,
        clearError,
        clearErrors,
        validateForm,
        validateField,
        resetForm,
        isValid,
        isDirty,
    };
};

/**
 * Custom hook for managing loading states
 * @param {object} initialState - Initial loading states
 * @returns {object} - Loading state and setters
 * 
 * Example usage:
 * const { loading, setLoading, setLoadingMultiple } = useLoading({
 *   submit: false,
 *   google: false,
 * });
 */
export const useLoading = (initialState = {}) => {
    const [loading, setLoadingState] = useState(initialState);

    const setLoading = (name, value) => {
        setLoadingState((prev) => ({ ...prev, [name]: value }));
    };

    const setLoadingMultiple = (updates) => {
        setLoadingState((prev) => ({ ...prev, ...updates }));
    };

    const resetLoading = () => {
        setLoadingState(initialState);
    };

    return {
        loading,
        setLoading,
        setLoadingMultiple,
        resetLoading,
    };
};
