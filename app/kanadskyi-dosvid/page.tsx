import type {Metadata} from "next";
import Link from "next/link";
import {canadaExperienceImages, canadaMainImage, canadianFramingPrinciples} from "../canada-content";
import {CanadaExperienceGallery} from "../components/canada-experience-gallery";
import {InnerHeader, SiteFooter} from "../components/site-chrome";

export const metadata: Metadata = {
  title: "Канадський досвід і Canadian framing | Dmyterko Frame House",
  description: "Практичний досвід каркасного будівництва в Канаді та принципи Canadian framing: platform framing, суха деревина, OSB, мембрани й контроль вузлів.",
  alternates: {canonical: "/kanadskyi-dosvid"},
  openGraph: {
    type: "article",
    url: "/kanadskyi-dosvid",
    title: "Канадський досвід і Canadian framing | Dmyterko Frame House",
    description: "Практичний досвід роботи в Канаді та підхід до будівництва каркасних будинків у Львівській області.",
    images: [{url: canadaMainImage, alt: "Канадський досвід каркасного будівництва"}],
  },
};

const pageData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Канадський досвід і Canadian framing",
  description: "Практичний досвід каркасного будівництва в Канаді та принципи Canadian framing.",
  url: "https://dmyterkohouse.com.ua/kanadskyi-dosvid",
  image: [canadaMainImage, ...canadaExperienceImages.map(image => image.src)].map(src => `https://dmyterkohouse.com.ua${src}`),
  author: {"@type": "Organization", name: "Dmyterko Frame House"},
};

export default function CanadianExperiencePage() {
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(pageData).replace(/</g, "\\u003c")}}/>
    <InnerHeader/>

    <section className="experience-hero">
      <div className="experience-hero-copy">
        <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span>/</span><b>Канадський досвід</b></nav>
        <p className="eyebrow">Практичний досвід роботи в Канаді</p>
        <h1>Canadian framing: досвід, перенесений в Україну</h1>
        <p>Канадський фрейм — це не один матеріал і не окремий вузол. Це послідовна система проєктування, монтажу та контролю, у якій кожен шар конструкції виконує свою роботу.</p>
      </div>
      <figure className="experience-hero-image"><img src={canadaMainImage} alt="Практичний досвід будівництва каркасних будинків у Канаді" decoding="async"/><figcaption>Практика каркасного будівництва в Канаді</figcaption></figure>
    </section>

    <section className="experience-intro">
      <div><p className="eyebrow">Не копія, а робочі принципи</p><h2>Що ми взяли з канадського підходу</h2></div>
      <div className="experience-intro-copy">
        <p>Практичний досвід дає розуміння не лише того, як зібрати каркас, а й навіщо потрібна кожна операція: точна геометрія, правильне передавання навантажень, жорсткість обшивки, захист утеплення та перевірка вузлів.</p>
        <p>Ці принципи застосовуємо у роботі у Львові та Львівській області, адаптуючи конструкцію до конкретного проєкту, ділянки й місцевих навантажень.</p>
      </div>
    </section>

    <section className="experience-principles">
      <div className="experience-section-heading"><p className="eyebrow">Основи Canadian framing</p><h2>Каркасний будинок як цілісна система</h2></div>
      <div className="experience-principles-grid">
        {canadianFramingPrinciples.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
    </section>

    <section className="experience-gallery-section">
      <div className="experience-section-heading light"><p className="eyebrow">Фото та робочі матеріали</p><h2>Канадський досвід у деталях</h2><p>Натисніть на зображення, щоб роздивитися його у повному розмірі.</p></div>
      <CanadaExperienceGallery/>
    </section>

    <section className="detail-cta">
      <div><p className="eyebrow">Будуємо на практиці</p><h2>Плануєте каркасний будинок?</h2><p>Обговоримо ваш проєкт, площу, ділянку та потрібний формат робіт.</p></div>
      <div className="detail-cta-actions"><Link className="button button-gold" href="/kontakty#estimate">Отримати розрахунок <b>→</b></Link><Link className="detail-back" href="/obiekty">Наші об’єкти</Link></div>
    </section>

    <SiteFooter/>
  </main>;
}
