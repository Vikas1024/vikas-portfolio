import { writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const sourceUrl = "https://raw.githubusercontent.com/Vikas1024/Vikas1024/main/README.md";
const response = await fetch(sourceUrl, { headers: { "User-Agent": "vikas-portfolio-sync" } });
if (!response.ok) throw new Error("Could not fetch profile README: HTTP " + response.status);

const readme = await response.text();
const match = readme.match(/<!-- PORTFOLIO_DATA:START\s*([\s\S]*?)\s*PORTFOLIO_DATA:END -->/);
if (!match) throw new Error("PORTFOLIO_DATA block is missing from the profile README");

const profile = JSON.parse(match[1]);
if (!Array.isArray(profile.recentActivity)) profile.recentActivity = [];\nif (!Array.isArray(profile.experienceHighlights)) profile.experienceHighlights = [];
if (profile.schemaVersion !== 1 || !Array.isArray(profile.projects) || !Array.isArray(profile.interviewProjects)) {
  throw new Error("Profile data schema is invalid");
}
if (profile.projects.some((project) => !project.name || !project.href || !project.description)) {
  throw new Error("Every featured project must have a name, URL, and description");
}

const output = "src/data/profile.json";
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(profile, null, 2) + "\n", "utf8");
console.log("Synced " + profile.projects.length + " featured projects and " + profile.interviewProjects.length + " interview projects from " + sourceUrl);
