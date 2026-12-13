import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const resumeRevision = createHash("sha256")
  .update(readFileSync(join(process.cwd(), "public", "resume.pdf")))
  .digest("hex")
  .slice(0, 16);

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_RESUME_URL: `/resume.pdf?v=${resumeRevision}`,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
