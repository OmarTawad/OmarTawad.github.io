import { education } from "../data/profile";
import { roles } from "../data/experience";
// CV reports pending independent verification. Never import from site pages.
export const publication: Record<string, string> = {
  netsentinel: "IEEE · Published",
  omar: "IEEE · Published",
  prism: "ACM · Under review",
};
export const credentials = [
  ["Education", education.university, education.field.replace("and", "&")],
  ["Graduation", "Magna Cum Laude", "3.8 / 4.0 GPA · " + education.date],
  ["Training", roles[0].org, roles[0].title],
  ["Security", "CompTIA Security+", "CV-reported credential"],
];
