# Voyager Travel Blog

A modern travel blog application built with Angular 19, featuring multilingual support, user authentication, and a clean responsive UI.

## Features

- 🌍 Multilingual support (i18n with ngx-translate)
- 🔐 User authentication and profile management
- 📝 Blog posts with recent and relevant content
- 🎨 Modern UI with Tailwind CSS
- 📱 Fully responsive design

## Prerequisites

- Node.js (v18 or higher recommended)
- Angular CLI v19+

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Update `src/environments/environment.ts` and `src/environments/environment.development.ts` with your API base URL:

```typescript
export const environment = {
  production: false,
  baseUrl: 'https://your-api-url.com/api',
};
```

### 3. Start the development server

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The app will automatically reload when you modify source files.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run test:ci` | Run tests in CI mode (headless) |

## Project Structure

```
src/
├── app/
│   ├── shared/          # Shared components (header, layout, etc.)
│   └── ...
├── environments/        # Environment configurations
└── assets/              # Static assets
```

## Building for Production

```bash
ng build
```

Build artifacts will be stored in the `dist/voyager-travel-blog` directory.

## Running Tests

```bash
ng test
```

For CI/CD pipelines:

```bash
npm run test:ci
```

## Tech Stack

- **Framework:** Angular 19
- **Styling:** Tailwind CSS + SCSS
- **i18n:** ngx-translate
- **Notifications:** ngx-toastr

## License

This project is private.
