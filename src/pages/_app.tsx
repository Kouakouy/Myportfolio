import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "next-themes";
import { ThemeTransition } from "@/components/ThemeTransition";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ThemeTransition />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
