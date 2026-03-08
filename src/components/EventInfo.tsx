/* Sección de información del evento con acordeón */
import weddingFlowers from "@/assets/wedding-flowers.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const eventInfo = [
  {
    title: "Código de Vestimenta",
    content: "Les pedimos amablemente vestimenta formal o semi-formal. Las damas están invitadas a usar vestidos elegantes o de cóctel, mientras que los caballeros deben usar traje o esmoquin. Por favor eviten el color blanco en honor a la novia.",
  },
  {
    title: "Detalles de la Ceremonia",
    content: "La ceremonia comenzará puntualmente a las 10:00 AM en la Iglesia San Patricio. Por favor lleguen 30 minutos antes. La ceremonia será seguida por un breve cóctel en el jardín de la iglesia.",
  },
  {
    title: "Información de la Recepción",
    content: "La recepción se llevará a cabo en el Salón Gran Palacio, comenzando a la 1:00 PM. Disfruten de una cena gourmet, música en vivo y baile durante toda la noche. La celebración concluirá a medianoche.",
  },
  {
    title: "Alojamiento para Invitados",
    content: "Hemos reservado un bloque de habitaciones en El Gran Hotel a una tarifa especial. Por favor mencionen 'Boda Amelia & James' al reservar. El hotel está a 5 minutos en auto de ambos lugares.",
  },
];

const EventInfo = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 bg-warm-white">
      <div ref={ref} className={`max-w-6xl mx-auto px-4 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        <div className="text-center mb-14">
          <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">Detalles</p>
          <h2 className="font-display text-3xl md:text-5xl tracking-wedding uppercase text-foreground font-light">
            Información del Evento
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Accordion type="single" collapsible className="space-y-2">
            {eventInfo.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-beige-dark">
                <AccordionTrigger className="font-display text-base tracking-wedding uppercase text-foreground hover:text-gold py-5 hover:no-underline">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-sans text-sm leading-relaxed font-light pb-5">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="hidden md:block">
            <img src={weddingFlowers} alt="Flores de boda elegantes" className="w-full h-[500px] object-cover rounded-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventInfo;
