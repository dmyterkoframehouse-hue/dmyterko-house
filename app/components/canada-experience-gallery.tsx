"use client";

import {useEffect, useState} from "react";
import {canadaExperienceImages} from "../canada-content";

export function CanadaExperienceGallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [active]);

  return <>
    <div className="experience-gallery">
      {canadaExperienceImages.map((image, index) => <button
        type="button"
        onClick={() => setActive(index)}
        aria-label={`Збільшити фото ${index + 1}`}
        key={image.src}
      >
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async"/>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </button>)}
    </div>

    {active !== null && <div className="canada-lightbox" role="dialog" aria-modal="true" aria-label="Збільшене фото канадського досвіду" onClick={() => setActive(null)}>
      <button className="canada-lightbox-close" type="button" onClick={() => setActive(null)} aria-label="Закрити збільшене зображення">×</button>
      <img src={canadaExperienceImages[active].src} alt={canadaExperienceImages[active].alt} decoding="async" onClick={event => event.stopPropagation()}/>
    </div>}
  </>;
}
