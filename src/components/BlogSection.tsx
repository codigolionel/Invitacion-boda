/* Sección de blog/artículos */
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const posts = [
  {
    image: blog1,
    title: "Preparing the Perfect Wedding Style",
    date: "December 10, 2023",
  },
  {
    image: blog2,
    title: "Choosing the Ideal Wedding Venue",
    date: "November 25, 2023",
  },
  {
    image: blog3,
    title: "Tips for a Memorable Wedding Day",
    date: "November 12, 2023",
  },
];

const BlogSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="blog" className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`max-w-6xl mx-auto px-4 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        <div className="text-center mb-14">
          <p className="text-gold tracking-wedding-wide text-xs font-sans uppercase mb-3">Wedding Tips</p>
          <h2 className="font-display text-3xl md:text-5xl tracking-wedding uppercase text-foreground font-light">
            Latest Blog & Article
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="overflow-hidden rounded-sm mb-5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-muted-foreground font-sans text-xs mb-2">{post.date}</p>
              <h3 className="font-display text-lg uppercase tracking-wider text-foreground group-hover:text-gold transition-colors">
                {post.title}
              </h3>
              <p className="text-gold text-xs tracking-wedding-wide uppercase mt-3 font-sans group-hover:underline">
                Read More →
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
