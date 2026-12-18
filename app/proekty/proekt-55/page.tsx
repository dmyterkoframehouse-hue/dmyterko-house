import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {HouseProjectPage} from "../../components/house-project-page";
import {getHouseProject} from "../../house-projects";

const SLUG = "proekt-55";
const project = getHouseProject(SLUG);

export const metadata: Metadata = {
  title: "Проєкт 3 — одноповерховий каркасний будинок 8×8 м з терасою | Dmyterko Frame House",
  description: "Одноповерховий каркасний будинок 8×8 м: площа забудови 64 м², загальна площа 55,16 м², дві спальні, двоскатний дах, Г-подібна тераса під дашком. План з експлікацією, фасади, візуалізації. Будівництво у Львові та області.",
  alternates: {canonical: `/proekty/${SLUG}`},
  openGraph: {title: "Проєкт 3 — каркасний будинок 8×8 м з терасою", url: `/proekty/${SLUG}`, images: ["/projects/proekt-55/vizualizatsiia-1.webp"]},
};

export default function Page(){
  if(!project) notFound();
  return <HouseProjectPage project={project}/>;
}
