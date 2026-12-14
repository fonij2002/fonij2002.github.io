import { getCollection } from "astro:content";

const skills = (await getCollection("skills", ({ data }) => !data.draft)).sort(
  (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
);

export function getSkills() {
  return skills;
}
