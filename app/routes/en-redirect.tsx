import { redirect } from "react-router";
import type { Route } from "./+types/en-redirect";
import { getAppPathname, stripLocalePrefix } from "../lib/i18n";

export function loader({ url }: Route.LoaderArgs) {
  const targetPath = stripLocalePrefix(getAppPathname(url));
  return redirect(`${targetPath}${url.search}`, 301);
}

export default function EnRedirect() {
  return null;
}
