import fs from "node:fs";
import path from "node:path";
import { posts, type PhotoPost, type ReviewSection } from "./content";

const REVIEW_DIRECTORY = path.join(process.cwd(), "content", "reviews");

function pushParagraph(section: ReviewSection, value: string) {
  const paragraph = value.trim();
  if (paragraph) section.paragraphs.push(paragraph);
}

/**
 * Small, deliberately predictable Markdown reader for editorial review files.
 * It supports headings, paragraphs, and unordered lists without adding a
 * runtime Markdown dependency to the static client bundle.
 */
export function parseReviewMarkdown(source: string): ReviewSection[] {
  const sections: ReviewSection[] = [];
  let current: ReviewSection | null = null;
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (!current || paragraphLines.length === 0) return;
    pushParagraph(current, paragraphLines.join(" "));
    paragraphLines = [];
  };

  const beginSection = (heading: string) => {
    flushParagraph();
    current = { heading, paragraphs: [], bullets: [] };
    sections.push(current);
  };

  const ensureSection = () => {
    if (!current) beginSection("評語");
    return current as ReviewSection;
  };

  for (const rawLine of source.replace(/^---[\s\S]*?---\s*/u, "").split(/\r?\n/u)) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      continue;
    }
    if (/^#{1,2}\s+/u.test(line)) {
      beginSection(line.replace(/^#{1,2}\s+/u, ""));
      continue;
    }
    if (/^[-*]\s+/u.test(line)) {
      flushParagraph();
      ensureSection().bullets.push(line.replace(/^[-*]\s+/u, ""));
      continue;
    }
    if (/^>\s?/u.test(line)) {
      flushParagraph();
      ensureSection().paragraphs.push(line.replace(/^>\s?/u, ""));
      continue;
    }
    if (!current) beginSection("評語");
    paragraphLines.push(line);
  }

  flushParagraph();
  return sections.filter((section) => section.paragraphs.length > 0 || section.bullets.length > 0);
}

export function loadPosts(): PhotoPost[] {
  return posts.map((post) => ({
    ...post,
    reviews: post.reviews.map((review) => {
      const fileName = `${post.id}-${review.photo}.md`;
      const filePath = path.join(REVIEW_DIRECTORY, fileName);
      const source = fs.readFileSync(filePath, "utf8");
      const reviewData = { ...review };
      delete reviewData.text;
      return { ...reviewData, sections: parseReviewMarkdown(source) };
    }),
  }));
}
