import fs from "node:fs";
import path from "node:path";

interface Part {
  name: string;
  file: string;
  /** Local parts only: name of the generated part to insert after, when `name` is new. */
  after?: string;
}

const root = path.join(process.cwd(), "src", "styles");

function load(folder: string) {
  const dir = path.join(root, folder);
  const parts = JSON.parse(fs.readFileSync(path.join(dir, "parts.json"), "utf8")) as Part[];
  return parts.map((p) => ({ ...p, css: fs.readFileSync(path.join(dir, p.file), "utf8") }));
}

/**
 * `onda/` is generated from the template by tools/extract-onda.mjs and gets overwritten on every run.
 * `onda-local/` is hand-written and survives it: a part with the same name replaces the generated one,
 * a new name is inserted after `after` (or at the end). Layer order still comes from layers.css.
 */
function merge() {
  const generated = load("onda");
  const local = load("onda-local");
  const replaced = new Map(local.map((p) => [p.name, p]));
  const result = generated.map((p) => replaced.get(p.name) ?? p);
  for (const p of local) {
    if (generated.some((g) => g.name === p.name)) continue;
    const at = result.findIndex((r) => r.name === p.after);
    result.splice(at === -1 ? result.length : at + 1, 0, p);
  }
  return result;
}

/** Production reads the files once; development re-reads them per render so CSS edits show up on refresh. */
const built = process.env.NODE_ENV === "production" ? merge() : null;

/**
 * Onda's CSS, one <style> per part and in template order (layers, tokens, base, sections, scenes). They stay
 * separate because the motion script switches off a single scene's <style data-8b-part="scene:id"> if that
 * scene fails. The home page is static, so in production this is read once at build time.
 */
export function OndaStyles({ include }: { include?: readonly string[] } = {}) {
  const all = built ?? merge();
  // Parts named "page:*" belong to a single route and are only loaded where that route asks for them.
  const styles = include ? all.filter((s) => include.includes(s.name)) : all.filter((s) => !s.name.startsWith("page:"));
  return (
    <>
      {styles.map((s) => (
        <style key={s.name} data-8b-part={s.name} dangerouslySetInnerHTML={{ __html: s.css }} />
      ))}
    </>
  );
}
