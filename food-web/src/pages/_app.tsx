import { useEffect } from "react";
import type { AppProps } from "next/app";
import "@/styles/globals.scss";

// GitHub: https://github.com/hadishanivar
// توسعه‌دهنده: هادی شنیور

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    let refreshing = false;

    // بعد از فعال شدن نسخه‌ی جدید PWA یک بار صفحه را تازه می‌کند
    // تا نسخه‌ی کش‌شده‌ی قدیمی جایگزین شود.
    const handleControllerChange = () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener(
      "controllerchange",
      handleControllerChange,
    );

    return () => {
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        handleControllerChange,
      );
    };
  }, []);

  return <Component {...pageProps} />;
}
