import { SITE } from "@/content/site";
import { ABOUT } from "@/content/about";
import { EXPERIENCE } from "@/content/experience";
import { WORK } from "@/content/work";
import { TECH } from "@/content/tech";
export function buildLlmsTxt() {
  return [
    "# " + SITE.name,
    SITE.description,
    ...[ABOUT, EXPERIENCE, WORK].flatMap((band) => [
      "## " + band.eyebrow,
      ...band.entries.map((item) =>
        [item.title, item.detail, item.summary].join(" — "),
      ),
    ]),
    "## " + TECH.header.eyebrow,
    ...TECH.groups.map((group) =>
      group.items.map((item) => item.name).join(", "),
    ),
    SITE.email,
    ...SITE.social.map((link) => link.href),
  ].join("\n\n");
}
