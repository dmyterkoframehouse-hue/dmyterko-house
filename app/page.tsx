import {InnerHeader,SiteFooter} from "./components/site-chrome";
export default function Home(){return <main className="compact-home"><InnerHeader/>    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="canadian-ribbon"><span/> Canadian framing</p>
        
        <h1>Каркасні будинки у Львові <span>для постійного проживання</span></h1>
        <p className="hero-slogan">Стандарт, створений для життя.</p>
        <p className="hero-lead">Будуємо у Львові та області за канадською технологією. Від монтажу каркаса до теплого контуру — оберіть комплектацію під свій проєкт.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="/kontakty#estimate">Отримати розрахунок <b>→</b></a>
          <a className="text-link" href="/tsiny">Переглянути комплектації <span>→</span></a>
        </div>
        <div className="hero-metrics">
          <p><b>від 40 м²</b><span>площа будинку</span></p>
          <p><b>вся область</b><span>географія робіт</span></p>
          <p><b>від 5 000 грн/м²</b><span>вартість монтажу</span></p>
        </div>
      </div>
      <div className="hero-visual home-single-visual"><figure><img src="/photos/hero-visualization.webp" srcSet="/photos/hero-visualization-mobile.webp 640w, /photos/hero-visualization.webp 2200w" sizes="(max-width: 900px) 100vw, 55vw" alt="Візуалізація каркасного будинку Dmyterko Frame House" width="2200" height="1241" fetchPriority="high" decoding="async"/><figcaption>Ваш будинок починається з ідеї</figcaption></figure><div className="home-proof-grid"><a href="/tekhnolohiia"><span>01 / МАТЕРІАЛИ</span><b>Суха стругана дошка</b><p>Перерізи й вузли — за проєктом.</p><i aria-hidden="true">→</i></a><a href="/kanadskyi-dosvid"><span>02 / ДОСВІД</span><b>Практика в Канаді</b><p>Досвід, перенесений в Україну.</p><i aria-hidden="true">→</i></a><a href="/etapy"><span>03 / СПІВПРАЦЯ</span><b>Погоджений кошторис</b><p>Матеріали й обсяг — до старту.</p><i aria-hidden="true">→</i></a></div></div>
    </section><SiteFooter/></main>}