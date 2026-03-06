import type { NextApiRequest, NextApiResponse } from "next";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ success: false, error: "Unauthorized" });
  }

  await dbConnect();

  if (req.method === "PATCH") {
    try {
      const { id } = req.query;
      const { status } = req.body;
      // @ts-ignore
      const contact = await Contact.findByIdAndUpdate(id, { status }, { new: true });
      return res.status(200).json({ success: true, data: contact });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to update contact" });
    }
  }

  if (req.method === "DELETE") {
    try {
      const { id } = req.query;
      // @ts-ignore
      await Contact.findByIdAndDelete(id);
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to delete contact" });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
