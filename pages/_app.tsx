import "@/styles/globals.css";
import "katex/dist/katex.min.css";
import type { AppProps } from "next/app";
import React from "react";
import ShortcutHelp from "@/components/ShortcutHelp";

export default function App({ Component, pageProps }: AppProps) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "h" || e.key === "?") setOpen((v) => !v);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  return (
    <>
      <Component {...pageProps} />
      <ShortcutHelp open={open} onClose={() => setOpen(false)} />
    </>
  );
}
