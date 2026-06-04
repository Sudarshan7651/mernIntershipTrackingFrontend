# Frontend Component System Documentation

## Overview
This document describes the improved frontend architecture with reusable components, consistent styling, and professional UI/UX.

## Project Structure

```
frontend/src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Alert.jsx
│   │   ├── Card.jsx
│   │   └── index.js
│   ├── forms/            # Form components
│   │   ├── FormInput.jsx
│   │   ├── FormSelect.jsx
│   │   ├── FormTextarea.jsx
│   │   └── index.js
│   └── layout/           # Layout components
│       ├── DashboardLayout.jsx
│       ├── DashboardSidebar.jsx
│       ├── DashboardHeader.jsx
│       ├── AuthLayout.jsx
│       └── index.js
├── styles/
│   ├── globals.css       # Global styles and variables
│   └── components.css    # Component-specific styles
├── pages/
│   ├── auth/             # Authentication pages
│   ├── student/          # Student pages
│   ├── teacher/          # Teacher pages
│   ├── admin/            # Admin pages
│   └── college/          # College pages
└── context/
    └── AuthContext.jsx   # Auth context provider
```

## Design System

### Color Palette
- **Primary**: `#2563eb` - Blue
- **Success**: `#10b981` - Green
- **Danger**: `#ef4444` - Red
- **Warning**: `#f59e0b` - Amber
- **Info**: `#0ea5e9` - Cyan

### Typography
- **Font Family**: System fonts (Apple, Segoe UI, Roboto)
- **Sizes**: xs (0.75rem) → 4xl (2.25rem)
- **Weights**: Light (300) → Bold (700)

### Spacing
- Uses consistent spacing: sm (0.5rem) → 3xl (4rem)
- Utilities: `.mt-*`, `.mb-*`, `.p-*`, `.gap-*`

### Border Radius
- Small: 0.375rem
- Medium: 0.5rem
- Large: 0.75rem
- XL: 1rem
- Full: 9999px

## Component Documentation

### Common Components

#### Button
```jsx
import { Button } from '../../components/common';

<Button 
  variant="primary"      // primary, secondary, danger, success
  size="md"              // sm, md, lg
  disabled={false}
  onClick={handleClick}
>
  Click Me
</Button>
```

#### Alert
```jsx
import { Alert } from '../../components/common';

<Alert 
  type="success"         // success, error, warning, info
  title="Success"
  children="Operation completed successfully"
/>
```

#### Card
```jsx
import { Card } from '../../components/common';

<Card 
  header={<h3>Title</h3>}
  footer={<Button>Action</Button>}
>
  Card content goes here
</Card>
```

### Form Components

#### FormInput
```jsx
import { FormInput } from '../../components/forms';

<FormInput
  label="Email"
  type="email"
  placeholder="Enter email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  error={errorMessage}
  help="Enter a valid email"
/>
```

#### FormSelect
```jsx
import { FormSelect } from '../../components/forms';

<FormSelect
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' }
  ]}
  value={country}
  onChange={(e) => setCountry(e.target.value)}
  required
/>
```

#### FormTextarea
```jsx
import { FormTextarea } from '../../components/forms';

<FormTextarea
  label="Description"
  placeholder="Enter description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  rows={4}
  required
/>
```

### Layout Components

#### DashboardLayout
```jsx
import { DashboardLayout } from '../../components/layout';

<DashboardLayout 
  sidebar={<DashboardSidebar ... />}
  header={<DashboardHeader ... />}
>
  Dashboard content
</DashboardLayout>
```

#### DashboardSidebar
```jsx
import { DashboardSidebar } from '../../components/layout';

<DashboardSidebar
  items={[
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'profile', label: '👤 Profile', icon: '👤' }
  ]}
  activeItem="dashboard"
  onItemClick={(id) => handleNavigation(id)}
  brandName="My App"
  brandSubtitle="Subtitle"
  footer={<Button>Logout</Button>}
/>
```

#### DashboardHeader
```jsx
import { DashboardHeader } from '../../components/layout';

<DashboardHeader
  title="Welcome"
  subtitle="This is a subtitle"
  breadcrumb={['Home', 'Dashboard']}
  userInfo={{
    name: 'John Doe',
    role: 'Admin',
    avatar: '👤'
  }}
  actionButtons={[
    { label: 'Save', onClick: handleSave, variant: 'primary' }
  ]}
/>
```

#### AuthLayout
```jsx
import { AuthLayout } from '../../components/layout';

<AuthLayout
  title="Login"
  subtitle="Sign in to your account"
  image={<img src="..." alt="auth" />}
>
  Login form content
</AuthLayout>
```

## Utility Classes

### Grid Classes
- `.grid-2` - 2 column grid (responsive)
- `.grid-3` - 3 column grid (responsive)

### Flex Classes
- `.flex` - Display flex
- `.flex-column` - Flex column direction
- `.flex-center` - Center flex items
- `.flex-between` - Space between flex items

### Text Classes
- `.text-center`, `.text-left`, `.text-right`
- `.text-muted` - Light gray text
- `.text-primary` - Primary color text
- `.text-secondary` - Secondary color text

### Spacing
- `.mt-sm`, `.mt-md`, `.mt-lg`, `.mt-xl` - Margin top
- `.mb-*` - Margin bottom
- `.p-*` - Padding
- `.gap-*` - Gap between items

## CSS Variables

Access design tokens via CSS variables:
```css
--primary-color: #2563eb
--success-color: #10b981
--danger-color: #ef4444
--spacing-md: 1rem
--radius-lg: 0.75rem
--transition-base: 200ms ease-in-out
/* ... and more */
```

## Best Practices

1. **Use Components**: Always use reusable components instead of inline styles
2. **Consistency**: Maintain consistent spacing, colors, and typography
3. **Accessibility**: Use semantic HTML and ARIA labels
4. **Responsive**: Use grid/flex utilities for responsive layouts
5. **DRY**: Don't repeat code - extract to components
6. **Naming**: Use descriptive class and component names
7. **Performance**: Lazy load pages when possible
8. **State Management**: Keep component state minimal

## Theming

The design system uses CSS variables for easy theming. All colors, spacing, and typography are centralized in `styles/globals.css`.

To customize:
1. Update CSS variables in `:root`
2. All components automatically adapt
3. Consistent across entire application

## Migration Guide

For pages not yet converted, follow this pattern:

**Before:**
```jsx
<div className="page-shell">
  <div className="dashboard-card">
    <h1>Title</h1>
    <input type="text" />
  </div>
</div>
```

**After:**
```jsx
import { DashboardLayout } from '../../components/layout';
import { Card } from '../../components/common';
import { FormInput } from '../../components/forms';

<DashboardLayout>
  <Card>
    <h1>Title</h1>
    <FormInput type="text" />
  </Card>
</DashboardLayout>
```

## Adding New Components

1. Create component file in appropriate directory
2. Export from `index.js` in that directory
3. Add component-specific styles if needed
4. Update this documentation
5. Use throughout application

## Support

For questions or issues with components, check:
- Component implementation in `/components`
- Global styles in `/styles/globals.css`
- Example usage in page files
