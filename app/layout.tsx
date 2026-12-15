import type {Metadata} from "next";
import {Manrope} from "next/font/google";
import {MetaPixel} from "./components/meta-pixel";
import {SocialRail} from "./components/site-chrome";
import "./globals.css";

const manrope = Manrope({
  subsets:["latin","cyrillic"],
  variable:"--font-manrope",
  display:"swap",
});

export const metadata:Metadata = {
  metadataBase: new URL("https://dmyterkohouse.com.ua"),
  title:"Каркасні будинки Львів — будівництво та ціни | Dmyterko Frame House",
  description:"Каркасні будинки у Львові та області для постійного проживання за канадською технологією. Монтаж від 5 000 грн/м², каркасний комплекс і теплий контур.",
  alternates:{canonical:"/"},
  robots:{index:true,follow:true},
  openGraph:{
    type:"website",
    locale:"uk_UA",
    url:"/",
    siteName:"Dmyterko Frame House",
    title:"Каркасні будинки Львів — будівництво та ціни | Dmyterko Frame House",
    description:"Каркасні будинки у Львові та області для постійного проживання за канадською технологією. Монтаж, каркасний комплекс і теплий контур.",
  },
};

const localBusiness = {
  "@context":"https://schema.org",
  "@type":"HomeAndConstructionBusiness",
  name:"Dmyterko Frame House",
  url:"https://dmyterkohouse.com.ua/",
  image:"https://dmyterkohouse.com.ua/photos/hero-house.webp",
  telephone:"+380998212995",
  email:"dmyterko.frame.house@gmail.com",
  priceRange:"від 5 000 грн/м²",
  description:"Будівництво каркасних будинків для постійного проживання у Львові та Львівській області за канадською технологією.",
  address:{
    "@type":"PostalAddress",
    addressLocality:"Львів",
    addressRegion:"Львівська область",
    addressCountry:"UA",
  },
  areaServed:[
    {"@type":"City",name:"Львів"},
    {"@type":"AdministrativeArea",name:"Львівська область"},
  ],
  sameAs:[
    "https://www.instagram.com/dmyterko_frame_house/",
    "https://www.facebook.com/profile.php?id=61584276672706",
    "https://www.tiktok.com/@frame_house",
  ],
};

export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="uk"><body className={manrope.variable}>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html:JSON.stringify(localBusiness).replace(/</g,"\\u003c")}}
    />
    <MetaPixel />
    <SocialRail />
    {children}
  </body></html>;
}
