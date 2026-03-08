/* Sección RSVP con formulario elegante */
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const RsvpSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "", email: "", guests: "1", meal: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("¡Gracias por confirmar tu asistencia!");
  };

  const inputClasses =
    "w-full bg-transparent border-b border-beige-dark focus:border-gold outline-none py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors";

  return (
    <section id="rsvp" className="py-20 md:py-28 bg-beige">
      <div ref={ref} className={`max-w-2xl mx-auto px-4 text-center transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">Confirmación</p>
        <h2 className="font-display text-3xl md:text-5xl tracking-wedding uppercase text-foreground mb-4 font-light">
          No Podemos Esperar Para Verte
        </h2>
        <p className="text-muted-foreground font-sans text-sm font-light mb-12">
          Por favor confirma antes del 15 de enero de 2024
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="Tu Nombre" required className={inputClasses}
              value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <input type="email" placeholder="Tu Email" required className={inputClasses}
              value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <select className={`${inputClasses} cursor-pointer`}
              value={formData.guests} onChange={(e) => setFormData({ ...formData, guests: e.target.value })}>
              <option value="1">1 Invitado</option>
              <option value="2">2 Invitados</option>
              <option value="3">3 Invitados</option>
              <option value="4">4 Invitados</option>
            </select>
            <select className={`${inputClasses} cursor-pointer`}
              value={formData.meal} onChange={(e) => setFormData({ ...formData, meal: e.target.value })}>
              <option value="">Preferencia de Menú</option>
              <option value="meat">Carne</option>
              <option value="fish">Pescado</option>
              <option value="vegetarian">Vegetariano</option>
              <option value="vegan">Vegano</option>
            </select>
          </div>

          <textarea placeholder="Tu Mensaje (opcional)" rows={3} className={`${inputClasses} resize-none`}
            value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />

          <div className="text-center pt-4">
            <button type="submit" className="font-sans text-xs tracking-wedding-wide uppercase bg-gold text-primary-foreground px-12 py-4 hover:bg-gold-dark transition-all duration-300">
              Confirmar Asistencia
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default RsvpSection;
