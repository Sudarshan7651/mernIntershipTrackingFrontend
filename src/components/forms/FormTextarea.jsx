export default function FormTextarea({ 
  label, 
  placeholder, 
  required = false, 
  error, 
  help,
  value,
  onChange,
  disabled = false,
  rows = 4,
  ...props 
}) {
  return (
    <div className="form-group">
      {label && (
        <label className={`form-label ${required ? 'required' : ''}`}>
          {label}
        </label>
      )}
      <textarea
        className="form-textarea"
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        disabled={disabled}
        rows={rows}
        {...props}
      />
      {error && <div className="form-error">{error}</div>}
      {help && <div className="form-help">{help}</div>}
    </div>
  );
}
