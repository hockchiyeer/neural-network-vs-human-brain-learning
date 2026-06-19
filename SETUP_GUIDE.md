# Setup Guide: Running Neural Learning Comparison Locally

This guide will help you set up and run the Neural Learning Comparison project on your own machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18 or higher
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **pnpm**: Package manager (recommended over npm)
  - Install globally: `npm install -g pnpm`
  - Verify installation: `pnpm --version`

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd neural-learning-comparison-v2
```

### 2. Install Dependencies

```bash
pnpm install
```

This command will:

- Install all required npm packages
- Install React, TypeScript, Tailwind CSS, Framer Motion, D3, and other dependencies
- Create a `node_modules` directory

### 3. Start the Development Server

```bash
pnpm run dev
```

You should see output similar to:

```
  VITE v7.1.7  ready in 432 ms
  ➜  Local:   http://localhost:3000/
  ➜  Network: http://169.254.0.21:3000/
```

### 4. Open in Browser

Navigate to `http://localhost:3000` in your web browser. The page will automatically reload when you make changes to the code.

## Available Commands

### Development

```bash
pnpm run dev
```

Starts the development server with hot module replacement (HMR).

### Build for Production

```bash
pnpm run build
```

Creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
pnpm run preview
```

Serves the production build locally for testing before deployment.

### Type Checking

```bash
pnpm run check
```

Runs TypeScript compiler to check for type errors without building.

## Project Structure

```
neural-learning-comparison-v2/
├── client/
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── ComparisonSection.tsx
│   │   │   ├── ConclusionSection.tsx
│   │   │   ├── DetailedExplanationSection.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ResourceComparisonSection.tsx
│   │   │   └── VisualMetaphorSection.tsx
│   │   ├── App.tsx              # Main app component
│   │   ├── App.css              # App styles
│   │   ├── main.tsx             # React entry point
│   │   └── index.css            # Global styles
│   ├── index.html               # HTML template
│   └── public/                  # Static assets
├── README.md                    # Project overview
├── SETUP_GUIDE.md              # This file
├── key_concepts.md             # Key concepts documentation
├── webpage_design.md           # Design specifications
├── package.json                # Dependencies and scripts
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
└── tailwind.config.js          # Tailwind CSS configuration
```

## Making Changes

### Editing Components

All React components are located in `client/src/components/`. Edit any `.tsx` file, and the development server will automatically reload your browser.

### Styling

- Global styles: `client/src/index.css`
- Component-specific styles: `client/src/App.css`
- Tailwind CSS is configured and ready to use

### Adding New Components

1. Create a new file in `client/src/components/`
2. Write your React component
3. Import and use it in `client/src/App.tsx` or other components

Example:

```tsx
// client/src/components/MyComponent.tsx
export default function MyComponent() {
  return <div>My Component</div>;
}
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
pnpm run dev -- --port 3001
```

### Dependencies Not Installing

Clear the cache and reinstall:

```bash
pnpm store prune
pnpm install
```

### Build Errors

Check for TypeScript errors:

```bash
pnpm run check
```

### Hot Reload Not Working

Try restarting the development server:

```bash
# Stop the server (Ctrl+C)
pnpm run dev
```

## Deployment

### Build for Production

```bash
pnpm run build
```

This creates a `dist/` folder with optimized production files.

### Deploy to Static Hosting

The `dist/` folder can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

Example with Netlify:

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## Environment Variables

Create a `.env.local` file in the project root for local environment variables (if needed):

```
VITE_API_URL=http://localhost:3000
```

Access in code:

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## Performance Tips

1. **Use Production Build**: Always test with `pnpm run build` before deployment
2. **Optimize Images**: Keep images small and use appropriate formats
3. **Code Splitting**: The build tool automatically handles code splitting
4. **Monitor Bundle Size**: Use Vite's built-in analysis tools

## Getting Help

- Check the main `README.md` for project overview
- Review `key_concepts.md` for content information
- Check `webpage_design.md` for design specifications
- Consult the official documentation:
  - React: https://react.dev
  - Vite: https://vitejs.dev
  - TypeScript: https://www.typescriptlang.org
  - Tailwind CSS: https://tailwindcss.com

## Next Steps

1. Explore the codebase to understand the structure
2. Make small changes and see them live-reload
3. Read through the components to understand how they work
4. Customize colors, text, and styling to match your needs
5. Build and deploy when ready!

Happy coding! 🚀
