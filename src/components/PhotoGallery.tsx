/* Galería de fotos tipo masonry */
import couple1 from "@/assets/couple-1.jpg";
import couple2 from "@/assets/couple-2.jpg";
import couple3 from "@/assets/couple-3.jpg";
import couple4 from "@/assets/couple-4.jpg";
import couple5 from "@/assets/couple-5.jpg";
import couple6 from "@/assets/couple-6.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const photos = [
  { src: couple1, alt: "Pareja al atardecer", span: "col-span-1 row-span-2" },
  { src: couple2, alt: "Caminando juntos", span: "col-span-1 row-span-1" },
  { src: couple3, alt: "Riendo en el jardín", span: "col-span-1 row-span-1" },
  { src: couple4, alt: "Anillos de boda", span: "col-span-1 row-span-1" },
  { src: couple5, alt: "Bailando al atardecer", span: "col-span-1 row-span-2" },
  { src: couple6, alt: "Ramo de flores", span: "col-span-1 row-span-1" },
];

const PhotoGallery = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`max-w-6xl mx-auto px-4 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        <div className="text-center mb-14">
          <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">Photo Gallery</p>
          <h2 className="font-display text-3xl md:text-5xl tracking-wedding uppercase text-foreground font-light">
            Captured Moments of Our Love
          </h2>
        </div>

        {/* Grid masonry */}
        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] md:auto-rows-[220px] gap-3">
          {photos.map((photo, i) => (
            <div key={i} className={`${photo.span} overflow-hidden rounded-sm group cursor-pointer`}>
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 group-hover:shadow-lg"
              />
            </div>
          ))}
        </div>

        {/* Botón ver más */}
        <div className="text-center mt-10">
          <button className="font-sans text-xs tracking-wedding-wide uppercase border border-gold text-gold px-8 py-3 hover:bg-gold hover:text-primary-foreground transition-all duration-300">
            View All
          </button>
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
