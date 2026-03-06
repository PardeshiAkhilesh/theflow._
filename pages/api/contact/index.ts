import type { NextApiRequest, NextApiResponse } from "next";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === "POST") {
    try {
      const { name, phone, eventType, date, message } = req.body;
      
      // @ts-ignore
      const contact = await Contact.create({ name, phone, eventType, date, message });

      // Send email notification
      if (process.env.RESEND_API_KEY) {
        try {
          await resend.emails.send({
            from: process.env.EMAIL_FROM || "noreply@theflow.com",
            to: process.env.ADMIN_EMAIL || "admin@theflow.com",
            subject: `New Booking Request from ${name}`,
            html: `
              <h2>New Booking Request</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Event Type:</strong> ${eventType}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Message:</strong> ${message}</p>
            `,
          });
        } catch (emailError) {
          console.error("Email send failed:", emailError);
        }
      }

      return res.status(201).json({ success: true, data: contact });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to submit contact" });
    }
  }

  if (req.method === "GET") {
    try {
      // @ts-ignore
      const contacts = await Contact.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: contacts });
    } catch (error) {
      return res.status(500).json({ success: false, error: "Failed to fetch contacts" });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
