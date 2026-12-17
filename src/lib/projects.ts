import { getCollection } from "astro:content";
export async function portfolio() {
  const entries = await getCollection(
    "projects",
    ({ data }) => data.visibility === "summary",
  );
  return entries.sort((a, b) => a.data.diagram - b.data.diagram);
}
export async function selectedProjects() {
  return (await portfolio()).filter((entry) => entry.data.featured);
}
