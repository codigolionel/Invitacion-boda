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
    title: "Wedding Dress Code",
    content: "We kindly request formal or semi-formal attire. Ladies are encouraged to wear elegant gowns or cocktail dresses, while gentlemen should wear suits or tuxedos. Please avoid white to honor the bride.",
  },
  {
    title: "Ceremony Details",
    content: "The ceremony will begin promptly at 10:00 AM at Saint Patrick Church. Please arrive 30 minutes early. The ceremony will be followed by a brief cocktail hour in the church garden.",
  },
  {
    title: "Reception Information",
    content: "The reception will take place at the Grand Palace Hall, beginning at 1:00 PM. Enjoy a gourmet dinner, live music, and dancing throughout the evening. The celebration will conclude at midnight.",
  },
  {
    title: "Guest Accommodation",
    content: "We have reserved a block of rooms at The Grand Hotel at a special rate. Please mention 'Amelia & James Wedding' when booking. The hotel is a 5-minute drive from both venues.",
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
          <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">Details</p>
          <h2 className="font-display text-3xl md:text-5xl tracking-wedding uppercase text-foreground font-light">
            Event Information
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Acordeón */}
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

          {/* Imagen decorativa */}
          <div className="hidden md:block">
            <img
              src={weddingFlowers}
              alt="Flores de boda elegantes"
              className="w-full h-[500px] object-cover rounded-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventInfo;
