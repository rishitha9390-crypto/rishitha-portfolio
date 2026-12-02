import { Info, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <Info size={18} className="toast-icon" aria-hidden="true" />
      <p className="toast-message">{message}</p>
      <button
        type="button"
        className="toast-close"
        aria-label="Dismiss notification"
        onClick={onClose}
      >
        <X size={16} />
      </button>
    </div>
  );
}
