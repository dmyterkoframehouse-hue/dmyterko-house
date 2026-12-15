import type {Metadata} from "next";
import {InnerHeader,SiteFooter} from "../components/site-chrome";
import {technologySteps,wallLayers} from "../site-content";
export const metadata:Metadata={title:"Технологія будівництва | Dmyterko Frame House",description:"Канадська каркасна технологія: суха стругана дошка, жорсткість конструкції, утеплення та герметичність.",alternates:{canonical:"/tekhnolohiia"},openGraph:{title:"Технологія будівництва | Dmyterko Frame House",description:"Канадська каркасна технологія: суха стругана дошка, жорсткість конструкції, утеплення та герметичність.",url:"/tekhnolohiia"}};
function SectionTitle({eyebrow,title,text,light=false}:{eyebrow:string;title:string;text?:string;light?:boolean}) {
  return <div className={`section-title ${light?"light":""}`}>
    <p className="eyebrow">{eyebrow}</p>
    <div><h2>{title}</h2>{text&&<p>{text}</p>}</div>
  </div>;
}

function CanadaLeaf({className=""}:{className?:string}) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <path d="M50 2 57 23 69 14 65 34 83 27 77 44 96 47 80 59 86 72 58 67 60 98 40 98 42 67 14 72 20 59 4 47 23 44 17 27 35 34 31 14 43 23Z"/>
  </svg>;
}


export default function Page(){return <main className="standalone-page"><InnerHeader/><div className="standalone-heading"><p className="eyebrow">Dmyterko Frame House</p><h1>Технологія будівництва</h1><p>Канадська каркасна технологія: суха стругана дошка, жорсткість конструкції, утеплення та герметичність.</p></div>    <section className="section technology" id="technology">
      <div className="technology-heading">
        <SectionTitle eyebrow="Canadian framing" title="Як працює канадська каркасна технологія" text="Це не просто дерев’яні стіни з утепленням, а цілісна інженерна система: навантаження передає силовий каркас, OSB забезпечує жорсткість, а мембрани й герметичні стики керують повітрям та вологою."/>
        <div className="technology-summary"><CanadaLeaf/><p><b>Головний принцип</b><span>Теплий будинок утворює поєднання точного каркаса, безперервного утеплення, герметичності та правильно виконаних вузлів.</span></p></div>
      </div>
      <div className="technology-grid">
        {technologySteps.map((item,i)=><article key={item[0]}><span>{String(i+1).padStart(2,"0")}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}
      </div>
      <div className="wall-system">
        <div className="wall-copy"><p className="eyebrow">Конструкція зовнішньої стіни</p><h3>Кожен шар виконує свою роботу</h3><p>Склад стіни уточнюється під конкретний проєкт і обране оздоблення. Важлива не лише товщина утеплення, а безперервність усіх захисних шарів.</p></div>
        <div className="layer-list">{wallLayers.map(layer=><article key={layer[0]}><span>{layer[0]}</span><b>{layer[1]}</b><small>{layer[2]}</small></article>)}</div>
      </div>
    </section>

<SiteFooter/></main>}