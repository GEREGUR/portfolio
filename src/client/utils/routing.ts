import { pages } from "../data/portfolio.js";
import type { Page, RoutePath } from "../types.js";

export function isRoutePath(pathname: string): pathname is RoutePath {
  return pathname in pages;
}

export function pageFromPath(pathname: string): Page {
  return isRoutePath(pathname) ? pages[pathname] : "profile";
}
