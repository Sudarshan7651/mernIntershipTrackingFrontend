# Frontend Setup & Development Guide

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── common/         # UI components
│   │   ├── forms/          # Form components
│   │   └── layout/         # Layout components
│   ├── pages/              # Page components
│   │   ├── auth/           # Authentication
│   │   ├── student/        # Student pages
│   │   ├── teacher/        # Teacher pages
│   │   ├── admin/          # Admin pages
│   │   ├── college/        # College pages
│   │   └── shared/         # Shared pages
│   ├── context/            # React context
│   ├── services/           # API services
│   ├── styles/             # Global styles
│   ├── assets/             # Images, etc
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point
├── public/                 # Static files
├── vite.config.js          # Vite config
├── package.json            # Dependencies
└── README.md               # Project README
```

## Development Workflow

### 1. **Creating a New Page**
```jsx
import { DashboardLayout, DashboardSidebar, DashboardHeader } from '../../components/layout';
import { Card, Button, Alert } from '../../components/common';
import { FormInput } from '../../components/forms';

export default function NewPage() {
  return (
    <DashboardLayout 
      sidebar={<DashboardSidebar ... />}
      header={<DashboardHeader ... />}
    >
      {/* Page content */}
    </DashboardLayout>
  );
}
```

### 2. **Adding a Form**
```jsx
<FormInput
  label="Email"
  type="email"
  placeholder="Enter email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  error={errors.email}
/>
```

### 3. **Using Cards**
```jsx
<Card 
  header={<h3>Card Title</h3>}
  footer={<Button>Action</Button>}
>
  Card content here
</Card>
```

## Styling Guidelines

### Use CSS Variables
```css
/* Instead of hard-coded colors */
color: var(--primary-color);
padding: var(--spacing-lg);
border-radius: var(--radius-lg);
```

### Use Utility Classes
```jsx
<div className="grid-2 gap-lg">
  <Card>Content 1</Card>
  <Card>Content 2</Card>
</div>
```

### Responsive Design
```css
/* Mobile first approach */
.my-class {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .my-class {
    grid-template-columns: 2fr 1fr;
  }
}
```

## Component Best Practices

### ✅ DO
- Use components instead of inline divs
- Props for customization
- Consistent naming conventions
- Reuse existing components
- Proper TypeScript types (if using TS)
- Accessibility first
- Mobile responsive

### ❌ DON'T
- Hard-code colors
- Inline styles in JSX
- Duplicate component code
- Skip accessibility
- Ignore responsive design
- Use non-semantic HTML

## Common Tasks

### Add a New Button Variant
1. Update `styles/globals.css` - add `.btn-variant` class
2. Update `Button.jsx` - add variant to list
3. Use in components: `<Button variant="variant" />`

### Add a New Alert Type
1. Update `styles/globals.css` - add `.alert-type` class
2. Use: `<Alert type="type" />`

### Create a New Component
1. Create file in appropriate directory
2. Export from `index.js`
3. Add styles if needed
4. Document props
5. Update `COMPONENT_GUIDE.md`

## API Integration

### Services Location
```
src/services/authService.js
```

### Example API Call
```jsx
import { apiFunction } from '../../services/authService';

const handleSubmit = async (data) => {
  try {
    const response = await apiFunction(data);
    // Handle response
  } catch (error) {
    // Handle error
  }
};
```

## Debugging

### Browser DevTools
- Open DevTools: F12
- Elements tab - inspect components
- Console tab - see errors/logs
- Network tab - check API calls

### React DevTools Extension
- Install from Chrome Web Store
- Inspect component props/state
- Track re-renders

### Console Logging
```jsx
console.log('Variable:', variable);
console.error('Error:', error);
console.warn('Warning:', warning);
```

## Performance Tips

1. **Code Splitting** - Import pages dynamically
```jsx
const StudentDashboard = lazy(() => import('./StudentDashboard'));
```

2. **Memoization** - Prevent unnecessary re-renders
```jsx
const Component = memo(({ prop }) => <div>{prop}</div>);
```

3. **Lazy Loading** - Load images/components on demand
```jsx
<img loading="lazy" src="..." alt="..." />
```

4. **Bundle Size** - Check with:
```bash
npm run build
```

## Testing

### Manual Testing Checklist
- [ ] Pages load correctly
- [ ] Forms submit data
- [ ] Navigation works
- [ ] Responsive on mobile
- [ ] Error states display
- [ ] Loading states work
- [ ] Buttons are clickable
- [ ] All links work

### Unit Testing (Future)
```bash
# When testing is set up
npm run test
```

## Deployment

### Build for Production
```bash
npm run build
```

### Output
- `dist/` folder contains optimized files
- Ready to deploy to server
- All assets optimized

### Deployment Steps
1. Run `npm run build`
2. Upload `dist/` contents to server
3. Configure server for SPA routing
4. Update environment variables

## Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Internship Tracking
```

Access in code:
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>
```

### Module Not Found
- Check import paths
- Ensure file exists
- Check `index.js` exports

### Styles Not Applying
- Clear browser cache
- Check class name spelling
- Verify CSS file is imported
- Check media queries

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [MDN Web Docs](https://developer.mozilla.org)

## Support

For questions about:
- **Components**: Check `COMPONENT_GUIDE.md`
- **Improvements**: Check `FRONTEND_IMPROVEMENTS.md`
- **Styling**: Check `styles/globals.css`
- **API**: Check `services/authService.js`

## Next Steps

1. Understand the component system
2. Review existing components
3. Practice creating new pages
4. Explore design system
5. Contribute new components

---

Happy coding! 🚀
