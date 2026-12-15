"use client";
import {Fragment, useState} from "react";
import {packages} from "../site-content";
import {priceDetails} from "../price-content";
export function PriceTable() {
 const [opened,setOpened]=useState<number[]>([3]);
 return <>
 <div className="price-table-tools"><p>Натисніть на розділ, щоб переглянути матеріали та склад робіт.</p><button type="button" onClick={()=>setOpened(opened.length===priceDetails.length?[]:priceDetails.map((_,i)=>i))}>{opened.length===priceDetails.length?"Згорнути все −":"Розгорнути все +"}</button></div>
 <p className="price-mobile-hint">На телефоні таблицю можна гортати вбік →</p>
 <div className="detailed-price-scroll" tabIndex={0} role="region" aria-label="Детальна таблиця комплектацій">
 <table className="detailed-price-table"><caption className="price-sr-only">Порівняння робіт і матеріалів у трьох комплектаціях Dmyterko Frame House</caption><thead><tr><th scope="col">Склад комплектації<span>Усі деталі — до початку робіт</span></th>{packages.map(p=><th scope="col" key={p.name}>{p.name}<span>{p.note}</span><strong>{p.price}</strong><small>{p.unit}</small></th>)}</tr></thead><tbody>{priceDetails.map((row,i)=><Fragment key={row.title}><tr className={opened.includes(i)?"is-open":""}><th scope="row"><button type="button" aria-expanded={opened.includes(i)} aria-controls={`price-detail-${i}`} onClick={()=>setOpened(opened.includes(i)?opened.filter(n=>n!==i):[...opened,i])}><span aria-hidden="true">{opened.includes(i)?"−":"+"}</span>{row.title}</button></th>{row.cells.map((cell,j)=><td key={j} className={cell==="Окремо"?"price-extra":"price-included"}>{cell}</td>)}</tr><tr id={`price-detail-${i}`} hidden={!opened.includes(i)} className="price-detail-row"><td colSpan={4}><div><p className="eyebrow">{row.title}</p><ul>{row.details.map(text=><li key={text}>{text}</li>)}</ul></div></td></tr></Fragment>)}</tbody></table></div>
 </>;
}
