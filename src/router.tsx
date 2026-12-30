import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface RouterState {
  pathname: string;
  search: string;
  hash: string;
}

interface RouterContextValue extends RouterState {
  navigate: (to: string, options?: { replace?: boolean }) => void;
  setSeo: (title: string, description?: string) => void;
  isFileProtocol: boolean;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const isFileProtocol = typeof window !== "undefined" && window.location.protocol === "file:";

function normalize(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function readLocation(): RouterState {
  if (isFileProtocol) {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    const qIdx = raw.indexOf("?");
    const pathname = normalize(qIdx >= 0 ? raw.slice(0, qIdx) : raw);
    const search = qIdx >= 0 ? raw.slice(qIdx) : "";
    return { pathname, search, hash: "" };
  }
  return {
    pathname: normalize(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<RouterState>(readLocation);

  useEffect(() => {
    const handleChange = () => setState(readLocation());
    if (isFileProtocol) {
      window.addEventListener("hashchange", handleChange);
      return () => window.removeEventListener("hashchange", handleChange);
    }
    window.addEventListener("popstate", handleChange);
    return () => window.removeEventListener("popstate", handleChange);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = new URL(to, "https://local.zelixai");
    const nextPath = normalize(url.pathname);
    const nextSearch = url.search;

    if (isFileProtocol) {
      const targetHash = `#${nextPath}${nextSearch}`;
      if (options?.replace) {
        window.location.replace(targetHash);
      } else {
        window.location.hash = targetHash;
      }
      setState({ pathname: nextPath, search: nextSearch, hash: "" });
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const full = `${nextPath}${nextSearch}${url.hash}`;
    if (options?.replace) {
      window.history.replaceState(null, "", full);
    } else if (
      nextPath !== normalize(window.location.pathname) ||
      nextSearch !== window.location.search ||
      url.hash !== window.location.hash
    ) {
      window.history.pushState(null, "", full);
    }

    setState({ pathname: nextPath, search: nextSearch, hash: url.hash });

    if (url.hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(url.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const setSeo = useCallback((title: string, description?: string) => {
    document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, []);

  return (
    <RouterContext.Provider value={{ ...state, navigate, setSeo, isFileProtocol }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within RouterProvider");
  return ctx;
}

export function useQueryParam(key: string): string {
  const { search } = useRouter();
  return new URLSearchParams(search).get(key) || "";
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
  children?: React.ReactNode;
}

export function Link({ to, replace, onClick, children, ...rest }: LinkProps) {
  const { navigate, isFileProtocol: fileMode } = useRouter();

  const isExternal = /^(https?:|mailto:|tel:)/.test(to);
  const href = isExternal ? to : fileMode ? `#${to.startsWith("/") ? to : `/${to}`}` : to;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === "_blank" ||
      isExternal
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
