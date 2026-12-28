import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export type { Course } from "@prisma/client";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === "GET") {
    const courses = await prisma.course.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    return res.json(courses);
  }

  if (req.method === "POST") {
    const { name, status, summary, img } = req.body;
    if (!name || !status || !summary)
      return res
        .status(400)
        .json({ error: "name, status e summary são obrigatórios" });
    const course = await prisma.course.create({
      data: { name, status, summary, img: img ?? "" },
    });
    return res.status(201).json(course);
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end();
}
