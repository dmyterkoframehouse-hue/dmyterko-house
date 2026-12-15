import type {Metadata} from "next";
import Link from "next/link";
import {InnerHeader, SiteFooter} from "../components/site-chrome";
import {projectPages} from "../project-pages";

export const metadata: Metadata = {
  title: "Наші об’єкти — каркасні будинки у Львові та області | Dmyterko Frame House",
  description: "Каркасні будинки Dmyterko Frame House у Львові, Дорошеві й Орявчику та дерев’яна тераса. Фото готових об’єктів і етапів будівництва.",
  alternates: {canonical: "/obiekty"},
  openGraph: {
    type: "website",
    url: "/obiekty",
    title: "Наші об’єкти — каркасні будинки | Dmyterko Frame House",
    description: "Будинки у Львові, Дорошеві й Орявчику та дерев’яна тераса у Львівській області.",
    images: [{url: projectPages[0].images[projectPages[0].coverIndex].src, alt: projectPages[0].title}],
  },
};

const collectionData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Наші об’єкти",
  url: "https://dmyterkohouse.com.ua/obiekty",
  description: "Каркасні будинки Dmyterko Frame House у Львові та Львівській області.",
  hasPart: projectPages.map(project => ({
    "@type": "CreativeWork",
    name: project.title,
    url: `https://dmyterkohouse.com.ua${project.href}`,
    image: `https://dmyterkohouse.com.ua${project.images[project.coverIndex].src}`,
  })),
};

export default function ProjectsPage() {
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(collectionData).replace(/</g, "\\u003c")}}/>
    <InnerHeader/>

    <section className="objects-hero">
      <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span>/</span><b>Наші об’єкти</b></nav>
      <p className="eyebrow">Портфоліо Dmyterko Frame House</p>
      <h1>Наші об’єкти</h1>
      <p>Реалізовані каркасні будинки та об’єкти в роботі. На окремих сторінках показуємо не лише готовий результат, а й конструкцію та основні етапи будівництва.</p>
    </section>

    <section className="objects-list" aria-label="Перелік об’єктів">
      {projectPages.map((project, index) => {
        const cover = project.images[project.coverIndex];
        return <article className="object-card" key={project.slug}>
          <Link className="object-card-image" href={project.href} aria-label={`Відкрити: ${project.title}`}>
            <img src={cover.src} alt={`${project.title} — ${cover.label}`} loading={index === 0 ? "eager" : "lazy"} decoding="async"/>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </Link>
          <div className="object-card-copy">
            <p className="eyebrow">{project.status}</p>
            <h2><Link href={project.href}>{project.title}</Link></h2>
            <p className="object-card-location">{project.location}</p>
            <p>{project.intro}</p>
            <div className="object-card-meta"><span>{project.images.length} фото</span><span>{project.meta}</span></div>
            <Link className="button button-dark" href={project.href}>Переглянути об’єкт <b>→</b></Link>
          </div>
        </article>;
      })}
    </section>

    <section className="objects-cta">
      <div><p className="eyebrow">Ваш майбутній будинок</p><h2>Є проєкт або лише ідея?</h2><p>Розкажіть про ділянку, площу та бажаний результат — підготуємо розрахунок під ваші умови.</p></div>
      <Link className="button button-gold" href="/kontakty#estimate">Отримати розрахунок <b>→</b></Link>
    </section>

    <SiteFooter/>
  </main>;
}
