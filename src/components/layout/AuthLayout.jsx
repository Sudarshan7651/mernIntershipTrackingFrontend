import './AuthLayout.css';

export default function AuthLayout({ 
  title, 
  subtitle, 
  image,
  children 
}) {
  return (
    <div className="auth-layout">
      {image && (
        <div className="auth-image">
          {image}
        </div>
      )}
      <div className="auth-form-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        </div>
        <div className="auth-form-content">
          {children}
        </div>
      </div>
    </div>
  );
}
