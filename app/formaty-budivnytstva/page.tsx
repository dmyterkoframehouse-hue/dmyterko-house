import type {Metadata} from "next";
import Link from "next/link";
import {InnerHeader,SiteFooter} from "../components/site-chrome";
import {publishedHouseProjects,usefulArea,fmtArea,roomsWord} from "../house-projects";

export const metadata:Metadata={
  title:"Проєкти будинків | Dmyterko Frame House",
  description:"Перегляньте проєкти каркасних будинків, планування та початкову вартість. Оберіть будинок, який вам сподобався, і обговоріть його адаптацію під свою ділянку.",
  alternates:{canonical:"/formaty-budivnytstva"},
  openGraph:{title:"Проєкти будинків | Dmyterko Frame House",description:"Перегляньте проєкти каркасних будинків, планування та початкову вартість — і оберіть свій.",url:"/formaty-budivnytstva"},
};

const selectionSteps=[
  {title:"Оберіть проєкт",text:"Перегляньте планування, площу та вигляд будинку й збережіть той, що вам до вподоби."},
  {title:"Перевіримо ділянку",text:"Зіставимо проєкт із розмірами ділянки, під’їздом та вашими побажаннями."},
  {title:"Уточнимо вартість",text:"Початкова ціна допоможе зорієнтуватися; фінальний розрахунок залежить від комплектації та умов будівництва."},
];

export default function BuildingFormatsPage(){
  const projects = publishedHouseProjects();
  return <main>
    <InnerHeader/>
    <section className="detail-hero turnkey-hero">
      <div className="detail-hero-copy">
        <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span>/</span><b>Проєкти будинків</b></nav>
        <p className="eyebrow">Колекція Dmyterko Frame House</p>
        <h1>Оберіть проєкт свого дому</h1>
        <p className="turnkey-lead">Перегляньте будинки від архітектора, порівняйте планування та початкову вартість. Якщо проєкт вам сподобається — допоможемо адаптувати його під вашу ділянку й побажання.</p>
        <Link className="button button-gold" href="/kontakty#estimate">Обговорити обраний проєкт <b>→</b></Link>
      </div>
      <figure className="detail-hero-image">
        <img src="/photos/hero-visualization.webp" alt="Візуалізація будинку Dmyterko Frame House" loading="eager"/>
        <figcaption>Знайдіть проєкт, з якого почнеться ваш дім</figcaption>
      </figure>
    </section>

    {projects.length>0 && <section className="hp-catalog">
      <div className="detail-section-heading"><div><p className="eyebrow">Каталог</p><h2>Проєкти будинків</h2></div><p>Площа, планування та фасади кожного будинку. Будь-який проєкт адаптуємо під вашу ділянку.</p></div>
      <div className="hp-catalog-grid">{projects.map(p=><Link className="hp-card" key={p.slug} href={`/proekty/${p.slug}`}>
        <img src={p.render} alt={`${p.title} — візуалізація`} loading="lazy"/>
        <div><h3>{p.title}{p.sample && <span className="hp-card-badge">зразок</span>}</h3>
        <p>{fmtArea(p.footprint)}&nbsp;м² забудови · {fmtArea(usefulArea(p))}&nbsp;м² загальна · {p.floors}&nbsp;пов. · {p.livingRooms}&nbsp;{roomsWord(p.livingRooms)}</p>
        <b>Переглянути проєкт →</b></div>
      </Link>)}</div>
    </section>}

    <section className="detail-highlights turnkey-steps">
        <div className="detail-section-heading light">
        <div><p className="eyebrow">Від вибору до розрахунку</p><h2>Як обрати будинок</h2></div>
        <p>Для кожного проєкту вказуватимемо основні параметри та початкову ціну. Далі разом уточнимо комплектацію і вартість саме для вашої ділянки.</p>
      </div>
      <div className="detail-highlights-grid">
        {selectionSteps.map((step,index)=><article key={step.title}><span>0{index+1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}
      </div>
    </section>

    <section className="objects-cta turnkey-cta">
      <div><p className="eyebrow">Сподобався проєкт?</p><h2>Обговорімо його для вашої ділянки</h2><p>Підкажемо, які зміни потрібні, узгодимо склад робіт і підготуємо точний розрахунок.</p></div>
      <Link className="button button-dark" href="/kontakty#estimate">Запитати про проєкт <b>→</b></Link>
    </section>
    <SiteFooter/>
  </main>;
}
