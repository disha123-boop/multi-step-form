export default function SuccessScreen({ name, email }) {
  return (
    <section className="success-screen step-enter" aria-labelledby="success-title" role="status">
      <div className="success-icon">
        <svg aria-hidden="true" viewBox="0 0 64 64" fill="none">
          <path d="m18 32 9 9 19-20" />
          <circle cx="32" cy="32" r="27" />
        </svg>
      </div>
      <p className="eyebrow success-eyebrow">You’re all set</p>
      <h1 id="success-title">Welcome aboard{name ? `, ${name.split(" ")[0]}` : ""}.</h1>
      <p className="success-description">
        Your account has been created successfully. We’ve sent a confirmation to{" "}
        <strong>{email}</strong>.
      </p>
      <div className="success-note">
        <span className="success-note-icon" aria-hidden="true">✦</span>
        <p>Your next chapter starts here. Thanks for joining Forme.</p>
      </div>
    </section>
  );
}
