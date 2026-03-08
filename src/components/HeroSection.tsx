/* Sección Hero - pantalla completa con foto romántica */
import heroImg from "@/assets/hero-wedding.jpg";
import floralOrnament from "@/assets/floral-ornament.png";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Foto de fondo */}
      <img
        src={heroImg}
        alt="Amelia y James caminando en el campo"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay oscuro suave */}
      <div className="absolute inset-0 bg-gradient-to-b from-soft-black/40 via-soft-black/20 to-soft-black/50" />

      {/* Contenido centrado */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-primary-foreground text-center px-4">
        {/* Ornamento floral superior */}
        <img
          src={floralOrnament}
          alt=""
          className="w-28 md:w-36 mb-6 opacity-90"
        />

        {/* Iniciales */}
        <p className="font-serif text-lg md:text-xl tracking-wedding-wide mb-4 opacity-90">
          A & J
        </p>

        {/* Nombres principales */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-wedding mb-6 font-light uppercase">
          Amelia <span className="italic font-normal">&</span> James
        </h1>

        {/* Subtítulo */}
        <p className="font-sans text-sm md:text-base tracking-wedding opacity-85 max-w-md leading-relaxed font-light">
          Together With Their Families<br />
          Invite You To Celebrate Their Wedding
        </p>

        {/* Indicador de scroll */}
        <div className="absolute bottom-10 animate-bounce-gentle">
          <ChevronDown className="w-6 h-6 opacity-70" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
