import type {Metadata} from "next";
import {InnerHeader,SiteFooter} from "../components/site-chrome";
import {ContactForm} from "../components/contact-form";
export const metadata:Metadata={title:"Контакти | Dmyterko Frame House",description:"Працюємо у Львові та Львівській області. Розкажіть про ваш майбутній будинок — підготуємо індивідуальний розрахунок.",alternates:{canonical:"/kontakty"},openGraph:{title:"Контакти | Dmyterko Frame House",description:"Працюємо у Львові та Львівській області. Розкажіть про ваш майбутній будинок — підготуємо індивідуальний розрахунок.",url:"/kontakty"}};

export default function Page(){return <main className="standalone-page"><InnerHeader/><div className="standalone-heading"><p className="eyebrow">Dmyterko Frame House</p><h1>Контакти</h1><p>Працюємо у Львові та Львівській області. Розкажіть про ваш майбутній будинок — підготуємо індивідуальний розрахунок.</p></div><ContactForm/><SiteFooter/></main>}