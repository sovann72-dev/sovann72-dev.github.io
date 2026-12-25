# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Static generation for the home pages, blog indexes, and blog posts
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
pnpm install
```

### Development

Start the development server with HMR:

```bash
pnpm dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Set `VITE_SITE_URL` to the public origin in your build environment or `.env` file. React Router uses it to bake absolute canonical and language-alternate URLs into the HTML.

```bash
VITE_SITE_URL=https://your-domain.example pnpm build
pnpm start
```

Each build discovers blog slugs from `content/blogs` and writes HTML and route data to `build/client` for English, Khmer, and French. Rebuild after adding or editing a post. Local builds can leave `VITE_SITE_URL` unset and still generate the pages with their titles and descriptions.

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build --build-arg VITE_SITE_URL=https://your-domain.example -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

Deploy both build directories and install production dependencies with `pnpm install --prod --frozen-lockfile`. The app server serves prerendered documents and handles legacy English redirects, missing routes, and React Router requests that need the server.

```
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── build/
│   ├── client/    # Static HTML, route data, and assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
