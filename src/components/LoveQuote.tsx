/* Cita romántica centrada */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const LoveQuote = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 bg-beige">
      <div ref={ref} className={`max-w-3xl mx-auto text-center px-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        {/* Comilla decorativa */}
        <span className="font-display text-6xl text-gold opacity-40 leading-none block mb-4">"</span>

        <blockquote className="font-serif text-xl md:text-2xl italic text-foreground leading-relaxed mb-6 font-light">
          Love is composed of a single soul inhabiting two bodies. In every moment shared,
          in every glance exchanged, we discover the infinite beauty of a love that was written
          in the stars long before we ever met.
        </blockquote>

        {/* Divisor */}
        <div className="w-12 h-px bg-gold mx-auto mb-4 opacity-50" />

        <p className="font-sans text-xs tracking-wedding-wide uppercase text-muted-foreground">
          Amelia & James
        </p>
      </div>
    </section>
  );
};

export default LoveQuote;
