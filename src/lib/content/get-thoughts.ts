import { getCollection } from "astro:content";

const thoughts = (await getCollection("thoughts", ({ data }) => !data.draft)).sort(
  (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
);

export function getThoughts() {
  return thoughts;
}
