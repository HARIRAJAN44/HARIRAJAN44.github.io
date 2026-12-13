import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Next 16.3 exports nested page segments, but its client requests dotted filenames on static hosts.
for (const route of readdirSync("out")) {
  const segment = "__next." + route;
  const source = join("out", route, segment, "__PAGE__.txt");
  if (existsSync(source))
    copyFileSync(source, join("out", route, segment + ".__PAGE__.txt"));
}
