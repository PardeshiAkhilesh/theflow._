import { Link } from "react-router-dom";
import { Instagram, Phone, Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="font-script text-3xl mb-3">The Flow</h3>
          <p className="font-body text-primary-foreground/70 text-sm leading-relaxed">
            Face Painting & Temporary Tattoos for events, festivals, and celebrations. We paint joy! ✨
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "Gallery", "Services", "About", "Contact"].map((item) => (
              <li key={item}>
                <Link to={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="font-body text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-3">Connect</h4>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/_the.flow._?igsh=cmx5dHQ3bXBhdGZk" target="_blank" rel="noopener noreferrer" className="hover:text-pastel-pink transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://wa.me/918421252194" target="_blank" rel="noopener noreferrer" className="hover:text-teal-light transition-colors">
              <Phone size={24} />
            </a>
          </div>
          <p className="mt-3 font-body text-sm text-primary-foreground/70">+91 84212 52194</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 pt-6 text-center">
        <p className="font-body text-sm text-primary-foreground/50 flex items-center justify-center gap-1">
          Made with <Heart size={14} className="text-accent" /> by The Flow © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
