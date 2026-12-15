import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {HouseProjectPage} from "../../components/house-project-page";
import {getHouseProject} from "../../house-projects";

const SLUG = "proekt-53";
const project = getHouseProject(SLUG);

export const metadata: Metadata = {
  title: "Проєкт 53 — одноповерховий каркасний будинок з терасою | Dmyterko Frame House",
  description: "Одноповерховий каркасний будинок 53,44 м² з терасою і панорамним склінням, площа забудови 60,33 м²: план, експлікація, фасади, візуалізації; будівництво у Львові та області.",
  alternates: {canonical: `/proekty/${SLUG}`},
  openGraph: {title: "Проєкт 53 — каркасний будинок з терасою", url: `/proekty/${SLUG}`, images: ["/projects/proekt-53/vizualizatsiia-1.webp"]},
};

export default function Page(){
  if(!project) notFound();
  return <HouseProjectPage project={project}/>;
}
