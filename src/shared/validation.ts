export interface ValidationError {
  field: string;
  message: string;
}

export class Validator {
  static validateEmail(email: string): ValidationError | null {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return { field: 'email', message: 'Email address is required.' };
    }
    if (!emailRegex.test(email)) {
      return { field: 'email', message: 'Invalid email address format.' };
    }
    return null;
  }

  static validatePhone(phone: string): ValidationError | null {
    if (!phone) return null; // Optional
    const clean = phone.replace(/[^0-9+]/g, '');
    if (clean.length < 8) {
      return { field: 'phone', message: 'Phone number is too short.' };
    }
    return null;
  }

  static validateRequired(value: string, fieldName: string): ValidationError | null {
    if (!value || value.trim().length === 0) {
      return { field: fieldName, message: `${fieldName} is a required parameter.` };
    }
    return null;
  }
}
