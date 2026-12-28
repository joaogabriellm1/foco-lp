import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";

const FAVICON_PATH = path.join(process.cwd(), "public", "favicon.ico");

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  if (!fs.existsSync(FAVICON_PATH)) {
    return res.status(404).end();
  }

  res.setHeader("Content-Type", "image/x-icon");
  res.setHeader("Cache-Control", "public, max-age=86400");
  fs.createReadStream(FAVICON_PATH).pipe(res);
}
