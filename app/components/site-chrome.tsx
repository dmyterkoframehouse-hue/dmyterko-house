"use client";
import "../globals.css";

import {useState} from "react";
import Link from "next/link";
import {info} from "../site-content";

const socialLinks = [
  {name:"Instagram", href:info.instagram, icon:"instagram"},
  {name:"Facebook", href:info.facebook, icon:"facebook"},
  {name:"TikTok", href:info.tiktok, icon:"tiktok"},
] as const;

function SocialIcon({name}:{name:(typeof socialLinks)[number]["icon"]}) {
  if (name === "instagram") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.7" cy="6.7" r="1.2" fill="currentColor"/></svg>;
  if (name === "facebook") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.15h2.42l.36-2.8H13.5V9.26c0-.82.23-1.38 1.4-1.38h1.49V5.37c-.26-.04-1.14-.11-2.18-.11-2.15 0-3.62 1.31-3.62 3.72v2.07H8.16v2.8h2.43V21z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.4 3h3.1c.25 2 1.37 3.58 3.5 4.2v3.45a10 10 0 0 1-3.55-1.4v5.42a6.05 6.05 0 1 1-6.05-6.05c.4 0 .78.04 1.15.11v3.55a2.62 2.62 0 1 0 1.85 2.51z"/></svg>;
}

export function SocialRail() {
  return <aside className="social-rail" aria-label="Ми в соціальних мережах">
    {socialLinks.map(({name,href,icon}) => <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
      <SocialIcon name={icon}/><span>{name}</span>
    </a>)}
  </aside>;
}

export function SiteLogo({inverse = false}:{inverse?: boolean}) {
  return <Link prefetch={false} className={`brand ${inverse ? "brand-inverse" : ""}`} href="/" aria-label="DFH — головна сторінка">
    <img src="/dfh-logo.png" alt="DFH — Dmyterko Frame House"/>
  </Link>;
}

export function InnerHeader() {
  const [menu, setMenu] = useState(false);
  const closeMenu = () => setMenu(false);

  return <header className="site-header">
    <SiteLogo/>
    <nav className={menu ? "open" : ""} aria-label="Головна навігація">
      <Link prefetch={false} onClick={closeMenu} href="/tekhnolohiia">Технологія</Link>
      <Link prefetch={false} onClick={closeMenu} href="/tsiny">Ціни</Link>
      <Link prefetch={false} onClick={closeMenu} href="/formaty-budivnytstva">Проєкти будинків</Link>
      <Link prefetch={false} onClick={closeMenu} href="/obiekty">Наші об’єкти</Link>
      <Link prefetch={false} onClick={closeMenu} href="/kanadskyi-dosvid">Досвід у Канаді</Link>
      <Link prefetch={false} onClick={closeMenu} href="/etapy">Етапи</Link>
      <Link prefetch={false} onClick={closeMenu} href="/kontakty">Контакти</Link>
    </nav>
    <a className="header-phone" href={`tel:${info.phone1Raw}`}><span>Зателефонувати</span>{info.phone1}</a>
    <button className={`menu-button ${menu ? "active" : ""}`} onClick={() => setMenu(!menu)} aria-label="Відкрити меню" aria-expanded={menu}><i/><i/></button>
  </header>;
}

export function SiteFooter() {
  return <>
    <footer id="contacts">
      <div className="footer-main"><SiteLogo inverse/><p>Каркасні будинки за канадською технологією у Львові та області.</p></div>
      <div className="footer-col"><b>Навігація</b><Link prefetch={false} href="/tekhnolohiia">Технологія</Link><Link prefetch={false} href="/tsiny">Ціни</Link><Link prefetch={false} href="/formaty-budivnytstva">Проєкти будинків</Link><Link prefetch={false} href="/obiekty">Наші об’єкти</Link><Link prefetch={false} href="/kanadskyi-dosvid">Досвід у Канаді</Link><Link prefetch={false} href="/etapy">Етапи</Link><Link prefetch={false} href="/kontakty">Контакти</Link></div>
      <div className="footer-col"><b>Контакти</b><a href={`tel:${info.phone1Raw}`}>{info.phone1}</a><a href={`mailto:${info.email}`}>{info.email}</a><a href={info.viber}>Viber</a><a href={info.telegram} target="_blank" rel="noopener noreferrer">Telegram ↗</a><b className="footer-social-heading">Ми в соцмережах</b>{socialLinks.map(({name,href}) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}</div>
      <small>© {new Date().getFullYear()} Dmyterko Frame House · {info.workArea} · <Link prefetch={false} href="/polityka-konfidentsiinosti">Політика конфіденційності</Link></small>
    </footer>
    <a className="mobile-call" href={`tel:${info.phone1Raw}`}>Зателефонувати <span>{info.phone1}</span></a>
  </>;
}
