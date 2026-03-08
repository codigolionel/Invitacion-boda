/* Sección sobre la pareja - layout editorial alternado */
import brideImg from "@/assets/bride.jpg";
import groomImg from "@/assets/groom.jpg";
import couple1 from "@/assets/couple-1.jpg";
import couple3 from "@/assets/couple-3.jpg";
import floralOrnament from "@/assets/floral-ornament.png";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutCouple = () => {
  const { ref: brideRef, isVisible: brideVisible } = useScrollAnimation();
  const { ref: groomRef, isVisible: groomVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Bloque de la novia */}
        <div
          ref={brideRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-20 md:mb-28 transition-all duration-1000 ${
            brideVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Fotos de la novia */}
          <div className="grid grid-cols-2 gap-3">
            <img
              src={brideImg}
              alt="Amelia, la novia"
              className="w-full h-72 md:h-96 object-cover rounded-sm col-span-2"
            />
            <img
              src={couple1}
              alt="Pareja juntos"
              className="w-full h-40 object-cover rounded-sm"
            />
            <img
              src={couple3}
              alt="Pareja riendo"
              className="w-full h-40 object-cover rounded-sm"
            />
          </div>

          {/* Info de la novia */}
          <div className="text-center md:text-left">
            <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">
              The Bride
            </p>
            <h2 className="font-display text-3xl md:text-4xl tracking-wedding uppercase text-foreground mb-6 font-light">
              Amelia Racine
            </h2>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6 font-light max-w-md">
              A dreamer with a heart full of love and laughter. Amelia's warmth and grace have
              touched everyone fortunate enough to cross her path. With her radiant smile and gentle
              spirit, she turns every ordinary moment into something magical.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Instagram className="w-4 h-4 text-muted-foreground hover:text-gold transition-colors cursor-pointer" />
              <Facebook className="w-4 h-4 text-muted-foreground hover:text-gold transition-colors cursor-pointer" />
              <Twitter className="w-4 h-4 text-muted-foreground hover:text-gold transition-colors cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Ornamento central */}
        <img src={floralOrnament} alt="" className="w-16 mx-auto mb-20 md:mb-28 opacity-60" />

        {/* Bloque del novio */}
        <div
          ref={groomRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center transition-all duration-1000 ${
            groomVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Info del novio */}
          <div className="text-center md:text-right order-2 md:order-1">
            <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">
              The Groom
            </p>
            <h2 className="font-display text-3xl md:text-4xl tracking-wedding uppercase text-foreground mb-6 font-light">
              James Cameron
            </h2>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6 font-light max-w-md md:ml-auto">
              A devoted soul whose strength and kindness know no bounds. James brings joy and
              stability to every room he enters. His unwavering dedication and tender heart make
              him the perfect partner for life's greatest adventure.
            </p>
            <div className="flex gap-4 justify-center md:justify-end">
              <Instagram className="w-4 h-4 text-muted-foreground hover:text-gold transition-colors cursor-pointer" />
              <Facebook className="w-4 h-4 text-muted-foreground hover:text-gold transition-colors cursor-pointer" />
              <Twitter className="w-4 h-4 text-muted-foreground hover:text-gold transition-colors cursor-pointer" />
            </div>
          </div>

          {/* Fotos del novio */}
          <div className="grid grid-cols-2 gap-3 order-1 md:order-2">
            <img
              src={groomImg}
              alt="James, el novio"
              className="w-full h-72 md:h-96 object-cover rounded-sm col-span-2"
            />
            <img
              src={couple1}
              alt="Pareja juntos"
              className="w-full h-40 object-cover rounded-sm"
            />
            <img
              src={couple3}
              alt="Momentos románticos"
              className="w-full h-40 object-cover rounded-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCouple;
