import { formatDuration } from "dateshape";
import { exec } from "./utils/exec.ts";
import { log } from "./utils/log.ts";

export async function runTypeCheck() {
  let t0 = Date.now();
  log("Typecheck [tsc v7+]");

  let { stdout, stderr } = await exec("tsc --noEmit");
  log(`${formatDuration(Date.now() - t0)}\n`);

  if (stdout) console.log(stdout);

  if (stderr) {
    console.log(stderr);
    process.exit(1);
  }
}
