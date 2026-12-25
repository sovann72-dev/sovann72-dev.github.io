FROM node:24-alpine AS dependencies
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

FROM dependencies AS production-dependencies
RUN pnpm install --prod --frozen-lockfile

FROM dependencies AS build
RUN pnpm install --frozen-lockfile
COPY . .
ARG VITE_SITE_URL
RUN pnpm build:server

FROM node:24-alpine
WORKDIR /app
COPY package.json ./
COPY --from=production-dependencies /app/node_modules ./node_modules
COPY --from=build /app/build ./build
CMD ["npm", "run", "start:server"]
