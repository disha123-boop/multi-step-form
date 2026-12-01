export default function ReviewItem({ label, value, onEdit, editLabel }) {
  return (
    <div className="review-item">
      <div className="review-copy">
        <span className="review-label">{label}</span>
        <span className="review-value">{value}</span>
      </div>
      {onEdit && (
        <button
          className="text-button"
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${editLabel || label}`}
        >
          Edit
        </button>
      )}
    </div>
  );
}
