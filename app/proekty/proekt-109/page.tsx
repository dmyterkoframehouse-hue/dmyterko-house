import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {HouseProjectPage} from "../../components/house-project-page";
import {getHouseProject} from "../../house-projects";

const SLUG = "proekt-109";
const project = getHouseProject(SLUG);

export const metadata: Metadata = {
  title: "Проєкт 4 — одноповерховий каркасний будинок 108,7 м² з шатровим дахом | Dmyterko Frame House",
  description: "Одноповерховий каркасний будинок за канадською технологією (каркас із дошки 195×45 мм, металочерепиця): загальна площа 108,70 м², площа забудови 129,30 м², вітальня 27 м², дві спальні, гардероб, паливна, тераса, шатровий дах. План з експлікацією, фасади, візуалізації. Будівництво у Львові та області.",
  alternates: {canonical: `/proekty/${SLUG}`},
  openGraph: {title: "Проєкт 4 — каркасний будинок 108,7 м²", url: `/proekty/${SLUG}`, images: ["/projects/proekt-109/vizualizatsiia-1.webp"]},
};

export default function Page(){
  if(!project) notFound();
  return <HouseProjectPage project={project}/>;
}
