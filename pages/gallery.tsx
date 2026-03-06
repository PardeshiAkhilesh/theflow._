import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Star } from "@/components/DoodleElements";

const categories = [
  { name: "All", key: "all" },
  { name: "Girls Face Painting", key: "girls" },
  { name: "Boys Face Painting", key: "boys" },
  { name: "Kids Face Painting", key: "kids" },
  { name: "Our Real Work", key: "real" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  const fetchImages = async () => {
    setLoading(true);
    const res = await fetch(`/api/gallery?category=${activeCategory}`);
    const data = await res.json();
    if (data.success) {
      setImages(data.data);
    }
    setLoading(false);
  };

  return (
    <div className="pt-20 md:pt-24 pb-20">
      <section className="py-12 px-4 text-center">
        <Star className="text-3xl" />
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">Our Gallery</h1>
        <div className="section-divider mb-6" />
        <p className="font-body text-muted-foreground max-w-xl mx-auto">
          Browse our colorful world of face painting and temporary tattoos!
        </p>
      </section>

      {/* Filters */}
      <div className="container mx-auto px-4 mb-10">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full font-body font-semibold text-sm transition-all ${
                activeCategory === cat.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4">
        {loading ? (
          <div className="text-center py-20">Loading...</div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {images.map((img: any) => (
                <motion.div
                  key={img._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-md"
                  onClick={() => setLightboxImage(img.imageUrl)}
                >
                  <img src={img.imageUrl} alt={img.title} className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-display text-primary-foreground text-lg font-semibold">{img.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightboxImage}
              alt="Gallery preview"
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 bg-primary-foreground/20 backdrop-blur-sm p-2 rounded-full hover:bg-primary-foreground/40"
            >
              <X className="text-primary-foreground" size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
