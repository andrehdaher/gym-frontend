import type {
  LoginCredentials,
  LoginErrors,
} from "../types/auth";

export const validateLogin = (
  credentials: LoginCredentials
): LoginErrors => {
  const errors: LoginErrors = {};

  if (!credentials.fullName.trim()) {
    errors.fullName = "يرجى إدخال الاسم الكامل";
  }

  if (!credentials.password) {
    errors.password = "يرجى إدخال كلمة المرور";
  }

  return errors;
};