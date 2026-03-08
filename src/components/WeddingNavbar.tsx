/* Barra de navegación elegante con menú hamburguesa en móvil */
import { useState, useEffect } from "react";
import floralOrnament from "@/assets/floral-ornament.png";
import { Facebook, Twitter, Instagram } from "lucide-react";

const navLinks = [
  { label: "HOME", href: "#hero" },
  { label: "OUR STORY", href: "#story" },
  { label: "GALLERY", href: "#gallery" },
  { label: "BLOG", href: "#blog" },
  { label: "CONTACT US", href: "#map" },
];

const WeddingNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Barra superior dorada */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gold z-[60]" />

      <nav
        className={`fixed top-1 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur shadow-sm"
            : "bg-background/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 md:h-20">
          {/* Iconos sociales - solo desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Facebook className="w-3.5 h-3.5 text-foreground/50 hover:text-gold transition-colors cursor-pointer" />
            <Twitter className="w-3.5 h-3.5 text-foreground/50 hover:text-gold transition-colors cursor-pointer" />
            <Instagram className="w-3.5 h-3.5 text-foreground/50 hover:text-gold transition-colors cursor-pointer" />
          </div>

          {/* Links izquierda - solo desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 2).map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="font-sans text-xs tracking-wedding-wide text-foreground/70 hover:text-gold transition-colors uppercase"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Hamburguesa - solo móvil */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span
              className={`block w-5 h-px bg-foreground transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-foreground transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-foreground transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              }`}
            />
          </button>

          {/* Logo central */}
          <button
            onClick={() => handleNav("#hero")}
            className="flex flex-col items-center cursor-pointer"
          >
            <div className="relative flex items-center gap-2">
              <span className="font-display text-2xl md:text-3xl text-foreground tracking-wider">A</span>
              <img src={floralOrnament} alt="" className="w-8 h-8 object-contain opacity-70" />
              <span className="font-display text-2xl md:text-3xl text-foreground tracking-wider">J</span>
            </div>
          </button>

          {/* Links derecha - solo desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(2, 4).map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="font-sans text-xs tracking-wedding-wide text-foreground/70 hover:text-gold transition-colors uppercase"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#map")}
              className="font-sans text-xs tracking-wedding-wide text-foreground/70 hover:text-gold transition-colors uppercase"
            >
              CONTACT US
            </button>
          </div>

          {/* Botón RSVP - solo desktop */}
          <button
            onClick={() => handleNav("#rsvp")}
            className="hidden lg:block border border-gold text-gold font-sans text-xs tracking-wedding-wide px-6 py-2 hover:bg-gold hover:text-primary-foreground transition-all duration-300 uppercase"
          >
            RSVP
          </button>

          {/* Spacer móvil para centrar logo */}
          <div className="lg:hidden w-10" />
        </div>
      </nav>

      {/* Menú móvil desplegable */}
      <div
        className={`fixed inset-0 z-40 bg-background transition-all duration-500 flex flex-col items-center justify-center gap-8 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        {navLinks.map((link) => (
          <button
            key={link.label}
            onClick={() => handleNav(link.href)}
            className="font-display text-xl tracking-wedding-wide text-foreground/80 hover:text-gold transition-colors uppercase"
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => handleNav("#rsvp")}
          className="mt-4 border border-gold text-gold font-sans text-sm tracking-wedding-wide px-8 py-3 hover:bg-gold hover:text-primary-foreground transition-all duration-300 uppercase"
        >
          RSVP
        </button>
        <div className="flex gap-4 mt-4">
          <Facebook className="w-4 h-4 text-foreground/50 hover:text-gold transition-colors cursor-pointer" />
          <Twitter className="w-4 h-4 text-foreground/50 hover:text-gold transition-colors cursor-pointer" />
          <Instagram className="w-4 h-4 text-foreground/50 hover:text-gold transition-colors cursor-pointer" />
        </div>
      </div>
    </>
  );
};

export default WeddingNavbar;
