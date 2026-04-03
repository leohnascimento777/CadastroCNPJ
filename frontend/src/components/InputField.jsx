export default function InputField({ label, id, value, onChange, placeholder, required, disabled, type = 'text', badge }) {
  return (
    <div className="field-group">
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="required-mark"> *</span>}
        {badge && <span className={`status-badge status-${badge.toLowerCase()}`}>{badge}</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`field-input ${disabled ? 'field-input--disabled' : ''}`}
        autoComplete="off"
      />
    </div>
  );
}
