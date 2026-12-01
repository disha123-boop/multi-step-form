const steps = ["Personal info", "Account details", "Review"];

export default function ProgressSteps({ currentStep }) {
  return (
    <nav className="progress-nav" aria-label="Registration progress">
      <ol className="progress-list">
        {steps.map((step, index) => {
          const number = index + 1;
          const state =
            number < currentStep ? "complete" : number === currentStep ? "active" : "upcoming";

          return (
            <li
              className={`progress-step progress-${state}`}
              key={step}
              aria-current={number === currentStep ? "step" : undefined}
            >
              <span className="progress-circle" aria-hidden="true">
                {state === "complete" ? <CheckIcon /> : number}
              </span>
              <span className="progress-label">{step}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="m3.5 8 3 3 6-6" />
    </svg>
  );
}
