import type { StaticImageData } from "next/image";

export interface Entry {
  title: string;
  detail: string;
  summary: string;
  tags: readonly string[];
  preview?: { image: StaticImageData; label: string; alt: string };
  link?: { href: `https://${string}`; label: string };
}
