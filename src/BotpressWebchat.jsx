import { useEffect, useRef } from "react";

const BOT_ID = "86097dd0-755e-4d0a-b432-b9f37b27b683";
const BASE_URL = "https://vdk-viber-runtime-prod.bot.botpress.host";

function getCurrentTheme() {
  const attr = document.documentElement.getAttribute("data-bs-theme");
  if (attr === "light" || attr === "dark") return attr;
  const saved = localStorage.getItem("theme");
  return saved === "light" || saved === "dark" ? saved : "dark";
}

export default function BotpressWebchat() {
  const configCacheRef = useRef(null);

  useEffect(() => {
    const cssUrl = `${BASE_URL}/edge/webchat.css`;
    const jsUrl = `${BASE_URL}/edge/webchat.js`;
    const configUrl = `${BASE_URL}/edge/bots/${BOT_ID}/config`;

    if (!document.querySelector(`link[href="${cssUrl}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = cssUrl;
      document.head.appendChild(link);
    }

    const mountWithTheme = async (theme) => {
      if (!window.VdkEdgeWebchat) return;

      try {
        if (!configCacheRef.current) {
          const res = await fetch(configUrl);
          const data = await res.json();
          configCacheRef.current = data.webchat || {};
        }

        // إزالة أي نسخة سابقة للويدجت قبل إعادة التركيب حتى لا تتكرر
        document
          .querySelectorAll('[id*="vdk-edge-webchat"], [class*="vdk-edge-webchat"]')
          .forEach((el) => el.remove());

        window.VdkEdgeWebchat.mount({
          ...configCacheRef.current,
          theme,
          themeMode: theme,
          mode: "bubble",
          baseUrl: BASE_URL,
          botId: BOT_ID,
        });
      } catch (err) {
        console.error("Botpress error:", err);
      }
    };

    const handleThemeChange = () => {
      mountWithTheme(getCurrentTheme());
    };

    const existingScript = document.querySelector(`script[src="${jsUrl}"]`);
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = jsUrl;
      script.async = true;
      script.onload = handleThemeChange;
      document.body.appendChild(script);
    } else if (window.VdkEdgeWebchat) {
      handleThemeChange();
    } else {
      existingScript.addEventListener("load", handleThemeChange);
    }

    // مراقبة تغيير data-bs-theme على <html> عند الضغط على زرار الثيم
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "data-bs-theme"
        ) {
          handleThemeChange();
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-bs-theme"],
    });

    return () => {
      observer.disconnect();
      if (existingScript) {
        existingScript.removeEventListener("load", handleThemeChange);
      }
    };
  }, []);

  return null;
}