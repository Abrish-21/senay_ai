import React, { useEffect, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

function LandingPage() {
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    fetch("/public/landing-source.html")
      .then((response) => {
        if (!response.ok) throw new Error(`Landing source failed: ${response.status}`);
        return response.text();
      })
      .then((documentText) => {
        const parsed = new DOMParser().parseFromString(documentText, "text/html");
        const styles = [...parsed.querySelectorAll("style")].map((style) => style.textContent).join("\n");
        const styleTag = document.createElement("style");
        styleTag.dataset.senayLanding = "true";
        styleTag.textContent = styles;
        document.head.appendChild(styleTag);
        setMarkup(parsed.body.innerHTML.replace(/<script[\s\S]*?<\/script>/gi, ""));
      })
      .catch((error) => {
        setMarkup(`<main style="padding:4rem;font-family:sans-serif"><h1>SENAY</h1><p>${error.message}</p></main>`);
      });
  }, []);

  useEffect(() => {
    if (!markup) return undefined;
    const progress = document.querySelector(".progress");
    const updateProgress = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      document.querySelector('[data-senay-landing="true"]')?.remove();
    };
  }, [markup]);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}

createRoot(document.getElementById("root")).render(<LandingPage />);
