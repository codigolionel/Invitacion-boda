/* Sección de mapa con iframe de Google Maps */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const MapSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="map" ref={ref} className={`transition-all duration-1000 ${
      isVisible ? "opacity-100" : "opacity-0"
    }`}>
      <div className="w-full h-[400px] md:h-[500px] relative">
        <iframe
          title="Ubicación del evento"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615509614!3d48.85837007928757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sEiffel%20Tower!5e0!3m2!1sen!2sfr!4v1614168537862!5m2!1sen!2sfr"
          className="w-full h-full border-0 grayscale-[30%] contrast-[90%]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
};

export default MapSection;
