import { escapeHtml, formatArticleParagraph } from "./rich-text";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

assert(escapeHtml("<script>") === "&lt;script&gt;", "échappe les balises");
assert(
  formatArticleParagraph("Texte **gras** <img src=x onerror=alert(1)>") ===
    "Texte <strong>gras</strong> &lt;img src=x onerror=alert(1)&gt;",
  "gras sûr, HTML échappé",
);
assert(!formatArticleParagraph("<b>x</b>").includes("<b>"), "pas de HTML brut");

console.log("rich-text.test.ts: OK");
