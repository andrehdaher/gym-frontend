import { useState } from "react";
import type { FormEvent } from "react";

import { LoaderCircle } from "lucide-react";

import PasswordInput from "../common/PasswordInput";

import { validateLogin } from "../../functions/auth";

import type {
  LoginCredentials,
  LoginErrors,
} from "../../types/auth";

interface LoginFormProps {
  onSubmit: (
    credentials: LoginCredentials
  ) => void | Promise<void>;
}

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [credentials, setCredentials] =
    useState<LoginCredentials>({
      fullName: "",
      password: "",
      rememberMe: false,
    });

  const [errors, setErrors] = useState<LoginErrors>({});

  const [isLoading, setIsLoading] = useState(false);

  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isLoading) return;

    setSubmitError("");

    const validationErrors = validateLogin(credentials);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setIsLoading(true);

      await onSubmit({
        ...credentials,
        fullName: credentials.fullName.trim(),
      });
    } catch {
      setSubmitError(
        "تعذر تسجيل الدخول، يرجى المحاولة مرة أخرى"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isLoading}
      className="w-full space-y-5"
    >
      {/* Full Name */}
      <div className="space-y-2">
        <label
          htmlFor="fullName"
          className="block text-sm font-medium text-heading"
        >
          أدخل الاسم الكامل
        </label>

        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="username"
          placeholder="محمد"
          disabled={isLoading}
          value={credentials.fullName}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={
            errors.fullName
              ? "fullName-error"
              : undefined
          }
          onChange={(event) => {
            setCredentials((previous) => ({
              ...previous,
              fullName: event.target.value,
            }));

            setErrors((previous) => ({
              ...previous,
              fullName: undefined,
            }));
          }}
          className={`h-10 w-full rounded-md border
                     bg-[#F8F8F8] px-3
                     text-sm text-heading
                     outline-none transition-colors
                     focus:border-primary
                     focus:ring-1 focus:ring-primary
                     ${
                       errors.fullName
                         ? "border-danger"
                         : "border-border"
                     }`}
        />

        {errors.fullName && (
          <p
            id="fullName-error"
            role="alert"
            className="text-xs text-danger"
          >
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-heading"
        >
          أدخل كلمة المرور
        </label>

        <PasswordInput
          id="password"
          value={credentials.password}
          error={errors.password}
          disabled={isLoading}
          onChange={(value) => {
            setCredentials((previous) => ({
              ...previous,
              password: value,
            }));

            setErrors((previous) => ({
              ...previous,
              password: undefined,
            }));
          }}
        />
      </div>

      {/* Remember Me */}
      <label
        className="flex w-fit cursor-pointer
                   items-center gap-2
                   text-xs text-muted"
      >
        <input
          type="checkbox"
          checked={credentials.rememberMe}
          disabled={isLoading}
          onChange={(event) =>
            setCredentials((previous) => ({
              ...previous,
              rememberMe: event.target.checked,
            }))
          }
          className="h-4 w-4 accent-primary"
        />

        تذكر تسجيل الدخول
      </label>

      {/* Submit Error */}
      {submitError && (
        <div
          role="alert"
          className="rounded-md border border-red-200
                     bg-red-50 p-3 text-sm text-danger"
        >
          {submitError}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="flex h-12 w-full items-center
                   justify-center gap-2 rounded-md
                   bg-primary text-sm font-medium
                   text-white transition-colors
                   hover:bg-primary-hover
                   disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <LoaderCircle
              size={18}
              className="animate-spin"
            />

            جارٍ تسجيل الدخول...
          </>
        ) : (
          "تسجيل الدخول"
        )}
      </button>
    </form>
  );
};

export default LoginForm;