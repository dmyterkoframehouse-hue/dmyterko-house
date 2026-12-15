import Link from "next/link";
import type {ProjectPage} from "../project-pages";
import {InnerHeader, SiteFooter} from "./site-chrome";
import {ProjectDetailGallery} from "./project-detail-gallery";

export function ProjectDetail({project}:{project: ProjectPage}) {
  const cover = project.images[project.coverIndex];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seoDescription,
    url: `https://dmyterkohouse.com.ua${project.href}`,
    image: project.images.map(image => `https://dmyterkohouse.com.ua${image.src}`),
    contentLocation: {
      "@type": "Place",
      name: project.location,
    },
    creator: {
      "@type": "Organization",
      name: "Dmyterko Frame House",
      url: "https://dmyterkohouse.com.ua/",
    },
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {"@type": "ListItem", position: 1, name: "Головна", item: "https://dmyterkohouse.com.ua/"},
      {"@type": "ListItem", position: 2, name: "Наші об’єкти", item: "https://dmyterkohouse.com.ua/obiekty"},
      {"@type": "ListItem", position: 3, name: project.shortTitle, item: `https://dmyterkohouse.com.ua${project.href}`},
    ],
  };

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, "\\u003c")}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c")}}/>
    <InnerHeader/>

    <section className="detail-hero">
      <div className="detail-hero-copy">
        <nav className="breadcrumbs" aria-label="Хлібні крихти">
          <Link href="/">Головна</Link><span>/</span><Link href="/obiekty">Наші об’єкти</Link><span>/</span><b>{project.shortTitle}</b>
        </nav>
        <p className="eyebrow">{project.status}</p>
        <h1>{project.title}</h1>
        <p className="detail-location">{project.location}</p>
        <p className="detail-intro">{project.intro}</p>
        <Link className="button button-gold" href="/kontakty#estimate">Обговорити мій будинок <b>→</b></Link>
      </div>
      <figure className="detail-hero-image">
        <img src={cover.src} alt={`${project.title} — ${cover.label}`} decoding="async"/>
        <figcaption>{project.meta}</figcaption>
      </figure>
    </section>

    <section className="project-facts" aria-label="Інформація про об’єкт">
      {project.facts.map((fact, index) => <article key={fact.label}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <small>{fact.label}</small>
        <b>{fact.value}</b>
      </article>)}
    </section>

    <section className="detail-section">
      <div className="detail-section-heading">
        <div><p className="eyebrow">Фотогалерея</p><h2>Об’єкт у деталях</h2></div>
        <p>{project.meta}. Оберіть мініатюру, щоб роздивитися потрібний етап.</p>
      </div>
      <ProjectDetailGallery project={project}/>
    </section>

    <section className="detail-highlights">
      <div className="detail-section-heading light">
        <div><p className="eyebrow">Що показано</p><h2>Основні етапи та деталі</h2></div>
        <p>Публікуємо не лише фінальний вигляд, а й конструкцію до того, як її приховає оздоблення.</p>
      </div>
      <div className="detail-highlights-grid">
        {project.highlights.map((item, index) => <article key={item.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
    </section>

    <section className="detail-cta">
      <div><p className="eyebrow">Плануєте будівництво?</p><h2>Прорахуємо ваш проєкт</h2><p>Уточнимо площу, ділянку й потрібний обсяг робіт та підготуємо індивідуальну пропозицію.</p></div>
      <div className="detail-cta-actions"><Link className="button button-gold" href="/kontakty#estimate">Отримати розрахунок <b>→</b></Link><Link className="detail-back" href="/obiekty">← Усі об’єкти</Link></div>
    </section>

    <SiteFooter/>
  </main>;
}
