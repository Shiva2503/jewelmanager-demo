import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ta from "./locales/ta.json";

const initialLanguage = localStorage.getItem("appLanguage") || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ta: { translation: ta },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

let observer;
let translating = false;

const reverseTamil = Object.fromEntries(
  Object.entries(ta).map(([english, tamil]) => [tamil, english]),
);

function translateValue(value, language) {
  const text = value.replace(/\s+/g, " ").trim();
  if (!text) return value;

  if (language === "ta") {
    return ta[text] ?? value;
  }

  return reverseTamil[text] ?? en[text] ?? value;
}

function translateElement(root, language) {
  if (translating || !root) return;

  translating = true;

  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    for (const node of nodes) {
      const parent = node.parentElement;

      if (
        !parent ||
        parent.closest(
          "script, style, textarea, [contenteditable='true'], .user-content",
        )
      ) {
        continue;
      }

      const translated = translateValue(node.nodeValue, language);

      if (translated !== node.nodeValue) {
        node.nodeValue = translated;
      }
    }

    const attributes = ["placeholder", "title", "aria-label"];

    const elements = root.querySelectorAll
      ? [root, ...root.querySelectorAll("*")]
      : [];

    for (const element of elements) {
      if (!element.getAttribute) continue;

      for (const attribute of attributes) {
        const value = element.getAttribute(attribute);

        if (value) {
          const translated = translateValue(value, language);

          if (translated !== value) {
            element.setAttribute(attribute, translated);
          }
        }
      }

      if (element.tagName === "OPTION") {
        const translated = translateValue(element.textContent, language);

        if (translated !== element.textContent) {
          element.textContent = translated;
        }
      }
    }
  } finally {
    translating = false;
  }
}

function installLiveTranslation() {
  if (typeof document === "undefined" || !document.body || observer) {
    return;
  }

  translateElement(document.body, i18n.language);

  observer = new MutationObserver(() => {
    translateElement(document.body, i18n.language);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

if (typeof document !== "undefined") {
  if (document.body) {
    installLiveTranslation();
  } else {
    document.addEventListener("DOMContentLoaded", installLiveTranslation, {
      once: true,
    });
  }

  i18n.on("languageChanged", (language) => {
    localStorage.setItem("appLanguage", language);
    translateElement(document.body, language);
  });
}

export default i18n;
