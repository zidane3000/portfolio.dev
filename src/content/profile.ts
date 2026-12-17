export interface Entry {
  title: string;
  detail: string;
  summary: string;
  tags: readonly string[];
  link?: { href: `https://${string}`; label: string };
}
