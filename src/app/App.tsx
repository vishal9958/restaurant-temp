import { useState, useEffect } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Clock,
  Star,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";

const D = "'Playfair Display', Georgia, serif";
const B = "'Manrope', system-ui, sans-serif";

const IMG = {
  hero: "https://images.unsplash.com/photo-1776993298422-5b7df704c2c1?w=1920&h=1080&fit=crop&auto=format",
  dish1: "https://images.unsplash.com/photo-1661163081367-d4c17da3e259?w=800&h=600&fit=crop&auto=format",
  dish2: "https://images.unsplash.com/photo-1557079604-d28080618be0?w=800&h=600&fit=crop&auto=format",
  dish3: "https://images.unsplash.com/photo-1779635593752-232a6e3c82db?w=800&h=600&fit=crop&auto=format",
  about: "https://images.unsplash.com/photo-1776993298453-b4d53a7a040f?w=900&h=700&fit=crop&auto=format",
  g1: "https://images.unsplash.com/photo-1776993298422-3e8c397d0235?w=700&h=500&fit=crop&auto=format",
  g2: "https://images.unsplash.com/photo-1557079790-14cec130c267?w=600&h=800&fit=crop&auto=format",
  g3: "https://images.unsplash.com/photo-1557079790-51bc14db8421?w=700&h=500&fit=crop&auto=format",
  g4: "https://images.unsplash.com/photo-1771508559280-58cdd13ea0c1?w=700&h=550&fit=crop&auto=format",
  g5: "https://images.unsplash.com/photo-1743793055911-52e19beba5d8?w=600&h=750&fit=crop&auto=format",
  g6: "https://images.unsplash.com/photo-1776993298546-d4d712d25824?w=700&h=500&fit=crop&auto=format",
  chef: "https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?w=900&h=700&fit=crop&auto=format",
};

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Menu", "Experience", "Gallery", "Chef"];

  return (
    <nav
      style={{ fontFamily: B }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0A1931] shadow-2xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        <a href="#" style={{ fontFamily: D }} className="text-white text-2xl tracking-[0.35em] font-normal select-none">
          LUMIÈRE
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/70 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#reserve"
          className="hidden lg:block border border-white/40 text-white text-xs tracking-[0.2em] uppercase px-7 py-3 hover:bg-white hover:text-[#0A1931] transition-all duration-300"
        >
          Reserve
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white p-2 -mr-2"
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0A1931] border-t border-white/10 px-6 py-10 flex flex-col gap-7">
          {[...links, "Reserve"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden bg-[#0A1931]">
      <img
        src={IMG.hero}
        alt="Elegant candlelit restaurant dining room"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[#0A1931]/55" />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <p
          style={{ fontFamily: B }}
          className="text-[#B3CFE5] text-[10px] tracking-[0.5em] uppercase mb-10"
        >
          Michelin Starred &nbsp;·&nbsp; Est. 2009 &nbsp;·&nbsp; London
        </p>
        <h1
          style={{ fontFamily: D }}
          className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.08] mb-8 tracking-tight"
        >
          Where Culinary Art
          <br />
          Meets Elegance
        </h1>
        <p
          style={{ fontFamily: B }}
          className="text-white/55 text-base md:text-lg max-w-xl mx-auto mb-14 leading-relaxed"
        >
          Experience exceptional dining crafted with passion, creativity, and
          premium ingredients.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#reserve"
            style={{ fontFamily: B }}
            className="bg-white text-[#0A1931] px-10 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[#B3CFE5] transition-colors duration-300 w-full sm:w-auto text-center"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            style={{ fontFamily: B }}
            className="border border-white/40 text-white px-10 py-4 text-xs tracking-[0.25em] uppercase hover:bg-white/10 transition-colors duration-300 w-full sm:w-auto text-center"
          >
            Explore Menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="w-px h-14 bg-white/25 animate-pulse" />
        <p
          style={{ fontFamily: B }}
          className="text-white/30 text-[9px] tracking-[0.4em] uppercase"
        >
          Scroll
        </p>
      </div>
    </section>
  );
}

// ─── SIGNATURE DISHES ────────────────────────────────────────────────────────

const dishes = [
  {
    img: IMG.dish1,
    alt: "Artfully plated langoustine on ceramic",
    name: "Pan-Seared Langoustine",
    desc: "Norwegian langoustine with saffron beurre blanc, sea fennel, and Oscietra caviar.",
    tag: "Chef's Recommendation",
    price: "$68",
  },
  {
    img: IMG.dish2,
    alt: "Slow-cooked duck confit with reduction",
    name: "Aged Duck Confit",
    desc: "48-hour confit with black truffle jus, roasted beetroot, and micro herbs from our kitchen garden.",
    tag: "Signature Dish",
    price: "$72",
  },
  {
    img: IMG.dish3,
    alt: "Kumamoto oysters on ice with garnish",
    name: "Kumamoto Oysters",
    desc: "Pacific Rim oysters with champagne granita, shiso oil, and house-pickled cucumber.",
    tag: "Seasonal Special",
    price: "$54",
  },
];

function SignatureDishes() {
  return (
    <section id="menu" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20">
          <div>
            <p
              style={{ fontFamily: B }}
              className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-5"
            >
              Our Creations
            </p>
            <h2
              style={{ fontFamily: D }}
              className="text-foreground text-4xl md:text-5xl font-normal"
            >
              Signature Dishes
            </h2>
          </div>
          <a
            href="#menu"
            style={{ fontFamily: B }}
            className="mt-8 lg:mt-0 inline-flex items-center gap-2 text-[#4A7FA7] text-[10px] tracking-[0.25em] uppercase group"
          >
            View Full Menu{" "}
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <article key={dish.name} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-[#1A3D63] aspect-[4/3] mb-6">
                <img
                  src={dish.img}
                  alt={dish.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span
                    style={{ fontFamily: B }}
                    className="bg-[#0A1931]/75 text-[#B3CFE5] text-[9px] tracking-[0.3em] uppercase px-3 py-1.5"
                  >
                    {dish.tag}
                  </span>
                </div>
              </div>
              <div className="flex items-start justify-between mb-3">
                <h3
                  style={{ fontFamily: D }}
                  className="text-foreground text-xl font-normal leading-snug"
                >
                  {dish.name}
                </h3>
                <span
                  style={{ fontFamily: D }}
                  className="text-[#4A7FA7] text-lg font-normal ml-4 shrink-0"
                >
                  {dish.price}
                </span>
              </div>
              <p
                style={{ fontFamily: B }}
                className="text-foreground/45 text-sm leading-relaxed"
              >
                {dish.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────

function About() {
  return (
    <section className="py-32 bg-[#0A1931] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <img
              src={IMG.about}
              alt="Lumière restaurant interior with plush seating"
              className="w-full h-[580px] object-cover"
            />
            <div className="absolute -bottom-8 -right-8 hidden lg:flex flex-col justify-center bg-[#1A3D63] w-48 h-48 p-8">
              <p
                style={{ fontFamily: D }}
                className="text-white text-5xl font-normal leading-none"
              >
                15
              </p>
              <p
                style={{ fontFamily: B }}
                className="text-[#B3CFE5] text-[9px] tracking-[0.3em] uppercase mt-2 leading-relaxed"
              >
                Years of
                <br />
                Excellence
              </p>
            </div>
          </div>

          <div>
            <p
              style={{ fontFamily: B }}
              className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-6"
            >
              Our Story
            </p>
            <h2
              style={{ fontFamily: D }}
              className="text-white text-4xl md:text-5xl font-normal leading-tight mb-8"
            >
              A Legacy of
              <br />
              Exceptional Dining
            </h2>
            <p
              style={{ fontFamily: B }}
              className="text-white/45 text-base leading-relaxed mb-5"
            >
              Founded in 2009 in the heart of London, Lumière was born from a
              singular conviction — that great food is an art form deserving the
              same reverence as any other creative pursuit. Our kitchen is a
              laboratory of precision and imagination.
            </p>
            <p
              style={{ fontFamily: B }}
              className="text-white/45 text-base leading-relaxed mb-12"
            >
              Every plate that leaves our kitchen is the result of years of
              refinement, sourced from the world's finest producers and shaped
              by a team that lives and breathes culinary excellence. We hold two
              Michelin stars and a devotion to hospitality that has never
              wavered.
            </p>

            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-10 mb-12">
              {[
                ["2 ★", "Michelin Stars"],
                ["300+", "Wine Labels"],
                ["42×", "Menu Changes / Year"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p
                    style={{ fontFamily: D }}
                    className="text-white text-2xl font-normal mb-1"
                  >
                    {n}
                  </p>
                  <p
                    style={{ fontFamily: B }}
                    className="text-white/35 text-[9px] tracking-[0.25em] uppercase leading-relaxed"
                  >
                    {l}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#reserve"
              style={{ fontFamily: B }}
              className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-white hover:text-[#0A1931] transition-all duration-300 group"
            >
              Book a Table{" "}
              <ArrowRight
                size={13}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── DINING EXPERIENCE ───────────────────────────────────────────────────────

const experiences = [
  {
    num: "01",
    title: "Fine Dining",
    desc: "An intimate tasting menu experience — seven courses crafted around the season's finest produce, served at a pace that lets the evening breathe.",
  },
  {
    num: "02",
    title: "Private Events",
    desc: "Our private dining room accommodates up to 22 guests with bespoke menus, curated wine pairings, and a dedicated service team.",
  },
  {
    num: "03",
    title: "Chef's Specials",
    desc: "A rotating selection of experimental dishes developed in our test kitchen — available exclusively to returning guests on request.",
  },
  {
    num: "04",
    title: "Seasonal Menu",
    desc: "Our menu evolves weekly to reflect the finest ingredients of each season, harvested at peak flavour from trusted producers.",
  },
];

function DiningExperience() {
  return (
    <section id="experience" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-20">
          <p
            style={{ fontFamily: B }}
            className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-5"
          >
            What We Offer
          </p>
          <h2
            style={{ fontFamily: D }}
            className="text-foreground text-4xl md:text-5xl font-normal max-w-md"
          >
            The Dining Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10">
          {experiences.map((exp) => (
            <div
              key={exp.num}
              className="bg-background p-10 group hover:bg-[#0A1931] transition-all duration-500 cursor-pointer"
            >
              <span
                style={{ fontFamily: D }}
                className="text-foreground/15 group-hover:text-white/15 text-7xl font-normal block mb-8 leading-none transition-colors duration-500"
              >
                {exp.num}
              </span>
              <h3
                style={{ fontFamily: D }}
                className="text-foreground group-hover:text-white text-2xl font-normal mb-4 transition-colors duration-500"
              >
                {exp.title}
              </h3>
              <p
                style={{ fontFamily: B }}
                className="text-foreground/45 group-hover:text-white/45 text-sm leading-relaxed transition-colors duration-500"
              >
                {exp.desc}
              </p>
              <div className="mt-8 inline-flex items-center gap-2 text-[#4A7FA7] group-hover:text-[#B3CFE5] transition-colors duration-500">
                <span
                  style={{ fontFamily: B }}
                  className="text-[9px] tracking-[0.25em] uppercase"
                >
                  Learn More
                </span>
                <ArrowRight size={11} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FEATURED MENU ───────────────────────────────────────────────────────────

const TABS = ["Starters", "Main Course", "Desserts", "Beverages"] as const;
type Tab = (typeof TABS)[number];

const menuItems: Record<Tab, { name: string; desc: string; price: string; tags: string[] }[]> = {
  Starters: [
    { name: "Kumamoto Oysters", desc: "Champagne granita, shiso oil, pickled cucumber", price: "$54", tags: ["Raw", "GF"] },
    { name: "Foie Gras Torchon", desc: "Brioche toast, Sauternes jelly, compressed pear", price: "$48", tags: ["Seasonal"] },
    { name: "Ceviche of Halibut", desc: "Tiger's milk, aji amarillo, crispy quinoa", price: "$42", tags: ["GF"] },
    { name: "Truffle Arancini", desc: "Parmigiano Reggiano, black truffle, saffron aioli", price: "$36", tags: ["V"] },
  ],
  "Main Course": [
    { name: "Wagyu Beef Tenderloin", desc: "A5 Japanese wagyu, bone marrow, pommes soufflé", price: "$145", tags: ["Signature"] },
    { name: "Pan-Seared Langoustine", desc: "Saffron beurre blanc, sea fennel, Oscietra caviar", price: "$95", tags: ["GF"] },
    { name: "Aged Duck Confit", desc: "48-hour confit, black truffle jus, roasted beetroot", price: "$88", tags: ["GF"] },
    { name: "Wild Sea Bass", desc: "Bouillabaisse reduction, saffron rouille, gruyère", price: "$82", tags: ["Seasonal"] },
  ],
  Desserts: [
    { name: "Chocolate Sphere", desc: "Valrhona Caraïbe 66%, caramel, hazelnut praline", price: "$28", tags: ["V"] },
    { name: "Tarte Tatin", desc: "Pink lady apple, calvados crème fraîche, vanilla", price: "$24", tags: ["V"] },
    { name: "Artisan Cheese Board", desc: "Seasonal farmhouse cheeses, honeycomb, walnuts", price: "$32", tags: ["V"] },
  ],
  Beverages: [
    { name: "Sommelier's Pairing", desc: "Five wines curated to complement your tasting menu", price: "$120", tags: ["Seasonal"] },
    { name: "Botanical Pairing", desc: "House-crafted non-alcoholic infusions and pressings", price: "$65", tags: ["NA"] },
    { name: "Champagne Selection", desc: "Grower champagnes and prestige cuvées by the glass", price: "$28+", tags: [] },
  ],
};

function FeaturedMenu() {
  const [active, setActive] = useState<Tab>("Starters");

  return (
    <section className="py-32 bg-[#0A1931]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <p
            style={{ fontFamily: B }}
            className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-5"
          >
            Taste Our Menu
          </p>
          <h2
            style={{ fontFamily: D }}
            className="text-white text-4xl md:text-5xl font-normal"
          >
            Featured Menu
          </h2>
        </div>

        <div className="flex overflow-x-auto overflow-y-hidden no-scrollbar gap-0 mb-0 border-b border-white/10 -mx-6 px-6 lg:mx-0 lg:px-0">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              style={{ fontFamily: B }}
              className={`shrink-0 px-6 py-4 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 border-b-2 -mb-px ${
                active === tab
                  ? "border-white text-white"
                  : "border-transparent text-white/35 hover:text-white/65"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y divide-white/8 md:divide-y-0">
          {menuItems[active].map((item, i) => (
            <div
              key={item.name}
              className={`flex items-start justify-between gap-6 py-9 px-0 hover:bg-white/[0.02] transition-colors duration-300 ${
                i % 2 === 0 ? "md:border-r border-white/8" : ""
              } md:px-8 border-b border-white/8`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3
                    style={{ fontFamily: D }}
                    className="text-white text-lg font-normal"
                  >
                    {item.name}
                  </h3>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{ fontFamily: B }}
                      className="text-[#4A7FA7] text-[8px] tracking-[0.2em] uppercase border border-[#4A7FA7]/30 px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p
                  style={{ fontFamily: B }}
                  className="text-white/35 text-sm leading-relaxed"
                >
                  {item.desc}
                </p>
              </div>
              <span
                style={{ fontFamily: D }}
                className="text-[#B3CFE5] text-lg font-normal shrink-0"
              >
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ─────────────────────────────────────────────────────────────────

const galleryItems = [
  { src: IMG.g1, alt: "Elegant restaurant dining room with warm lighting" },
  { src: IMG.g2, alt: "Exquisitely plated dish in a ceramic bowl" },
  { src: IMG.g3, alt: "Artfully arranged vegetable and flower plate" },
  { src: IMG.g4, alt: "Gourmet meals served at a sea-view table" },
  { src: IMG.g5, alt: "Private table set for dinner by the window" },
  { src: IMG.g6, alt: "Dessert and cocktail presentation" },
];

function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <p
              style={{ fontFamily: B }}
              className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-5"
            >
              Atmosphere
            </p>
            <h2
              style={{ fontFamily: D }}
              className="text-foreground text-4xl md:text-5xl font-normal"
            >
              The Gallery
            </h2>
          </div>
          <p
            style={{ fontFamily: B }}
            className="mt-4 lg:mt-0 text-foreground/40 text-sm max-w-xs leading-relaxed"
          >
            Every corner of Lumière is designed to be experienced with all five senses.
          </p>
        </div>

        <div
          style={{ columns: "3 260px", gap: "10px" }}
          className="[&>div]:mb-[10px]"
        >
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="overflow-hidden group bg-[#1A3D63] break-inside-avoid"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    quote:
      "An extraordinary evening from aperitif to petits fours. The langoustine alone justifies the pilgrimage across the city. Lumière operates on a different plane entirely.",
    name: "Sophie Beaumont",
    role: "Food Writer, The Herald",
  },
  {
    quote:
      "I have dined in more than forty Michelin-starred restaurants across Europe. Lumière belongs in the very top tier — not just for the food, but for the way it makes you feel.",
    name: "James Rothwell",
    role: "Private Guest, London",
  },
  {
    quote:
      "The private dining experience for our anniversary was flawlessly executed. Chef Moreau's personal touch is unmatched. We will return every year without question.",
    name: "Claire & Marc Dupont",
    role: "Anniversary Dinner",
  },
];

function Testimonials() {
  return (
    <section className="py-32 bg-[#F6FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <p
            style={{ fontFamily: B }}
            className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-5"
          >
            Voices
          </p>
          <h2
            style={{ fontFamily: D }}
            className="text-foreground text-4xl md:text-5xl font-normal"
          >
            What Guests Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="border border-foreground/10 p-10 flex flex-col gap-8 hover:border-[#4A7FA7]/30 transition-colors duration-500"
            >
              <div className="flex gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className="fill-[#4A7FA7] text-[#4A7FA7]"
                  />
                ))}
              </div>
              <p
                style={{ fontFamily: D }}
                className="text-foreground text-lg font-normal leading-relaxed italic flex-1"
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="border-t border-foreground/10 pt-6">
                <p
                  style={{ fontFamily: B }}
                  className="text-foreground text-sm font-semibold"
                >
                  {t.name}
                </p>
                <p
                  style={{ fontFamily: B }}
                  className="text-foreground/40 text-[9px] tracking-[0.25em] uppercase mt-1"
                >
                  {t.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CHEF SECTION ─────────────────────────────────────────────────────────────

function ChefSection() {
  return (
    <section id="chef" className="py-32 bg-[#0A1931] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <p
              style={{ fontFamily: B }}
              className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-6"
            >
              Meet the Artist
            </p>
            <h2
              style={{ fontFamily: D }}
              className="text-white text-4xl md:text-5xl font-normal mb-3"
            >
              Chef Antoine Moreau
            </h2>
            <p
              style={{ fontFamily: B }}
              className="text-[#B3CFE5] text-[10px] tracking-[0.3em] uppercase mb-10"
            >
              Executive Chef &amp; Culinary Director
            </p>

            <p
              style={{ fontFamily: B }}
              className="text-white/45 text-base leading-relaxed mb-5"
            >
              Born in Lyon, Antoine Moreau trained under Alain Ducasse at Louis
              XV and spent three formative years in Tokyo studying kaiseki before
              returning to Europe with a singular vision: cuisine that speaks the
              language of both tradition and the future.
            </p>
            <p
              style={{ fontFamily: B }}
              className="text-white/45 text-base leading-relaxed mb-14"
            >
              He earned his first Michelin star within eighteen months of opening
              Lumière, and his second four years later. Antoine is equally known
              for his advocacy of sustainable sourcing — every supplier is
              visited personally and held to an exacting standard.
            </p>

            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
              {[
                ["2 ★", "Michelin Stars"],
                ["Ducasse", "Trained Under"],
                ["Every Season", "Sourcing Trips"],
                ["World's 50 Best", "Featured In"],
              ].map(([a, b]) => (
                <div key={b}>
                  <p
                    style={{ fontFamily: D }}
                    className="text-white text-2xl font-normal mb-1"
                  >
                    {a}
                  </p>
                  <p
                    style={{ fontFamily: B }}
                    className="text-white/35 text-[9px] tracking-[0.25em] uppercase"
                  >
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <img
              src={IMG.chef}
              alt="Executive Chef Antoine Moreau holding a beautifully plated dish"
              className="w-full h-[580px] object-cover object-top"
            />
            <div className="absolute -bottom-6 -left-6 hidden lg:block bg-[#1A3D63] px-8 py-7 max-w-xs">
              <p
                style={{ fontFamily: D }}
                className="text-white text-base font-normal italic leading-relaxed"
              >
                &ldquo;Food is memory, emotion, and the present moment — all at
                once.&rdquo;
              </p>
              <p
                style={{ fontFamily: B }}
                className="text-[#B3CFE5] text-[9px] tracking-[0.25em] uppercase mt-4"
              >
                — Antoine Moreau
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── RESERVATION ──────────────────────────────────────────────────────────────

function Reservation() {
  const infoCards = [
    {
      icon: <Clock size={18} />,
      title: "Reserve Online",
      body: "Reservations recommended\ntwo weeks in advance.",
      cta: "Reserve Now",
    },
    {
      icon: <Phone size={18} />,
      title: "Call Us",
      body: "+44 20 7946 0321",
      cta: "Call Restaurant",
    },
    {
      icon: <MapPin size={18} />,
      title: "Location",
      body: "12 St. James's Square\nLondon, SW1Y 4JH",
      cta: "View on Map",
    },
    {
      icon: <Clock size={18} />,
      title: "Opening Hours",
      body: "Tue – Sat: 6 pm – 11 pm\nSunday Lunch: 12 pm – 4 pm",
      cta: null,
    },
  ];

  return (
    <section id="reserve" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <p
            style={{ fontFamily: B }}
            className="text-[#4A7FA7] text-[10px] tracking-[0.45em] uppercase mb-5"
          >
            Join Us
          </p>
          <h2
            style={{ fontFamily: D }}
            className="text-foreground text-4xl md:text-5xl font-normal mb-6"
          >
            Make a Reservation
          </h2>
          <p
            style={{ fontFamily: B }}
            className="text-foreground/45 max-w-md mx-auto text-base leading-relaxed"
          >
            We look forward to welcoming you. Reservations are strongly
            recommended for weekend service.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10 mb-14">
          {infoCards.map((card, i) => (
            <div key={i} className="bg-background p-10 text-center flex flex-col items-center">
              <div className="text-[#4A7FA7] mb-5">{card.icon}</div>
              <h3
                style={{ fontFamily: D }}
                className="text-foreground text-xl font-normal mb-3"
              >
                {card.title}
              </h3>
              <p
                style={{ fontFamily: B }}
                className="text-foreground/45 text-sm leading-relaxed mb-5 whitespace-pre-line"
              >
                {card.body}
              </p>
              {card.cta && (
                <button
                  style={{ fontFamily: B }}
                  className="text-[#4A7FA7] text-[9px] tracking-[0.25em] uppercase hover:text-foreground transition-colors mt-auto"
                >
                  {card.cta} →
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="bg-[#0A1931] p-12 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3
              style={{ fontFamily: D }}
              className="text-white text-3xl md:text-4xl font-normal mb-3 leading-tight"
            >
              Ready for an Extraordinary Evening?
            </h3>
            <p style={{ fontFamily: B }} className="text-white/45 text-sm">
              Private dining and bespoke events available upon request.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <button
              style={{ fontFamily: B }}
              className="bg-white text-[#0A1931] px-9 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[#B3CFE5] transition-colors duration-300"
            >
              Reserve a Table
            </button>
            <button
              style={{ fontFamily: B }}
              className="border border-white/30 text-white px-9 py-4 text-xs tracking-[0.25em] uppercase hover:bg-white/10 transition-colors duration-300"
            >
              Private Events
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  const navLinks = [
    "Our Story",
    "Menu",
    "Experience",
    "Gallery",
    "Chef",
    "Reservations",
    "Private Events",
  ];

  return (
    <footer className="bg-[#0A1931] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5">
            <span
              style={{ fontFamily: D }}
              className="text-white text-3xl tracking-[0.35em] font-normal block mb-6"
            >
              LUMIÈRE
            </span>
            <p
              style={{ fontFamily: B }}
              className="text-white/35 text-sm leading-relaxed max-w-xs mb-8"
            >
              Two Michelin stars. A decade of exceptional dining in the heart of
              London. Where every evening is singular.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  aria-label="Social media"
                  className="text-white/35 hover:text-white transition-colors w-9 h-9 flex items-center justify-center border border-white/10 hover:border-white/30"
                >
                  <Icon size={13} />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p
              style={{ fontFamily: B }}
              className="text-white text-[9px] tracking-[0.35em] uppercase mb-7"
            >
              Navigate
            </p>
            <div className="flex flex-col gap-3.5">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{ fontFamily: B }}
                  className="text-white/35 hover:text-white text-sm transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <p
              style={{ fontFamily: B }}
              className="text-[#B3CFE5] text-[9px] tracking-[0.35em] uppercase mb-7"
            >
              Visit Us
            </p>
            <div
              style={{ fontFamily: B }}
              className="text-white/35 text-sm leading-relaxed mb-8 space-y-1"
            >
              <p>12 St. James&apos;s Square</p>
              <p>London, SW1Y 4JH</p>
              <p className="pt-3">+44 20 7946 0321</p>
              <p>hello@lumiere.co.uk</p>
            </div>
            <p
              style={{ fontFamily: B }}
              className="text-[#B3CFE5] text-[9px] tracking-[0.35em] uppercase mb-4"
            >
              Hours
            </p>
            <div
              style={{ fontFamily: B }}
              className="text-white/35 text-sm space-y-1"
            >
              <p>Tue – Sat: 6 pm – 11 pm</p>
              <p>Sunday Lunch: 12 pm – 4 pm</p>
              <p className="text-white/20">Monday: Closed</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: B }} className="text-white/20 text-xs">
            © 2026 Lumière. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  style={{ fontFamily: B }}
                  className="text-white/20 hover:text-white/50 text-xs transition-colors"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div style={{ fontFamily: B }} className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <SignatureDishes />
      <About />
      <DiningExperience />
      <FeaturedMenu />
      <Gallery />
      <Testimonials />
      <ChefSection />
      <Reservation />
      <Footer />
    </div>
  );
}
