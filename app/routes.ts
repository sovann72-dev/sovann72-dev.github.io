import {
  type RouteConfig,
  index,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("blogs", "routes/blogs.tsx"),
  route("blogs/:slug", "routes/blog-post.tsx"),

  ...prefix("km", [
    index("routes/home.tsx", { id: "routes/home-km" }),
    route("blogs", "routes/blogs.tsx", { id: "routes/blogs-km" }),
    route("blogs/:slug", "routes/blog-post.tsx", { id: "routes/blog-post-km" }),
  ]),

  ...prefix("fr", [
    index("routes/home.tsx", { id: "routes/home-fr" }),
    route("blogs", "routes/blogs.tsx", { id: "routes/blogs-fr" }),
    route("blogs/:slug", "routes/blog-post.tsx", { id: "routes/blog-post-fr" }),
  ]),

  route("en", "routes/en-redirect.tsx", { id: "routes/en-redirect-root" }),
  route("en/*", "routes/en-redirect.tsx"),
] satisfies RouteConfig;
