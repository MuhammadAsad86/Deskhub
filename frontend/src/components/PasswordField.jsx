import React, { useState } from "react";

export default function PasswordField({
  value,
  onChange,
  placeholder = "••••••••",
  required = true
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-field">
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={
          showPassword ? "Hide password" : "Show password"
        }
      >
        {showPassword ? "◉" : "◌"}
      </button>
    </div>
  );
}