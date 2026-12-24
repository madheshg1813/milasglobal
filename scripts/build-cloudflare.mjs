// Builds the site for Cloudflare: type check, `cf build` (which runs Astro with the Cloudflare adapter and writes
// .cloudflare/output), then the image size check. `npx cf deploy --prebuilt` uploads the result (docs/cloudflare.md).
import { spawnSync } from "node:child_process";

const env = { ...process.env, DEPLOY_TARGET: "cloudflare" };
for (const command of ["astro check", "cf build", "node scripts/fit-images.mjs"]) {
  const { status } = spawnSync(command, { stdio: "inherit", shell: true, env });
  if (status !== 0) process.exit(status ?? 1);
}
