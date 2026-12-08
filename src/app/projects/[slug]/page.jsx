
import { Suspense } from "react";
import { notFound } from "next/navigation";


import ProjectDetailsHero from "@/components/ProjectDetails/ProjectDetailsHero";
import ProjectOverview from "@/components/ProjectDetails/ProjectOverview";
import ProjectGallery from "@/components/ProjectDetails/ProjectGallery";
import ProjectSpecifications from "@/components/ProjectDetails/ProjectSpecifications";
import RelatedProjects from "@/components/ProjectDetails/RelatedProjects";
import ProjectDetailsCTA from "@/components/ProjectDetails/ProjectDetailsCTA";

const projects = {
  "modern-3d-channel-letter": {
    slug: "modern-3d-channel-letter",
    title: "Modern 3D Channel Letter",
    category: "3D & Channel Letter",
    description:
      "A modern signage concept designed to create a distinctive and professional brand presence.",
    image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
  },

  "illuminated-brand-sign": {
    slug: "illuminated-brand-sign",
    title: "Illuminated Brand Sign",
    category: "LED & Illuminated",
    description:
      "An illuminated signage concept designed to improve brand visibility and create a memorable impression.",
    image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
  },

  "premium-acrylic-sign": {
    slug: "premium-acrylic-sign",
    title: "Premium Acrylic Sign",
    category: "Acrylic & Glass",
    description:
      "A clean acrylic signage concept combining a refined appearance with modern visual styling.",
    image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
  },

  "outdoor-business-sign": {
    slug: "outdoor-business-sign",
    title: "Outdoor Business Sign",
    category: "Outdoor Signage",
    description:
      "An outdoor signage concept designed to make a business easier to recognize.",
    image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
  },

  "creative-print-graphics": {
    slug: "creative-print-graphics",
    title: "Creative Print Graphics",
    category: "Digital Printing",
    description:
      "A creative print graphics concept focused on clear communication and visual consistency.",
    image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
  },

  "custom-signage-design": {
    slug: "custom-signage-design",
    title: "Custom Signage Design",
    category: "3D & Channel Letter",
    description:
      "A custom signage concept created to explore a distinctive visual identity.",
    image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
  },
};



function ProjectDetailsContent({ slug }) {
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return (
    <main>
      <ProjectDetailsHero project={project} />
      <ProjectOverview project={project} />
      <ProjectGallery project={project} />
      <ProjectSpecifications project={project} />
      <RelatedProjects currentSlug={slug} />
      <ProjectDetailsCTA />
    </main>
  );
}

export default function ProjectDetailsPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectSlugResolver params={params} />
    </Suspense>
  );
}

async function ProjectSlugResolver({ params }) {
  const { slug } = await params;

  return <ProjectDetailsContent slug={slug} />;
}
