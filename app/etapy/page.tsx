import type {Metadata} from "next";
import {InnerHeader,SiteFooter} from "../components/site-chrome";
import {steps,faq} from "../site-content";
export const metadata:Metadata={title:"Етапи співпраці | Dmyterko Frame House",description:"Від першої розмови до монтажу будинку: погоджуємо обсяг, матеріали, вартість і терміни.",alternates:{canonical:"/etapy"},openGraph:{title:"Етапи співпраці | Dmyterko Frame House",description:"Від першої розмови до монтажу будинку: погоджуємо обсяг, матеріали, вартість і терміни.",url:"/etapy"}};
function SectionTitle({eyebrow,title,text,light=false}:{eyebrow:string;title:string;text?:string;light?:boolean}) {
  return <div className={`section-title ${light?"light":""}`}>
    <p className="eyebrow">{eyebrow}</p>
    <div><h2>{title}</h2>{text&&<p>{text}</p>}</div>
  </div>;
}


export default function Page(){return <main className="standalone-page"><InnerHeader/><div className="standalone-heading"><p className="eyebrow">Dmyterko Frame House</p><h1>Етапи співпраці</h1><p>Від першої розмови до монтажу будинку: погоджуємо обсяг, матеріали, вартість і терміни.</p></div>    <section className="section process" id="process">
      <SectionTitle eyebrow="Від проєкту до каркаса" title="Зрозумілий процес будівництва"/>
      <ol>{steps.map((step,i)=><li key={step[0]}><span>0{i+1}</span><div><h3>{step[0]}</h3><p>{step[1]}</p></div></li>)}</ol>
    </section>

<section className="section faq"><div className="section-title"><p className="eyebrow">Коротко про головне</p><h2>Поширені запитання</h2></div><div className="standalone-faq">{faq.map(item=><details key={item[0]}><summary>{item[0]}</summary><p>{item[1]}</p></details>)}</div></section><SiteFooter/></main>}