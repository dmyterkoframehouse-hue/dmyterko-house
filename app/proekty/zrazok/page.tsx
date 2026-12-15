import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {HouseProjectPage} from "../../components/house-project-page";
import {getHouseProject} from "../../house-projects";

const SLUG = "zrazok";
const project = getHouseProject(SLUG);

export const metadata: Metadata = {
  title: `${project?.title ?? "Проєкт"} — каркасний будинок | Dmyterko Frame House`,
  description: project?.lead,
  alternates: {canonical: `/proekty/${SLUG}`},
  robots: project?.sample ? {index: false, follow: false} : undefined,
};

export default function Page(){
  if(!project) notFound();
  return <HouseProjectPage project={project}/>;
}
