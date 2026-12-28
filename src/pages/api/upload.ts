import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs";
import path from "path";

export const config = { api: { bodyParser: false } };

const UPLOAD_DIR = path.join(process.cwd(), "public", "courses");

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end();
  }

  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

  const form = formidable({
    uploadDir: UPLOAD_DIR,
    keepExtensions: true,
    maxFileSize: 5 * 1024 * 1024,
  });

  try {
    const [, files] = await form.parse(req);
    const file = Array.isArray(files.image) ? files.image[0] : files.image;
    if (!file) return res.status(400).json({ error: "Nenhum arquivo enviado" });

    const originalName = file.originalFilename ?? "image";
    const ext = path.extname(originalName);
    const base = path
      .basename(originalName, ext)
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase();
    const newFilename = `${base}-${Date.now()}${ext}`;
    const newPath = path.join(UPLOAD_DIR, newFilename);
    fs.renameSync(file.filepath, newPath);

    return res.json({ filename: newFilename, url: `/courses/${newFilename}` });
  } catch {
    return res.status(500).json({ error: "Erro ao salvar imagem" });
  }
}
