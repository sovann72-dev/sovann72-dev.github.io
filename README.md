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

```bash
pnpm build
pnpm start
```

`pnpm build` writes the static site to `build/client`. It discovers blog slugs from `content/blogs` and generates HTML and route data for English, Khmer, and French. `pnpm start` previews the build locally. Rebuild after adding or editing a post.

Set `VITE_SITE_URL` to the public origin to include absolute canonical and language-alternate URLs. To build and preview the site at a repository path, set `VITE_BASE_PATH` for both commands.

```bash
VITE_BASE_PATH=/portfolio-site VITE_SITE_URL=https://your-user.github.io pnpm build
VITE_BASE_PATH=/portfolio-site pnpm start
```

## Deployment

### GitHub Pages

In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the source. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab. The workflow reads the site's origin and base path from GitHub Pages and publishes `build/client`.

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

For a local server build, run `pnpm build:server` followed by `pnpm start:server`.

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
