import type { NextApiRequest, NextApiResponse } from "next";
import dbConnect from "@/lib/mongodb";
import Gallery from "@/models/Gallery";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ success: false, error: "Unauthorized" });
  }

  await dbConnect();

  try {
    const { images } = req.body;
    const createdImages = await Gallery.insertMany(images);
    return res.status(201).json({ success: true, data: createdImages });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Failed to upload images" });
  }
}
