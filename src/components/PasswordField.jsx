import { useState } from "react";

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  error,
}) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className={`password-input-wrap${error ? " field-input-error" : ""}`}>
        <input
          className="password-input"
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={id === "password" ? "At least 8 characters" : "Enter your password again"}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
        <button
          className="password-toggle"
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
          <span>{visible ? "Hide" : "Show"}</span>
        </button>
      </div>
      {error && (
        <p className="field-error" id={errorId} role="alert">
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}
    </div>
  );
}

function EyeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M2.5 10s2.7-4.5 7.5-4.5 7.5 4.5 7.5 4.5-2.7 4.5-7.5 4.5S2.5 10 2.5 10Z" />
      <circle cx="10" cy="10" r="2" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m3 3 14 14M8.6 5.7a7.8 7.8 0 0 1 1.4-.2c4.8 0 7.5 4.5 7.5 4.5a12 12 0 0 1-2.1 2.5M6.3 6.7C3.9 8 2.5 10 2.5 10S5.2 14.5 10 14.5c.6 0 1.1-.1 1.6-.2" />
      <path d="M8.6 8.6a2 2 0 0 0 2.8 2.8" />
    </svg>
  );
}
