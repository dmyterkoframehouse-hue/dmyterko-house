import type {Metadata} from "next";
import {ProjectDetail} from "../../components/project-detail";
import {getProjectPage} from "../../project-pages";

const project = getProjectPage("karkasnyi-budynok-doroshiv")!;

export const metadata: Metadata = {
  title: project.seoTitle,
  description: project.seoDescription,
  alternates: {canonical: project.href},
  openGraph: {
    type: "article",
    url: project.href,
    title: project.seoTitle,
    description: project.seoDescription,
    images: [{url: project.images[project.coverIndex].src, alt: project.title}],
  },
};

export default function DoroshivProjectPage() {
  return <ProjectDetail project={project}/>;
}
