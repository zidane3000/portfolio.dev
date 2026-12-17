import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Badge } from "@/components/primitives/badge";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import type { Entry } from "@/content/profile";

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
              {entry.link && (
                <a
                  className="underline underline-offset-4"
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
