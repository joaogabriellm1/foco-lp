import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const id = Number(req.query.id);
  if (!id) return res.status(400).json({ error: "id inválido" });

  if (req.method === "PUT") {
    const { name, status, summary, img, sortOrder } = req.body;
    if (!name || !status || !summary)
      return res
        .status(400)
        .json({ error: "name, status e summary são obrigatórios" });
    const course = await prisma.course.update({
      where: { id },
      data: {
        name,
        status,
        summary,
        img: img ?? "",
        sortOrder: sortOrder ?? 0,
      },
    });
    return res.json(course);
  }

  if (req.method === "DELETE") {
    await prisma.course.delete({ where: { id } });
    return res.json({ ok: true });
  }

  res.setHeader("Allow", ["PUT", "DELETE"]);
  res.status(405).end();
}
