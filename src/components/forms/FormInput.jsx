export default function FormInput({ 
  label, 
  type = 'text', 
  placeholder, 
  required = false, 
  error, 
  help,
  value,
  onChange,
  disabled = false,
  ...props 
}) {
  return (
    <div className="form-group">
      {label && (
        <label className={`form-label ${required ? 'required' : ''}`}>
          {label}
        </label>
      )}
      <input
        type={type}
        className="form-input"
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />
      {error && <div className="form-error">{error}</div>}
      {help && <div className="form-help">{help}</div>}
    </div>
  );
}
