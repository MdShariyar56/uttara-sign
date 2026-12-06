
"use client";

import { useState } from "react";

import ProjectsHero from "@/components/Projects/ProjectsHero";
import ProjectCategories from "@/components/Projects/ProjectCategories";
import FeaturedProject from "@/components/Projects/FeaturedProject";
import ProjectGallery from "@/components/Projects/ProjectGallery";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <main>
      <ProjectsHero />

      <ProjectCategories
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
        <ProjectGallery activeCategory={activeCategory} />
      <FeaturedProject />

      
    </main>
  );
}
