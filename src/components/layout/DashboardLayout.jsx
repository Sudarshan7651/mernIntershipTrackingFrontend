import './DashboardLayout.css';

export default function DashboardLayout({ 
  sidebar, 
  header, 
  children, 
  className = '' 
}) {
  return (
    <div className={`dashboard-layout ${className}`}>
      {sidebar && <div className="layout-sidebar">{sidebar}</div>}
      <div className="layout-main">
        {header && <div className="layout-header">{header}</div>}
        <div className="layout-content">
          {children}
        </div>
      </div>
    </div>
  );
}
