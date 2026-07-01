import { continueRender, delayRender, staticFile } from "remotion";

// Self-hosted fonts (copied into public/fonts) so rendering needs no network
// access. Injected once via a <style> tag with @font-face rules.
const faces = [
  { family: "Inter", weight: 400, file: "inter-latin-400-normal.woff2" },
  { family: "Inter", weight: 500, file: "inter-latin-500-normal.woff2" },
  { family: "Inter", weight: 600, file: "inter-latin-600-normal.woff2" },
  { family: "Inter", weight: 700, file: "inter-latin-700-normal.woff2" },
  { family: "Poppins", weight: 500, file: "poppins-latin-500-normal.woff2" },
  { family: "Poppins", weight: 600, file: "poppins-latin-600-normal.woff2" },
  { family: "Poppins", weight: 700, file: "poppins-latin-700-normal.woff2" },
  { family: "Poppins", weight: 800, file: "poppins-latin-800-normal.woff2" },
];

if (typeof document !== "undefined") {
  const id = "limba-fonts";
  if (!document.getElementById(id)) {
    const css = faces
      .map(
        (f) => `@font-face{
  font-family:'${f.family}';
  font-style:normal;
  font-weight:${f.weight};
  font-display:block;
  src:url('${staticFile("fonts/" + f.file)}') format('woff2');
}`,
      )
      .join("\n");
    const style = document.createElement("style");
    style.id = id;
    style.textContent = css;
    document.head.appendChild(style);

    // Block the render until the actual font bytes are ready.
    const handle = delayRender("Loading self-hosted fonts");
    const families = Array.from(new Set(faces.map((f) => f.family)));
    Promise.all(
      families.flatMap((fam) =>
        [400, 600, 700].map((w) =>
          (document as Document).fonts.load(`${w} 40px ${fam}`),
        ),
      ),
    )
      .then(() => (document as Document).fonts.ready)
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }
}
