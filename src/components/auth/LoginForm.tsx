import Button from "../common/Button";
import { useState } from "react";
import type { FormEvent } from "react";


import Input from "../common/Input";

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
      <div>
        <Input
          id="fullName"
          name="fullName"
          label="أدخل الاسم الكامل"
          autoComplete="username"
          placeholder="محمد"
          disabled={isLoading}
          value={credentials.fullName}
          error={errors.fullName}
          onChange={(next) => {
            setCredentials((previous) => ({
              ...previous,
              fullName: next,
            }));

            setErrors((previous) => ({
              ...previous,
              fullName: undefined,
            }));
          }}
        />
      </div>

      {/* Password */}
      <div>
        <Input
          id="password"
          name="password"
          kind="password"
          label="أدخل كلمة المرور"
          placeholder="••••••••"
          autoComplete="current-password"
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
      <Button variant="Primary" size="Large" loading={isLoading}
        type="submit"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
      </Button>
    </form>
  );
};

export default LoginForm;
