"use client";

import { useEffect } from "react";

export default function Translator() {
  useEffect(() => {
    const initializeTranslator = () => {
      const element = document.getElementById(
        "google_translate_element"
      );

      if (!element || element.hasChildNodes()) return;

      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    window.googleTranslateElementInit =
      initializeTranslator;

    if (window.google?.translate?.TranslateElement) {
      initializeTranslator();
      return;
    }

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");

      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

      script.async = true;

      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="translator-wrapper notranslate">
      <div id="google_translate_element" />
    </div>
  );
}