import { redirect } from "react-router";
import type { Route } from "./+types/en-redirect";
import { stripLocalePrefix } from "../lib/i18n";

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const targetPath = stripLocalePrefix(url.pathname);
  return redirect(`${targetPath}${url.search}`, 301);
}

export default function EnRedirect() {
  return null;
}
