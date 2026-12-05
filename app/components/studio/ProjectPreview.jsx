"use client";

import { useId, useRef } from "react";

export default function ProjectPreview({ project }) {
  const dialog = useRef(null);
  const titleId = useId();
  const { title, type, detail, image } = project;

  return (
    <article className="studio-project">
      {image && (
        <div className="studio-project-image">
          <img src={image} width="1440" height="900" alt={`${title} interface`} loading="lazy" decoding="async" />
        </div>
      )}
      <div className="studio-project-label">
        <div>
          {type && <p>{type}</p>}
          <h3>{title}</h3>
        </div>
        <button
          className="studio-text-link"
          type="button"
          aria-haspopup="dialog"
          aria-label={`Project Details for ${title}`}
          onClick={() => dialog.current.showModal()}
        >
          Project Details
        </button>
      </div>
      <dialog className="studio-dialog" ref={dialog} aria-labelledby={titleId}>
        <form method="dialog"><button className="studio-text-link">Close</button></form>
        <h2 id={titleId}>{title}</h2>
        {detail && <p>{detail}</p>}
        <a className="studio-text-link" href="/contact">Discuss a Similar Project</a>
      </dialog>
    </article>
  );
}
