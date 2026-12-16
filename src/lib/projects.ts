import { getCollection } from "astro:content";
export async function selectedProjects() {
  const entries = await getCollection(
    "projects",
    ({ data }) => data.visibility === "summary",
  );
  return entries.sort((a, b) => a.data.diagram - b.data.diagram);
}
