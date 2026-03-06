import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { Upload, Image as ImageIcon, MessageSquare, LogOut, Trash2, ExternalLink } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("gallery");
  const [images, setImages] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (activeTab === "gallery") fetchImages();
    if (activeTab === "contacts") fetchContacts();
  }, [activeTab]);

  const fetchImages = async () => {
    const res = await fetch("/api/gallery");
    const data = await res.json();
    if (data.success) setImages(data.data);
  };

  const fetchContacts = async () => {
    const res = await fetch("/api/contact");
    const data = await res.json();
    if (data.success) setContacts(data.data);
  };

  const handleUploadSuccess = async (result: any, category: string, title: string) => {
    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        category,
        imageUrl: result.info.secure_url,
        publicId: result.info.public_id,
      }),
    });

    if (res.ok) {
      toast.success("Image uploaded!");
      fetchImages();
    }
  };

  const handleBulkUpload = async (results: any[], category: string) => {
    const images = results.map((r, i) => ({
      title: `${category} ${i + 1}`,
      category,
      imageUrl: r.info.secure_url,
      publicId: r.info.public_id,
    }));

    const res = await fetch("/api/gallery/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ images }),
    });

    if (res.ok) {
      toast.success(`${images.length} images uploaded!`);
      fetchImages();
    }
  };

  const deleteImage = async (id: string) => {
    if (!confirm("Delete this image?")) return;
    const res = await fetch(`/api/gallery?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Image deleted!");
      fetchImages();
    }
  };

  const updateContactStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/contact/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      toast.success("Status updated!");
      fetchContacts();
    }
  };

  const deleteContact = async (id: string) => {
    if (!confirm("Delete this contact?")) return;
    const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Contact deleted!");
      fetchContacts();
    }
  };

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("gallery")}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeTab === "gallery" ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            <ImageIcon className="inline mr-2" size={18} /> Gallery
          </button>
          <button
            onClick={() => setActiveTab("contacts")}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeTab === "contacts" ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            <MessageSquare className="inline mr-2" size={18} /> Contacts
          </button>
        </div>

        {activeTab === "gallery" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {["girls", "boys", "kids", "real"].map((cat) => (
                <div key={cat} className="bg-card p-6 rounded-xl">
                  <h3 className="font-semibold mb-4 capitalize">{cat}</h3>
                  <CldUploadWidget
                    uploadPreset="ml_default"
                    onSuccess={(result) => {
                      const title = prompt("Enter image title:");
                      if (title) handleUploadSuccess(result, cat, title);
                    }}
                  >
                    {({ open }) => (
                      <button
                        onClick={() => open()}
                        className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90"
                      >
                        <Upload className="inline mr-2" size={16} /> Upload
                      </button>
                    )}
                  </CldUploadWidget>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {images.map((img: any) => (
                <div key={img._id} className="relative group">
                  <img src={img.imageUrl} alt={img.title} className="w-full h-48 object-cover rounded-lg" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                    <button
                      onClick={() => deleteImage(img._id)}
                      className="p-2 bg-destructive rounded-full"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="text-xs mt-2 font-semibold">{img.title}</p>
                  <p className="text-xs text-muted-foreground capitalize">{img.category}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "contacts" && (
          <div className="space-y-4">
            {contacts.map((contact: any) => (
              <div key={contact._id} className="bg-card p-6 rounded-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{contact.name}</h3>
                    <p className="text-sm text-muted-foreground">{contact.phone}</p>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={contact.status}
                      onChange={(e) => updateContactStatus(contact._id, e.target.value)}
                      className="px-3 py-1 rounded-lg bg-secondary text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="contacted">Contacted</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button
                      onClick={() => deleteContact(contact._id)}
                      className="p-2 bg-destructive text-destructive-foreground rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold">Event:</span> {contact.eventType}
                  </div>
                  <div>
                    <span className="font-semibold">Date:</span> {contact.date}
                  </div>
                </div>
                {contact.message && (
                  <p className="mt-4 text-sm bg-secondary p-3 rounded-lg">{contact.message}</p>
                )}
                <div className="flex gap-2 mt-4">
                  <a
                    href={`https://wa.me/${contact.phone.replace(/\D/g, "")}?text=Hi ${contact.name}, regarding your ${contact.eventType} booking...`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:opacity-90"
                  >
                    <ExternalLink size={16} /> WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
