import React, { useState } from "react";

export default function PasswordField({
  id,
  value,
  onChange,
  placeholder = "••••••••",
  required = true
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-field">
      <input
        id={id}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete="current-password"
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={
          showPassword ? "Hide password" : "Show password"
        }
        title={
          showPassword ? "Hide password" : "Show password"
        }
      >
        {showPassword ? "◉" : "◌"}
      </button>
    </div>
  );
}