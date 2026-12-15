import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {HouseProjectPage} from "../../components/house-project-page";
import {getHouseProject} from "../../house-projects";

const SLUG = "proekt-104";
const project = getHouseProject(SLUG);

export const metadata: Metadata = {
  title: "Проєкт 104 — двоповерховий каркасний будинок 104 м² | Dmyterko Frame House",
  description: "Двоповерховий каркасний будинок 104,18 м², площа забудови 75,75 м²: плани поверхів, експлікація, фасади, візуалізації та орієнтовна вартість будівництва у Львові та області.",
  alternates: {canonical: `/proekty/${SLUG}`},
  openGraph: {title: "Проєкт 104 — каркасний будинок 104 м²", url: `/proekty/${SLUG}`, images: ["/projects/proekt-104/vizualizatsiia-1.webp"]},
};

export default function Page(){
  if(!project) notFound();
  return <HouseProjectPage project={project}/>;
}
