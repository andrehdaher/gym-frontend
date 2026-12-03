import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const PasswordInput = ({
  id,
  value,
  onChange,
  error,
  disabled = false,
}: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <input
          id={id}
          name="password"
          type={showPassword ? "text" : "password"}
          value={value}
          disabled={disabled}
          autoComplete="current-password"
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder="••••••••"
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : undefined
          }
          className={`h-10 w-full rounded-md border
                     bg-[#F8F8F8] px-3 pl-10
                     text-sm outline-none
                     transition-colors
                     focus:border-primary
                     focus:ring-1 focus:ring-primary
                     ${
                       error
                         ? "border-danger"
                         : "border-border"
                     }`}
        />

        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            setShowPassword((previous) => !previous)
          }
          aria-label={
            showPassword
              ? "إخفاء كلمة المرور"
              : "إظهار كلمة المرور"
          }
          className="absolute left-3 top-1/2
                     -translate-y-1/2 text-[#858E88]
                     hover:text-heading"
        >
          {showPassword ? (
            <EyeOff size={17} />
          ) : (
            <Eye size={17} />
          )}
        </button>
      </div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;