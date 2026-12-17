import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {HouseProjectPage} from "../../components/house-project-page";
import {getHouseProject} from "../../house-projects";

const SLUG = "proekt-53";
const project = getHouseProject(SLUG);

export const metadata: Metadata = {
  title: "Проєкт 2 — одноповерховий каркасний будинок 60 м² з терасою | Dmyterko Frame House",
  description: "Одноповерховий каркасний будинок: площа забудови 60,33 м², загальна площа 53,44 м², односхилий дах, тераса, гвинтові палі. План з експлікацією, фасади, візуалізації. Будівництво у Львові та області.",
  alternates: {canonical: `/proekty/${SLUG}`},
  openGraph: {title: "Проєкт 2 — каркасний будинок 60 м² з терасою", url: `/proekty/${SLUG}`, images: ["/projects/proekt-53/vizualizatsiia-1.webp"]},
};

export default function Page(){
  if(!project) notFound();
  return <HouseProjectPage project={project}/>;
}
