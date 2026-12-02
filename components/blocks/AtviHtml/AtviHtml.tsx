import type { AtviHtmlBlock } from "@/lib/types";
import { HtmlContent } from "./HtmlContent";

export function AtviHtml({ block }: { block: AtviHtmlBlock }) {
  const html = block.html_content ?? "";
  const wrapper = block.wrapper_el && block.wrapper_el !== "false" ? block.wrapper_el : undefined;
  const $ = block.$?.html_content;

  if (wrapper === "script") return null;
  if (wrapper === "style") return <style dangerouslySetInnerHTML={{ __html: html }} />;
  if (wrapper === "section") return <HtmlContent as="section" id={block.html_id} className={block.css_classes} html={html} {...$} />;
  if (wrapper) return <HtmlContent id={block.html_id} className={block.css_classes} html={html} {...$} />;
  return <HtmlContent html={html} {...$} />;
}
