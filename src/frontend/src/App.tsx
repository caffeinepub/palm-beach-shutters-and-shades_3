import {
  Briefcase,
  ChevronRight,
  Clock,
  Facebook,
  Home,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  Twitter,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Scroll animation hook ───────────────────────────────────────────────────
function useScrollReveal() {
  const observe = useCallback((node: HTMLElement | null) => {
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
  }, []);
  return observe;
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Product Gallery", href: "#collections" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Locations", href: "#contact" },
  { label: "Sales & Promotions", href: "#collections" },
];

const PRODUCTS = [
  {
    name: "Shutters",
    description:
      "Timeless plantation shutters crafted for Florida's coastal light and privacy needs.",
    image: "/assets/generated/product-shutters.dim_600x450.jpg",
  },
  {
    name: "Shades",
    description:
      "Custom roller, solar, banded, and Roman shades in every style and fabric.",
    image: "/assets/generated/product-shades.dim_600x450.jpg",
  },
  {
    name: "Drapes",
    description:
      "Floor-to-ceiling drapes, sheers, and panels that define any space with elegance.",
    image: "/assets/generated/product-drapes.dim_600x450.jpg",
  },
  {
    name: "Blinds",
    description:
      "Precision-engineered blinds for clean lines and effortless light control.",
    image: "/assets/generated/product-blinds.dim_600x450.jpg",
  },
];

const COMMITMENTS = [
  { icon: Clock, stat: "24–48 HOURS", label: "Service Call Turn Around Time" },
  {
    icon: Briefcase,
    stat: "51 ACTIVE PROJECTS",
    label: "Across South Florida",
  },
  {
    icon: Star,
    stat: "EXPERT CRAFTSMANSHIP",
    label: "Premium Quality Every Time",
  },
  {
    icon: Home,
    stat: "PROFESSIONAL INSTALLATION",
    label: "White-Glove Service",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ─── Section reveal wrapper ───────────────────────────────────────────────────
function RevealWrapper({
  children,
  className = "",
  delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const observe = useScrollReveal();
  useEffect(() => {
    observe(ref.current);
  }, [observe]);
  const delayClass =
    delay === 1
      ? "delay-1"
      : delay === 2
        ? "delay-2"
        : delay === 3
          ? "delay-3"
          : delay === 4
            ? "delay-4"
            : "";
  return (
    <div ref={ref} className={`animate-fade-up ${delayClass} ${className}`}>
      {children}
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-[#F7F5F1] transition-shadow duration-300 ${
        scrolled ? "shadow-nav" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo — real anchor link, CSS handles smooth scroll */}
          <a href="#home" className="flex-shrink-0" data-ocid="nav.link">
            <img
              src="https://palmbeachshuttersandshades.com/wp-content/uploads/2023/03/PWin-main-file-2.png"
              alt="Palm Beach Shutters & Shades"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-widest text-near-black hover:text-navy transition-colors duration-200 relative group"
                data-ocid="nav.link"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-navy transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="hidden md:inline-flex items-center px-4 py-2 bg-navy text-white text-[10px] font-semibold uppercase tracking-widest rounded hover:bg-[#162740] transition-colors duration-200"
              data-ocid="nav.primary_button"
            >
              Request Free Consultation
            </button>
            <button
              type="button"
              className="lg:hidden p-2 text-near-black"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              data-ocid="nav.toggle"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden bg-[#F7F5F1] border-t border-divider"
          data-ocid="nav.panel"
        >
          <nav className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[12px] font-medium uppercase tracking-widest text-near-black border-b border-divider last:border-0 flex items-center justify-between"
                data-ocid="nav.link"
              >
                {link.label}
                <ChevronRight size={14} className="text-gray-muted" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                scrollTo("#contact");
              }}
              className="mt-3 inline-flex justify-center items-center px-4 py-2.5 bg-navy text-white text-[11px] font-semibold uppercase tracking-widest rounded"
              data-ocid="nav.primary_button"
            >
              Request Free Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full"
      style={{ height: "88vh", minHeight: 520 }}
    >
      <img
        src="/assets/generated/hero-living-room.dim_1600x900.jpg"
        alt="Elegant Florida living room with plantation shutters"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/30" />
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div
          className="text-center max-w-2xl px-8 py-10 rounded-sm"
          style={{
            background: "rgba(245,242,236,0.80)",
            backdropFilter: "blur(2px)",
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-navy mb-3">
            Palm Beach Shutters & Shades
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-[52px] font-bold text-near-black leading-tight mb-4">
            Elevating Florida Homes
            <br className="hidden sm:block" /> with Coastal Elegance.
          </h1>
          <p className="text-[15px] text-gray-muted leading-relaxed mb-8">
            We bring the showroom to your home — serving all of South Florida
            and the Treasure Coast
          </p>
          <button
            type="button"
            onClick={() => scrollTo("#collections")}
            className="inline-flex items-center px-7 py-3 bg-navy text-white text-[11px] font-semibold uppercase tracking-widest rounded hover:bg-[#162740] transition-colors duration-200"
            data-ocid="hero.primary_button"
          >
            Explore Our Collections
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Collections ──────────────────────────────────────────────────────────────
function CollectionsSection() {
  return (
    <section id="collections" className="bg-white py-20 px-4">
      <div className="max-w-[1200px] mx-auto">
        <RevealWrapper className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-muted mb-2">
            Window Treatments
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-near-black">
            Our Collections
          </h2>
          <div className="mt-4 mx-auto w-12 h-px bg-divider" />
        </RevealWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product, i) => (
            <RevealWrapper key={product.name} delay={i} className="group">
              <div className="bg-white border border-divider rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[12px] font-semibold uppercase tracking-widest text-near-black mb-2">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-gray-muted leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo("#contact")}
                    className="text-[10px] font-semibold uppercase tracking-widest text-navy border border-navy px-4 py-1.5 rounded-sm hover:bg-navy hover:text-white transition-colors duration-200"
                    data-ocid={`collections.item.${i + 1}`}
                  >
                    View More
                  </button>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Commitment ───────────────────────────────────────────────────────────────
function CommitmentSection() {
  return (
    <section className="bg-[#EFE9DD] py-20 px-4">
      <div className="max-w-[1200px] mx-auto">
        <RevealWrapper className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-muted mb-2">
            Why Choose Us
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-near-black">
            Our Commitment
          </h2>
          <div className="mt-4 mx-auto w-12 h-px bg-divider" />
        </RevealWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMMITMENTS.map((item, i) => {
            const Icon = item.icon;
            return (
              <RevealWrapper key={item.stat} delay={i} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 border border-divider rounded-full bg-white mb-4">
                  <Icon size={22} className="text-navy" strokeWidth={1.5} />
                </div>
                <h3 className="text-[12px] font-semibold uppercase tracking-widest text-near-black mb-1">
                  {item.stat}
                </h3>
                <p className="text-[13px] text-gray-muted">{item.label}</p>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#EFE9DD] py-20 px-4 border-t border-divider"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <RevealWrapper>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-muted mb-3">
              About Us
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-near-black leading-tight mb-6">
              A Legacy of Fine Craftsmanship
            </h2>
            <p className="text-[15px] text-gray-muted leading-[1.75] mb-8">
              The Dicembrino family has a heritage in design and upholstery.
              Originally from Palermo Sicily, our aunt was a clothing designer
              in NY and our uncle specializes in custom furniture and window
              treatments for Palm Beach Island. We are proud to be continuing
              their legacy of fine craftsmanship. We bring the showroom to your
              home offering a wide variety of quality products from local,
              national and worldwide manufacturers with expert installation. We
              provide everything from custom roller, solar, banded, roman
              shades, blinds, Plantation shutters to beautiful drapes, sheers
              and panels. We look forward to working with you to add the
              finishing touches your home or office deserves.
            </p>
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="inline-flex items-center px-7 py-3 bg-navy text-white text-[11px] font-semibold uppercase tracking-widest rounded-sm hover:bg-[#162740] transition-colors duration-200"
              data-ocid="about.primary_button"
            >
              Contact Us
            </button>
          </RevealWrapper>
          <RevealWrapper delay={1}>
            <div className="overflow-hidden rounded-sm shadow-md">
              <img
                src="/assets/generated/about-team.dim_800x600.jpg"
                alt="Palm Beach Shutters and Shades team"
                className="w-full h-72 lg:h-96 object-cover"
                loading="lazy"
              />
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!formData.firstName.trim()) errs.firstName = "First name is required.";
    if (!formData.lastName.trim()) errs.lastName = "Last name is required.";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "A valid email is required.";
    if (!formData.phone.trim()) errs.phone = "Phone number is required.";
    if (!formData.message.trim()) errs.message = "Please enter a message.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const inputClass = (err?: string) =>
    `w-full px-4 py-2.5 bg-white border ${
      err ? "border-red-400" : "border-divider"
    } rounded-sm text-[14px] text-near-black placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition`;

  return (
    <section
      id="contact"
      className="bg-[#EFE9DD] py-20 px-4 border-t border-divider"
    >
      <div className="max-w-[1200px] mx-auto">
        <RevealWrapper className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-muted mb-2">
            Get in Touch
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-near-black">
            Contact Us
          </h2>
          <div className="mt-4 mx-auto w-12 h-px bg-divider" />
        </RevealWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <RevealWrapper>
            {submitted ? (
              <div
                className="bg-white border border-divider rounded-sm p-8 text-center"
                data-ocid="contact.success_state"
              >
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <Star size={22} className="text-green-600" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-near-black mb-2">
                  Thank You!
                </h3>
                <p className="text-[14px] text-gray-muted">
                  We've received your message and will be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
                data-ocid="contact.panel"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-[11px] font-semibold uppercase tracking-widest text-near-black mb-1.5"
                      htmlFor="firstName"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      name="firstName"
                      autoComplete="given-name"
                      placeholder="Jane"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          firstName: e.target.value,
                        }))
                      }
                      className={inputClass(errors.firstName)}
                      data-ocid="contact.input"
                    />
                    {errors.firstName && (
                      <p
                        className="text-[11px] text-red-500 mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      className="block text-[11px] font-semibold uppercase tracking-widest text-near-black mb-1.5"
                      htmlFor="lastName"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      name="lastName"
                      autoComplete="family-name"
                      placeholder="Smith"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, lastName: e.target.value }))
                      }
                      className={inputClass(errors.lastName)}
                      data-ocid="contact.input"
                    />
                    {errors.lastName && (
                      <p
                        className="text-[11px] text-red-500 mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label
                    className="block text-[11px] font-semibold uppercase tracking-widest text-near-black mb-1.5"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    className={inputClass(errors.email)}
                    data-ocid="contact.input"
                  />
                  {errors.email && (
                    <p
                      className="text-[11px] text-red-500 mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="block text-[11px] font-semibold uppercase tracking-widest text-near-black mb-1.5"
                    htmlFor="phone"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="(561) 285-4700"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value }))
                    }
                    className={inputClass(errors.phone)}
                    data-ocid="contact.input"
                  />
                  {errors.phone && (
                    <p
                      className="text-[11px] text-red-500 mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="block text-[11px] font-semibold uppercase tracking-widest text-near-black mb-1.5"
                    htmlFor="message"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    className={inputClass(errors.message)}
                    data-ocid="contact.textarea"
                  />
                  {errors.message && (
                    <p
                      className="text-[11px] text-red-500 mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-navy text-white text-[11px] font-semibold uppercase tracking-widest rounded-sm hover:bg-[#162740] transition-colors duration-200"
                  data-ocid="contact.submit_button"
                >
                  Send Now
                </button>
              </form>
            )}
          </RevealWrapper>

          <RevealWrapper delay={1} className="space-y-8">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-widest text-gray-muted mb-5">
                Our Location & Contact
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-divider flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} className="text-navy" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-widest text-near-black">
                      Address
                    </p>
                    <p className="text-[14px] text-gray-muted mt-0.5">
                      West Palm Beach, FL
                    </p>
                    <p className="text-[13px] text-gray-muted">
                      Serving all of South Florida &amp; the Treasure Coast
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-divider flex items-center justify-center flex-shrink-0">
                    <Phone size={16} className="text-navy" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-widest text-near-black">
                      Phone
                    </p>
                    <a
                      href="tel:5612854700"
                      className="text-[14px] text-navy hover:underline mt-0.5 block"
                    >
                      561.285.4700
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-divider flex items-center justify-center flex-shrink-0">
                    <Mail size={16} className="text-navy" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-widest text-near-black">
                      Email
                    </p>
                    <a
                      href="mailto:info@palmbeachshuttersandshades.com"
                      className="text-[14px] text-navy hover:underline mt-0.5 block break-all"
                    >
                      info@palmbeachshuttersandshades.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-divider pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-muted mb-4">
                Business Hours
              </p>
              <div className="space-y-2 text-[14px] text-gray-muted">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="text-near-black font-medium">
                    8:00 AM – 6:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-near-black font-medium">
                    9:00 AM – 4:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-near-black font-medium">
                    By Appointment
                  </span>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "Product Gallery", href: "#collections" },
    { label: "Design Gallery", href: "#collections" },
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
    { label: "Sales & Promotions", href: "#collections" },
  ];

  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <img
              src="https://palmbeachshuttersandshades.com/wp-content/uploads/2023/03/main-logo-white-1.png"
              alt="Palm Beach Shutters & Shades"
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-[13px] text-white/70 leading-relaxed mb-5">
              Bringing top quality products, service and installation to your
              home.
            </p>
            <div className="flex gap-3">
              {[
                {
                  icon: Facebook,
                  href: "https://www.facebook.com/pbshuttersandshades",
                  label: "Facebook",
                },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors duration-200"
                  data-ocid="nav.link"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-white/50 mb-4">
              Sitemap
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-white/70 hover:text-white transition-colors duration-200"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-white/50 mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-[13px] text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" /> West Palm
                Beach, FL
              </li>
              <li>
                <a
                  href="tel:5612854700"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone size={14} className="flex-shrink-0" /> 561.285.4700
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@palmbeachshuttersandshades.com"
                  className="flex items-center gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail size={14} className="flex-shrink-0 mt-0.5" />{" "}
                  info@palmbeachshuttersandshades.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-white/40">
          <p>
            © {currentYear} Palm Beach Shutters and Shades. All rights Reserved
          </p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F5F1]">
      <Header />
      <main className="pt-16 md:pt-20">
        <HeroSection />
        <CollectionsSection />
        <CommitmentSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
