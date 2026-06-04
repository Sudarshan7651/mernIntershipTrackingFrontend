import { Link } from 'react-router-dom';
import './DashboardSidebar.css';

export default function DashboardSidebar({ 
  items = [], 
  activeItem, 
  onItemClick, 
  brandName = 'Dashboard',
  brandSubtitle = '',
  footer
}) {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-brand">{brandName}</h2>
        {brandSubtitle && <p className="sidebar-subtitle">{brandSubtitle}</p>}
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => (
          <button
            key={item.id}
            className={`sidebar-item ${activeItem === item.id ? 'active' : ''}`}
            onClick={() => onItemClick(item.id)}
          >
            {item.icon && <span className="sidebar-icon">{item.icon}</span>}
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>

      {footer && <div className="sidebar-footer">{footer}</div>}
    </aside>
  );
}
