import type { NextApiRequest, NextApiResponse } from "next";
import dbConnect from "@/lib/mongodb";
import Gallery from "@/models/Gallery";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const { category } = req.query;
      const filter = category && category !== "all" ? { category } : {};
      const images = await Gallery.find(filter).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: images });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to fetch images" });
    }
  }

  if (req.method === "POST") {
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ success: false, error: "Unauthorized" });
    }

    try {
      const { title, category, imageUrl, publicId } = req.body;
      const image = await Gallery.create({ title, category, imageUrl, publicId });
      return res.status(201).json({ success: true, data: image });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to create image" });
    }
  }

  if (req.method === "DELETE") {
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ success: false, error: "Unauthorized" });
    }

    try {
      const { id } = req.query;
      await Gallery.findByIdAndDelete(id);
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to delete image" });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
