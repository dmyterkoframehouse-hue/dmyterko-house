"use client";

import {useState} from "react";
import type {ProjectPage} from "../project-pages";

export function ProjectDetailGallery({project}:{project: ProjectPage}) {
  const [active, setActive] = useState(project.coverIndex);
  const current = project.images[active];

  return <div className="detail-gallery">
    <div className="detail-gallery-main">
      <img
        src={current.src}
        alt={`${project.title}: ${current.label}`}
        decoding="async"
      />
      <div className="detail-gallery-caption">
        <b>{current.label}</b>
        <span>{active + 1} / {project.images.length}</span>
      </div>
    </div>
    <div className="detail-gallery-thumbs" aria-label={`Галерея: ${project.title}`}>
      {project.images.map((image, index) => <button
        type="button"
        className={index === active ? "active" : ""}
        onClick={() => setActive(index)}
        aria-label={`Показати фото ${index + 1}: ${image.label}`}
        aria-pressed={index === active}
        key={image.src}
      >
        <img src={image.src.replace(/\.webp$/, "-thumb.webp")} alt="" loading="lazy" decoding="async"/>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </button>)}
    </div>
  </div>;
}
