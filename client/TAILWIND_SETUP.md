# Tailwind CSS Setup Guide

## Overview

This React Vite project is configured with Tailwind CSS for rapid utility-first styling.

## Files Configuration

### `tailwind.config.js`

- **Content paths**: Scans JSX/JS/TS files for class names
- **Theme extension**: Custom colors and typography
- **Dark mode**: Enabled with `class` strategy
- **Plugins**: Extensible for additional utilities

### `postcss.config.js`

- **Tailwind CSS**: Primary CSS framework
- **Autoprefixer**: Adds vendor prefixes for browser compatibility

### `src/index.css`

- **Tailwind directives**: `@tailwind base`, `components`, `utilities`
- **Custom variables**: CSS custom properties for theming
- **Dark mode support**: Media query-based dark theme

## Usage

### Basic Styling

```jsx
// Using Tailwind utility classes
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-lg">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
  <button className="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600">
    Click me
  </button>
</div>
```

### Responsive Design

```jsx
// Mobile-first responsive classes
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</div>
```

### Dark Mode

```jsx
// Dark mode support with 'dark:' prefix
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Content adapts to light/dark theme
</div>
```

### Custom Components

#### Button Component

```jsx
import Button from './components/Button'

<Button variant="primary" size="md">Click me</Button>
<Button variant="secondary" size="lg">Secondary</Button>
<Button variant="outline" size="sm">Outlined</Button>
```

#### Card Component

```jsx
import Card from "./components/Card";

<Card title="Card Title" description="Card description">
  Card content goes here
</Card>;
```

#### Layout Components

```jsx
import { Container, Grid, Flex } from './components/Layout'

<Container>
  <Grid cols={3}>
    <div>Item 1</div>
    <div>Item 2</div>
    <div>Item 3</div>
  </Grid>
</Container>

<Flex justify="between" items="center" gap={4}>
  <div>Left</div>
  <div>Right</div>
</Flex>
```

## Theme Customization

Edit `tailwind.config.js` to customize:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* custom color palette */ }
    },
    fontFamily: {
      sans: ['Custom Font', 'sans-serif']
    }
  }
}
```

## Utility Classes Reference

### Spacing

- `p-4`: Padding all sides
- `px-4`: Padding horizontal
- `py-2`: Padding vertical
- `m-4`: Margin all sides
- `gap-4`: Grid/flex gap

### Display

- `flex`: Flexbox
- `grid`: CSS Grid
- `inline-block`: Inline block
- `hidden`: Display none

### Colors

- `bg-primary-500`: Background color
- `text-gray-900`: Text color
- `border-gray-300`: Border color

### Typography

- `text-sm`, `text-base`, `text-lg`: Font sizes
- `font-bold`, `font-semibold`: Font weight
- `text-center`, `text-left`: Text alignment

### Responsive

- `sm:`, `md:`, `lg:`, `xl:`, `2xl:`: Breakpoints
- `@apply`: Compose classes

### Hover/Focus/Active

- `hover:bg-gray-100`: Hover state
- `focus:ring-2`: Focus ring
- `active:scale-95`: Active state

## Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Tailwind CSS is processed automatically by PostCSS during development and build.

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Tailwind UI Components](https://tailwindui.com)
- [Tailwind CSS Cheat Sheet](https://tailwindcss.com/docs/installation)
