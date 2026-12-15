import Link from "next/link";
import {InnerHeader,SiteFooter} from "./site-chrome";
import {packages} from "../site-content";
import {HouseProject,usefulArea,floorRoomsArea,pricingArea,fmtArea,fmtMoney} from "../house-projects";

export function HouseProjectPage({project:p}:{project:HouseProject}){
  const useful = usefulArea(p);
  const priceArea = pricingArea(p);
  const specs:[string,string][] = [
    ["Габарити будинку", `${String(p.width).replace(".",",")} × ${String(p.length).replace(".",",")} м`],
    ["Кількість поверхів", String(p.floors)],
    ["Житлові кімнати", String(p.livingRooms)],
    ["Санвузли", String(p.bathrooms)],
    ["Висота приміщень", `${p.floorHeight} м`],
    ...(p.extraSpecs ?? []),
  ];
  return <main className="hp-page">
    <InnerHeader/>
    {p.sample && <div className="hp-sample">Зразок шаблону сторінки проєкту. Дані та зображення умовні.</div>}
    <section className="hp-top">
      <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span>/</span><Link href="/formaty-budivnytstva">Проєкти будинків</Link><span>/</span><b>{p.title}</b></nav>
      <div className="hp-hero">
        <figure className="hp-render"><img src={p.render} alt={`${p.title} — візуалізація каркасного будинку`} loading="eager"/></figure>
        <aside className="hp-spec">
          <h1>{p.title}</h1>
          <p className="hp-area"><strong>{fmtArea(p.footprint)}&nbsp;м²</strong><span>площа забудови</span></p>
          <p className="hp-useful"><b>{fmtArea(useful)}&nbsp;м²</b> загальна площа приміщень</p>
          <h2>Характеристики будинку</h2>
          <dl>{specs.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <Link className="button button-gold" href="/kontakty#estimate">Розрахувати цей будинок <b>→</b></Link>
        </aside>
      </div>
      <p className="hp-lead">{p.lead}</p>
      {p.gallery && p.gallery.length>0 && <div className="hp-gallery">{p.gallery.map((g,i)=><a key={g} href={g} target="_blank" rel="noopener"><img src={g.replace(/\.webp$/,"-thumb.webp")} alt={`${p.title} — візуалізація ${i+2}`} loading="lazy"/></a>)}</div>}
    </section>

    {p.plans.map(f=><section className="hp-plan" key={f.title}>
      <div className="hp-plan-image"><h2>{f.title}</h2><a href={f.image} target="_blank" rel="noopener"><img src={f.image} alt={`${p.title}: ${f.title.toLowerCase()}`} loading="lazy"/></a><small>Натисніть, щоб відкрити план у повному розмірі. Площі приміщень — по внутрішньому контуру, габарити — в міліметрах.</small></div>
      <div className="hp-expl">
        <h3>Експлікація приміщень</h3>
        <table><thead><tr><th>№</th><th>Назва</th><th>Площа, м²</th></tr></thead>
          <tbody>{f.rooms.map((r,i)=><tr key={i}><td>{i+1}</td><td>{r.name}</td><td>{fmtArea(r.area)}</td></tr>)}</tbody>
          <tfoot><tr><td colSpan={2}>Разом</td><td>{fmtArea(floorRoomsArea(f))}</td></tr></tfoot>
        </table>
      </div>
    </section>)}

    <section className="hp-facades">
      <h2>Фасади будинку</h2>
      <div className="hp-facade-grid">{p.facades.map(f=><figure key={f.label}><a href={f.image} target="_blank" rel="noopener"><img src={f.image} alt={`${p.title}: ${f.label}`} loading="lazy"/></a><figcaption>{f.label}</figcaption></figure>)}</div>
    </section>

    {p.showPrice ? <section className="hp-price">
      <div>
        <p className="eyebrow">Орієнтовна вартість</p>
        <h2>Скільки коштує цей будинок</h2>
        <p>Розрахунок за стартовими цінами: {fmtArea(priceArea)}&nbsp;м² по зовнішньому контуру{p.floors>1?" усіх поверхів":""}. Фундамент, тераси та інженерні мережі — окремо; складні елементи дораховуємо за проєктом.</p>
      </div>
      <div className="hp-price-grid">{packages.map(pk=><article key={pk.name}><h3>{pk.name}</h3><p>{pk.note}</p><strong>від {fmtMoney(pk.rate*priceArea)}&nbsp;грн</strong></article>)}</div>
      <div className="hp-price-actions"><Link className="button button-gold" href="/kontakty#estimate">Отримати точний розрахунок <b>→</b></Link><Link className="detail-back" href="/tsiny">Що входить у пакети</Link>{p.relatedObject && <Link className="detail-back" href={p.relatedObject.href}>{p.relatedObject.title}</Link>}</div>
    </section> : <section className="hp-price">
      <div>
        <p className="eyebrow">Вартість</p>
        <h2>Розрахуємо цей будинок для вашої ділянки</h2>
        <p>Вартість залежить від комплектації, висоти стін і складності вузлів, тому рахуємо її індивідуально за кресленнями. Фундамент, тераси та інженерні мережі — окремо.</p>
      </div>
      <div className="hp-price-actions"><Link className="button button-gold" href="/kontakty#estimate">Отримати розрахунок <b>→</b></Link><Link className="detail-back" href="/tsiny">Ціни та комплектації</Link>{p.relatedObject && <Link className="detail-back" href={p.relatedObject.href}>{p.relatedObject.title}</Link>}</div>
    </section>}
    <SiteFooter/>
  </main>;
}
