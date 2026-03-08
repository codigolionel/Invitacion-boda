/* Timeline horizontal de la historia de amor */
import timeline1 from "@/assets/timeline-1.jpg";
import timeline2 from "@/assets/timeline-2.jpg";
import timeline3 from "@/assets/timeline-3.jpg";
import timeline4 from "@/assets/timeline-4.jpg";
import floralOrnament from "@/assets/floral-ornament.png";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const milestones = [
  { year: "2018", title: "First Meeting", desc: "A chance encounter at a quaint coffee shop downtown", image: timeline1 },
  { year: "2019", title: "Dating Begins", desc: "Long walks, shared dreams, and falling deeply in love", image: timeline2 },
  { year: "2022", title: "The Proposal", desc: "A magical evening under the stars sealed our forever", image: timeline3 },
  { year: "2024", title: "The Wedding Day", desc: "The beginning of our greatest chapter together", image: timeline4 },
];

const LoveTimeline = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="story" className="py-20 md:py-28 bg-beige">
      <div ref={ref} className={`max-w-6xl mx-auto px-4 text-center transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        {/* Ornamento y título */}
        <img src={floralOrnament} alt="" className="w-16 mx-auto mb-4 opacity-70" />
        <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">Our Story</p>
        <h2 className="font-display text-3xl md:text-5xl tracking-wedding uppercase text-foreground mb-14 font-light">
          From First Glance to Forever
        </h2>

        {/* Timeline */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {milestones.map((m) => (
            <div key={m.year} className="group">
              <div className="overflow-hidden rounded-sm mb-4">
                <img
                  src={m.image}
                  alt={m.title}
                  className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-gold font-display text-lg mb-1">{m.year}</p>
              <h3 className="font-display text-base md:text-lg uppercase tracking-wedding text-foreground mb-1">
                {m.title}
              </h3>
              <p className="text-muted-foreground font-sans text-xs font-light leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveTimeline;
