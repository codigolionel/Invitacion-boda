/* Sección de fecha, ceremonia, recepción y countdown */
import { useEffect, useState } from "react";
import floralOrnament from "@/assets/floral-ornament.png";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const targetDate = new Date("2024-02-14T10:00:00").getTime();

const DateSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-warm-white">
      <div
        className={`max-w-4xl mx-auto text-center px-4 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Ornamento */}
        <img src={floralOrnament} alt="" className="w-20 mx-auto mb-6 opacity-80" />

        {/* Save the date */}
        <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">
          Save the Date
        </p>
        <h2 className="font-display text-3xl md:text-5xl tracking-wedding text-foreground mb-10 uppercase font-light">
          Saturday | 14 February 2024
        </h2>

        {/* Divisor */}
        <div className="w-16 h-px bg-gold mx-auto mb-10 opacity-50" />

        {/* Ceremonia y recepción */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div>
            <h3 className="font-display text-xl tracking-wedding uppercase text-foreground mb-2">
              The Ceremony
            </h3>
            <p className="text-muted-foreground font-sans text-sm font-light">Saint Patrick Church</p>
            <p className="text-gold font-sans text-sm">10:00 AM</p>
          </div>
          <div>
            <h3 className="font-display text-xl tracking-wedding uppercase text-foreground mb-2">
              The Reception
            </h3>
            <p className="text-muted-foreground font-sans text-sm font-light">Grand Palace Hall</p>
            <p className="text-gold font-sans text-sm">1:00 PM</p>
          </div>
        </div>

        {/* Countdown */}
        <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
          {[
            { value: timeLeft.days, label: "Days" },
            { value: timeLeft.hours, label: "Hours" },
            { value: timeLeft.minutes, label: "Minutes" },
            { value: timeLeft.seconds, label: "Seconds" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl text-foreground mb-1">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="text-xs text-muted-foreground tracking-wedding-wide uppercase font-sans">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DateSection;
