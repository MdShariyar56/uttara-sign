
"use client";

import { useState } from "react";

import ProjectsHero from "@/components/Projects/ProjectsHero";
import FeaturedProject from "@/components/Projects/FeaturedProject";
import ProjectGallery from "@/components/Projects/ProjectGallery";
import ProjectStats from "@/components/Projects/ProjectStats";
import ProjectsCTA from "@/components/Projects/ProjectsCTA";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <main>
      <ProjectsHero />
       <FeaturedProject />
        <ProjectGallery activeCategory={activeCategory} />
        <ProjectStats />
        <ProjectsCTA />
        <Footer/>
     
      
    </main>
  );
}
