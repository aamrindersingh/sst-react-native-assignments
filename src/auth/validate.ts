export type Mode = 'signin' | 'signup';

export type FormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateForm(mode: Mode, values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const email = values.email.trim();

  if (mode === 'signup' && values.fullName.trim().length === 0) {
    errors.fullName = 'Enter your full name.';
  }
  if (email.length === 0) {
    errors.email = 'Enter your email.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (values.password.length === 0) {
    errors.password = 'Enter your password.';
  } else if (mode === 'signup' && values.password.length < 8) {
    errors.password = 'Use at least 8 characters.';
  }
  if (mode === 'signup' && values.confirmPassword !== values.password) {
    errors.confirmPassword = 'The passwords do not match.';
  }
  return errors;
}
