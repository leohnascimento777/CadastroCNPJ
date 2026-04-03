function formatCnpj(value) {
  const digits = value.replace(/\D/g, '').slice(0, 14);
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

export default function CnpjField({ value, onChange, loading, error }) {
  function handleChange(e) {
    const formatted = formatCnpj(e.target.value);
    onChange(formatted);
  }

  return (
    <div className="field-group">
      <label htmlFor="cnpj" className="field-label">
        CNPJ <span className="required-mark">*</span>
      </label>
      <div className="cnpj-wrapper">
        <input
          id="cnpj"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="00.000.000/0000-00"
          className={`field-input ${error ? 'field-input--error' : ''}`}
          autoComplete="off"
          maxLength={18}
        />
        {loading && (
          <span className="cnpj-spinner" aria-label="Consultando CNPJ...">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          </span>
        )}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
