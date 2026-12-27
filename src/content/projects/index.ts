import { workProjects } from "../case-studies";
import type { Project } from "../types";
import { adventOfCode } from "./advent-of-code";
import { adventOfSql } from "./advent-of-sql";
import { budgetMaster } from "./budget-master";
import { conicSectionsGenerator } from "./conic-sections-generator";
import { fakeshop } from "./fakeshop";
import { feastFinder } from "./feast-finder";
import { glaucomaSegmentation } from "./glaucoma-segmentation";
import { homeServer } from "./home-server";
import { iridescent } from "./iridescent";
import { modernFashionStore } from "./modern-fashion-store";
import { movieNight } from "./movie-night";
import { oasis } from "./oasis";
import { oriel } from "./oriel";
import { paragraf } from "./paragraf";
import { petguide } from "./petguide";
import { pokedex } from "./pokedex";
import { portfolioAssistant } from "./portfolio-assistant";
import { portfolioMcp } from "./portfolio-mcp";
import { sketchbook } from "./sketchbook";
import { skysense } from "./skysense";
import { smarttechEShop } from "./smarttech-e-shop";
import { urly } from "./urly";
import { vesper } from "./vesper";
import { wacMicrofrontends } from "./wac-microfrontends";

/** Order is the "Recommended" order on the projects page. */
export const projects: Project[] = [
  skysense,
  movieNight,
  vesper,
  portfolioAssistant,
  portfolioMcp,
  feastFinder,
  modernFashionStore,
  budgetMaster,
  oriel,
  paragraf,
  homeServer,
  fakeshop,
  wacMicrofrontends,
  pokedex,
  oasis,
  smarttechEShop,
  urly,
  glaucomaSegmentation,
  sketchbook,
  adventOfCode,
  adventOfSql,
  iridescent,
  petguide,
  conicSectionsGenerator,
];

/** Personal projects first, then work projects; the projects page and project pages use this. */
export const allProjects: Project[] = [...projects, ...workProjects];

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);
