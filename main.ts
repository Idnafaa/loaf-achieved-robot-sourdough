// Loaf Achieved — entry program.
//
// The picture itself ships beside this file as loaf.jpg (a 1024x1024 JPEG,
// well under the 1 MiB gate). All this program has to do is hand those exact
// bytes to the grader at /output/entry.png, the same way on every run, with
// no network and no surprises.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The gate, restated so a bad asset fails loudly here instead of silently
// scoring zero in the sandbox: a whole JPEG (or PNG), at most 1 MiB.
const GATE_MAX_BYTES = 1_048_576;

const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, "loaf.jpg"));

const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isJpeg) {
  throw new Error("loaf.jpg is not a JPEG; refusing to ship it");
}
if (bytes.length > GATE_MAX_BYTES) {
  throw new Error(
    `loaf.jpg is ${bytes.length} bytes, over the ${GATE_MAX_BYTES}-byte gate`,
  );
}

const destination = "/output/entry.png";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, bytes);

console.log(
  `loaf achieved: wrote ${destination} (${bytes.length} bytes, JPEG)`,
);
