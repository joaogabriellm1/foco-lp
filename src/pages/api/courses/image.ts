import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";

const COURSES_DIR = path.join(process.cwd(), "public", "courses");

const MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const file = req.query.file as string;
  if (!file || file.includes("..") || file.includes("/")) {
    return res.status(400).end();
  }

  const filePath = path.join(COURSES_DIR, file);
  if (!fs.existsSync(filePath)) {
    return res.status(404).end();
  }

  const ext = path.extname(file).toLowerCase();
  const mime = MIME[ext] ?? "application/octet-stream";

  res.setHeader("Content-Type", mime);
  res.setHeader("Cache-Control", "public, max-age=86400");
  fs.createReadStream(filePath).pipe(res);
}
