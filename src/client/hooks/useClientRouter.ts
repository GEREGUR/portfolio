import { useEffect, useState } from "react";
import { pages } from "../data/portfolio.js";
import type { RoutePath } from "../types.js";
import { pageFromPath } from "../utils/routing.js";

export function useClientRouter(initialPath: string) {
  const [page, setPage] = useState(() => pageFromPath(initialPath));

  function navigate(path: RoutePath) {
    if (typeof window === "undefined") {
      return;
    }

    window.history.pushState({}, "", path);
    setPage(pages[path]);
  }

  useEffect(() => {
    function syncPage() {
      setPage(pageFromPath(window.location.pathname));
    }

    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, []);

  return { page, navigate };
}
