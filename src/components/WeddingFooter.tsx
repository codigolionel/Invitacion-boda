/* Footer elegante de boda */
import floralOrnament from "@/assets/floral-ornament.png";
import { Instagram, Facebook, Twitter, Heart } from "lucide-react";

const WeddingFooter = () => {
  return (
    <footer className="py-16 md:py-20 bg-soft-black text-primary-foreground/80">
      <div className="max-w-6xl mx-auto px-4">
        {/* Logo y ornamento */}
        <div className="text-center mb-12">
          <img src={floralOrnament} alt="" className="w-16 mx-auto mb-4 opacity-50 invert" />
          <h3 className="font-display text-3xl tracking-wedding text-primary-foreground">
            A <span className="italic">&</span> J
          </h3>
        </div>

        {/* Columnas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
          <div>
            <h4 className="font-display text-sm tracking-wedding-wide uppercase text-primary-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-sans text-xs font-light text-primary-foreground/60">
              <li className="hover:text-gold cursor-pointer transition-colors">Our Story</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Gallery</li>
              <li className="hover:text-gold cursor-pointer transition-colors">RSVP</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Event Details</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm tracking-wedding-wide uppercase text-primary-foreground mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2 font-sans text-xs font-light text-primary-foreground/60">
              <li>hello@ameliaandjames.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
            <div className="flex gap-4 justify-center mt-4">
              <Instagram className="w-4 h-4 text-primary-foreground/60 hover:text-gold transition-colors cursor-pointer" />
              <Facebook className="w-4 h-4 text-primary-foreground/60 hover:text-gold transition-colors cursor-pointer" />
              <Twitter className="w-4 h-4 text-primary-foreground/60 hover:text-gold transition-colors cursor-pointer" />
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm tracking-wedding-wide uppercase text-primary-foreground mb-4">
              Location
            </h4>
            <p className="font-sans text-xs font-light text-primary-foreground/60 leading-relaxed">
              Saint Patrick Church<br />
              123 Wedding Lane<br />
              Paris, France
            </p>
          </div>
        </div>

        {/* Divisor */}
        <div className="w-full h-px bg-primary-foreground/10 mb-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="font-sans text-xs text-primary-foreground/40 flex items-center justify-center gap-1">
            © 2024 Amelia & James Wedding — Made with <Heart className="w-3 h-3 text-gold" /> Love
          </p>
        </div>
      </div>
    </footer>
  );
};

export default WeddingFooter;
