import './DashboardHeader.css';

export default function DashboardHeader({ 
  title, 
  subtitle, 
  breadcrumb = [],
  actionButtons = [],
  userInfo
}) {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        {breadcrumb.length > 0 && (
          <div className="header-breadcrumb">
            {breadcrumb.map((crumb, index) => (
              <span key={index}>
                {index > 0 && <span className="breadcrumb-sep">/</span>}
                <span className="breadcrumb-item">{crumb}</span>
              </span>
            ))}
          </div>
        )}
        <h1 className="header-title">{title}</h1>
        {subtitle && <p className="header-subtitle">{subtitle}</p>}
      </div>

      <div className="header-actions">
        {userInfo && (
          <div className="user-info">
            <span className="user-avatar">{userInfo.avatar || '👤'}</span>
            <div className="user-details">
              <p className="user-name">{userInfo.name}</p>
              {userInfo.role && <p className="user-role">{userInfo.role}</p>}
            </div>
          </div>
        )}
        {actionButtons.map((btn, index) => (
          <button 
            key={index}
            className={`header-btn ${btn.variant || 'secondary'}`}
            onClick={btn.onClick}
          >
            {btn.icon && <span className="btn-icon">{btn.icon}</span>}
            {btn.label}
          </button>
        ))}
      </div>
    </header>
  );
}
