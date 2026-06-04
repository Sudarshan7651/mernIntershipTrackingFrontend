export default function Alert({ type = 'info', children, title }) {
  const alertClass = `alert alert-${type}`;
  
  return (
    <div className={alertClass}>
      {title && <strong>{title}</strong>}
      {children}
    </div>
  );
}
