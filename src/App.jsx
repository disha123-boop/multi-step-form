import { useState } from "react";
import FormField from "./components/FormField.jsx";
import PasswordField from "./components/PasswordField.jsx";
import ProgressSteps from "./components/ProgressSteps.jsx";
import ReviewItem from "./components/ReviewItem.jsx";
import SuccessScreen from "./components/SuccessScreen.jsx";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  username: "",
  password: "",
  confirmPassword: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^\+?[\d\s().-]+$/;

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name] && !(name === "password" && current.confirmPassword)) return current;
      const nextErrors = { ...current };
      delete nextErrors[name];
      if (name === "password" && form.confirmPassword) {
        nextErrors.confirmPassword =
          value === form.confirmPassword ? "" : "Passwords do not match.";
      }
      if (name === "confirmPassword") {
        nextErrors.confirmPassword =
          value === form.password ? "" : "Passwords do not match.";
      }
      return nextErrors;
    });
  }

  function validateStep(step) {
    const nextErrors = {};

    if (step === 1) {
      if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
      if (!form.email.trim()) nextErrors.email = "Please enter your email address.";
      else if (!emailPattern.test(form.email.trim())) {
        nextErrors.email = "Enter a valid email address, like name@example.com.";
      }

      const digits = form.phone.replace(/\D/g, "");
      if (!form.phone.trim()) nextErrors.phone = "Please enter your phone number.";
      else if (!phonePattern.test(form.phone.trim()) || digits.length < 7 || digits.length > 15) {
        nextErrors.phone = "Enter a valid phone number with 7–15 digits.";
      }
    }

    if (step === 2) {
      if (!form.username.trim()) nextErrors.username = "Please choose a username.";
      if (!form.password) nextErrors.password = "Please create a password.";
      else if (form.password.length < 8) {
        nextErrors.password = "Your password must be at least 8 characters.";
      }
      if (!form.confirmPassword) {
        nextErrors.confirmPassword = "Please confirm your password.";
      } else if (form.password !== form.confirmPassword) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }
    }

    setErrors((current) => ({ ...current, ...nextErrors }));
    return Object.keys(nextErrors).length === 0;
  }

  function goToStep(step) {
    setErrors({});
    setCurrentStep(step);
  }

  function handleNext(event) {
    event.preventDefault();
    if (validateStep(currentStep)) goToStep(currentStep + 1);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const personalInfoIsValid = validateStep(1);
    const accountDetailsAreValid = validateStep(2);

    if (!personalInfoIsValid) {
      setCurrentStep(1);
      return;
    }

    if (!accountDetailsAreValid) {
      setCurrentStep(2);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Forme home">
          <span className="brand-mark" aria-hidden="true">
            <BrandIcon />
          </span>
          <span>forme</span>
        </a>
        <p className="header-note">
          Already have an account? <a href="mailto:support@forme.example">Get in touch</a>
        </p>
      </header>

      <div className="main-layout">
        <section className="registration-card" aria-label="Create your Forme account">
          {!submitted ? (
            <>
              <div className="card-heading">
                <p className="eyebrow">A few details, then you’re in</p>
                <h1>Create your account</h1>
                <p className="heading-description">
                  Set up your profile in just a couple of minutes.
                </p>
              </div>

              <ProgressSteps currentStep={currentStep} />

              <form onSubmit={currentStep === 3 ? handleSubmit : handleNext} noValidate>
                <div className="step-content" key={currentStep}>
                  {currentStep === 1 && (
                    <section className="step-enter" aria-labelledby="step-title">
                      <div className="step-title-row">
                        <div>
                          <span className="step-kicker">STEP 01</span>
                          <h2 id="step-title">Personal information</h2>
                        </div>
                        <span className="required-note">* Required fields</span>
                      </div>
                      <div className="form-fields">
                        <FormField
                          id="fullName"
                          label="Full name"
                          value={form.fullName}
                          onChange={updateField}
                          placeholder="e.g. Alex Morgan"
                          autoComplete="name"
                          error={errors.fullName}
                        />
                        <FormField
                          id="email"
                          label="Email address"
                          type="email"
                          value={form.email}
                          onChange={updateField}
                          placeholder="you@example.com"
                          autoComplete="email"
                          inputMode="email"
                          error={errors.email}
                        />
                        <FormField
                          id="phone"
                          label="Phone number"
                          type="tel"
                          value={form.phone}
                          onChange={updateField}
                          placeholder="+1 (555) 000-0000"
                          autoComplete="tel"
                          inputMode="tel"
                          error={errors.phone}
                        />
                      </div>
                    </section>
                  )}

                  {currentStep === 2 && (
                    <section className="step-enter" aria-labelledby="step-title">
                      <div className="step-title-row">
                        <div>
                          <span className="step-kicker">STEP 02</span>
                          <h2 id="step-title">Account details</h2>
                        </div>
                        <span className="required-note">* Required fields</span>
                      </div>
                      <div className="form-fields">
                        <FormField
                          id="username"
                          label="Username"
                          value={form.username}
                          onChange={updateField}
                          placeholder="Choose a username"
                          autoComplete="username"
                          error={errors.username}
                        />
                        <PasswordField
                          id="password"
                          label="Password"
                          value={form.password}
                          onChange={updateField}
                          autoComplete="new-password"
                          error={errors.password}
                        />
                        <PasswordField
                          id="confirmPassword"
                          label="Confirm password"
                          value={form.confirmPassword}
                          onChange={updateField}
                          autoComplete="new-password"
                          error={errors.confirmPassword}
                        />
                        <p className="password-hint">
                          <LockIcon />
                          Use at least 8 characters to keep your account secure.
                        </p>
                      </div>
                    </section>
                  )}

                  {currentStep === 3 && (
                    <section className="step-enter" aria-labelledby="step-title">
                      <div className="step-title-row">
                        <div>
                          <span className="step-kicker">STEP 03</span>
                          <h2 id="step-title">Review your details</h2>
                        </div>
                        <span className="review-ready">
                          <CheckSmallIcon /> Almost done
                        </span>
                      </div>
                      <p className="review-intro">
                        Take a moment to make sure everything looks right.
                      </p>
                      <div className="review-card">
                        <div className="review-section">
                          <div className="review-section-heading">
                            <span className="review-section-icon"><PersonIcon /></span>
                            <span>Personal information</span>
                          </div>
                          <ReviewItem
                            label="Full name"
                            value={form.fullName}
                            editLabel="personal information"
                            onEdit={() => goToStep(1)}
                          />
                          <ReviewItem
                            label="Email address"
                            value={form.email}
                            onEdit={() => goToStep(1)}
                          />
                          <ReviewItem
                            label="Phone number"
                            value={form.phone}
                            onEdit={() => goToStep(1)}
                          />
                        </div>
                        <div className="review-section">
                          <div className="review-section-heading">
                            <span className="review-section-icon"><ShieldIcon /></span>
                            <span>Account details</span>
                          </div>
                          <ReviewItem
                            label="Username"
                            value={form.username}
                            editLabel="account details"
                            onEdit={() => goToStep(2)}
                          />
                          <ReviewItem label="Password" value="••••••••" />
                        </div>
                      </div>
                      <p className="privacy-note">
                        <ShieldIcon />
                        Your information is private and will never be shared.
                      </p>
                    </section>
                  )}
                </div>

                <div className={`form-actions${currentStep === 1 ? " actions-first-step" : ""}`}>
                  {currentStep > 1 && (
                    <button className="button button-secondary" type="button" onClick={() => goToStep(currentStep - 1)}>
                      <ArrowLeftIcon />
                      Previous
                    </button>
                  )}
                  {currentStep < 3 ? (
                    <button className="button button-primary" type="submit">
                      Continue
                      <ArrowRightIcon />
                    </button>
                  ) : (
                    <button className="button button-primary submit-button" type="submit">
                      Create my account
                      <ArrowRightIcon />
                    </button>
                  )}
                </div>
              </form>

              <p className="terms-note">
                By continuing, you agree to our <a href="mailto:legal@forme.example">Terms of Service</a>{" "}
                and <a href="mailto:privacy@forme.example">Privacy Policy</a>.
              </p>
            </>
          ) : (
            <SuccessScreen name={form.fullName} email={form.email} />
          )}
        </section>

        <aside className="side-panel" aria-label="Why join Forme">
          <div className="side-panel-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sparkle sparkle-one">✦</div>
            <div className="art-sparkle sparkle-two">✧</div>
            <div className="art-card">
              <span className="art-card-mark"><BrandIcon /></span>
              <span className="art-card-line line-long" />
              <span className="art-card-line line-short" />
              <span className="art-card-avatar" />
            </div>
          </div>
          <div className="side-panel-copy">
            <span className="side-overline">WELCOME TO FORME</span>
            <h2>A little space to become more you.</h2>
            <p>One thoughtful account. A more personal experience, made just for you.</p>
            <div className="side-divider" />
            <div className="side-trust">
              <span className="trust-icon"><ShieldIcon /></span>
              <span><strong>Your privacy comes first</strong><small>Always secure. Always yours.</small></span>
            </div>
          </div>
          <span className="side-panel-index">01 — 03</span>
        </aside>
      </div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Forme Studio</span>
        <span className="footer-status"><span /> Your information is protected</span>
      </footer>
    </main>
  );
}

function BrandIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none">
      <path d="M14 3.5 24.5 9.5v9L14 24.5 3.5 18.5v-9L14 3.5Z" />
      <path d="m9 12.2 5-2.9 5 2.9v5.6l-5 2.9-5-2.9v-5.6Z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M16 10H4m5 5-5-5 5-5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none">
      <rect x="3.5" y="7.5" width="11" height="8" rx="2" />
      <path d="M6 7.5V5.3a3 3 0 1 1 6 0v2.2m-3 3v1.8" />
    </svg>
  );
}

function CheckSmallIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="m3 8 3 3 7-7" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="6.5" r="3" />
      <path d="M3.8 16.5c.6-2.7 3-4.5 6.2-4.5s5.6 1.8 6.2 4.5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M10 2.5 16 5v4.4c0 3.5-2.5 6.5-6 8.1-3.5-1.6-6-4.6-6-8.1V5l6-2.5Z" />
      <path d="m7.5 9.8 1.7 1.7 3.5-3.6" />
    </svg>
  );
}
