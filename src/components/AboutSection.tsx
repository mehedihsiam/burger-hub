import imgMenu1 from "@assets/menu-1.jpeg";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white text-black py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative h-[600px] w-full">
          <img
            src={imgMenu1}
            alt="Burger Hub Preparation"
            className="absolute top-0 right-0 w-[80%] h-[90%] object-cover z-10 shadow-2xl"
          />
          <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-secondary z-20 flex items-center justify-center p-8">
            <h3 className="font-display text-6xl leading-[0.8] text-black">
              NO
              <br />
              COMPROMISE
            </h3>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-4 text-primary text-sm tracking-widest uppercase mb-4">
            <div className="w-8 h-px bg-primary" />
            Our Story
          </div>
          <h2 className="font-display text-5xl md:text-7xl tracking-wider mb-8">
            STREET LEVEL COOL.
            <br />
            PREMIUM CRAFT.
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            All smash burgers made with Halal 3oz Prime Beef Patties, Melted
            Cheese, Caramelised Onions & Hub Special Sauce, on Buttered Soft
            Brioche / Seeded Buns.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We take our burgers seriously. It feels like a midnight food truck
            that somehow became legendary.
          </p>
        </div>
      </div>
    </section>
  );
}
