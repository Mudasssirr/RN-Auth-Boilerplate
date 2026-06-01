export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Returns true if the provided email is valid, false otherwise.
 */
export const isValidEmail = (email: string): boolean => {
    return EMAIL_REGEX.test(email.toLowerCase().trim());
};