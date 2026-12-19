import type { CSSProperties } from "react";

import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Badge } from "@/components/primitives/badge";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import type { Entry } from "@/content/profile";
import { overrides } from "@/design/tokens";
import { cn } from "@/lib/cn";

export function ProfileBand({
  id,
  content,
}: {
  id: "about" | "experience" | "work";
  content: { eyebrow: string; heading: string; entries: readonly Entry[] };
}) {
  const projects = id === "work";
  return (
    <Section
      id={id}
      surface={projects ? "canvas" : "soft"}
      labelledBy={headingId(id)}
    >
      <Container>
        <BandHeader
          id={id}
          eyebrow={content.eyebrow}
          heading={content.heading}
        />
        <div
          className={
            projects
              ? "mt-12 grid gap-6 lg:grid-cols-3"
              : "mt-12 grid gap-6 md:grid-cols-2"
          }
        >
          {content.entries.map((entry) => (
            <Card
              as="article"
              key={entry.title}
              surface={projects ? "muted" : "outlined"}
              className="flex flex-col gap-4"
            >
              <Text variant="body-sm">{entry.detail}</Text>
              <Text as="h3" variant="title-sm">
                {entry.title}
              </Text>
              <Text variant="body-md">{entry.summary}</Text>
              {entry.preview && (
                <details className="project-preview motion-reduce:hidden">
                  <summary
                    className={cn(
                      "cursor-pointer py-3",
                      overrides["focus-ring"],
                    )}
                  >
                    {entry.preview.label}
                  </summary>
                  <div
                    role="img"
                    aria-label={entry.preview.alt}
                    className="project-preview-image w-full"
                    style={{
                      "--preview-url": `url("${entry.preview.image.src}")`,
                      aspectRatio: `${entry.preview.image.width} / ${entry.preview.image.height}`,
                    } as CSSProperties}
                  />
                </details>
              )}
              {entry.link && (
                <a
                  className={cn("underline underline-offset-4", overrides["focus-ring"])}
                  href={entry.link.href}
                >
                  {entry.link.label}
                </a>
              )}
              <div className="mt-auto flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
