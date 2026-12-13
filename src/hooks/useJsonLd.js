import { useEffect } from "react";

export function useJsonLd(id, payload) {
  const serialized = payload ? JSON.stringify(payload) : "";

  useEffect(() => {
    if (!id || !serialized) {
      return undefined;
    }

    let script = document.getElementById(id);
    if (!script) {
      script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = serialized;

    return () => {
      script?.remove();
    };
  }, [id, serialized]);
}
