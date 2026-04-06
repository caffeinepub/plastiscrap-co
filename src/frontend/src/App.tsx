import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Facebook,
  FileText,
  Filter,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Recycle,
  Scissors,
  Shield,
  ShoppingCart,
  Star,
  Twitter,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useGetStats, useSubmitContactForm } from "./hooks/useQueries";

// ─── Animated counter hook ────────────────────────────────────────────────────
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start || target === 0) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  value,
  suffix,
  label,
  color,
  started,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  started: boolean;
}) {
  const count = useCountUp(value, 2200, started);
  return (
    <div className="text-center px-4">
      <div className={`text-5xl md:text-6xl font-extrabold mb-2 ${color}`}>
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-blue-100 text-sm font-medium uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

// ─── Service card ─────────────────────────────────────────────────────────────
function ServiceCard({
  gradient,
  icon: Icon,
  number,
  title,
  description,
}: {
  gradient: string;
  icon: React.ElementType;
  number: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.18)" }}
      className={`${gradient} rounded-2xl p-6 text-white flex flex-col gap-4 cursor-default shadow-card h-full`}
    >
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-white/40 text-4xl font-extrabold leading-none">
          {number}
        </span>
      </div>
      <div>
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-white/80 text-sm leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        className="flex items-center gap-1 text-white/90 text-sm font-semibold hover:text-white hover:gap-2 transition-all mt-auto"
      >
        Learn More <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const statsRef = useRef<HTMLDivElement>(null);
  const [statsStarted, setStatsStarted] = useState(false);

  const { data: stats } = useGetStats();
  const submitForm = useSubmitContactForm();

  // Header scroll shadow
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Stats counter trigger
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsStarted(true);
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submitForm.mutateAsync(formData);
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Solutions", id: "stats" },
    { label: "Contact", id: "contact" },
  ];

  const socialLinks = [
    { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  ];

  const quickLinks = [
    "Home",
    "About Us",
    "Services",
    "Solutions",
    "Contact Us",
  ];
  const serviceLinks = [
    "Plastic Scrap Buying",
    "Sorting & Segregation",
    "Shredding & Granulation",
    "Recycling Solutions",
    "Bulk Packaging",
    "Export Services",
  ];

  const yearsVal = stats ? Number(stats.yearsInBusiness) : 15;
  const warehousesVal = stats ? Number(stats.warehouses) : 50;
  const clientsVal = stats ? Number(stats.clients) : 2000;
  const cargoVal = stats ? Number(stats.cargoHandled) / 1_000_000 : 10;

  return (
    <div className="min-h-screen font-poppins bg-white" data-ocid="app.page">
      <Toaster richColors position="top-right" />

      {/* ─── HEADER ──────────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-card" : ""
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              className="flex items-center gap-2.5 shrink-0"
              data-ocid="nav.link"
            >
              <div className="w-9 h-9 gradient-brand rounded-xl flex items-center justify-center shadow-sm">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-[#111827]">
                Tarun<span className="text-gradient-brand">Plastic</span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav
              className="hidden lg:flex items-center gap-8"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:block">
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="px-6 py-2.5 text-sm font-semibold text-white rounded-full gradient-brand hover:opacity-90 active:scale-95 transition-all shadow-sm"
                data-ocid="nav.primary_button"
              >
                Get A Quote
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2 shadow-card"
              data-ocid="nav.dropdown_menu"
            >
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="block w-full text-left px-3 py-3 text-sm font-medium text-gray-700 hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="mt-2 w-full px-6 py-3 text-sm font-semibold text-white rounded-full gradient-brand hover:opacity-90 transition-opacity"
                data-ocid="nav.primary_button"
              >
                Get A Quote
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ─── HERO ──────────────────────────────────────────────────────── */}
        <section
          id="hero"
          className="relative min-h-[70vh] flex items-center pt-16 lg:pt-20 overflow-hidden"
          style={{
            backgroundImage:
              "url('/assets/generated/plastic-scrap-hero.dim_1600x900.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 gradient-hero-overlay" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  Trusted Plastic Scrap Dealers
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5"
              >
                Your Trusted Plastic Scrap &amp;{" "}
                <span className="relative">
                  Recycling
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full" />
                </span>{" "}
                Partner
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/90 text-base lg:text-lg leading-relaxed mb-8"
              >
                Tarun Plastic provides end-to-end plastic scrap buying, sorting,
                processing, and recycling solutions across India. Reliable,
                scalable, and built for a greener tomorrow.
              </motion.p>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
              >
                {[
                  { val: "15+", label: "Years Experience" },
                  { val: "50+", label: "Collection Points" },
                  { val: "2000+", label: "Clients" },
                  { val: "10M+", label: "KG Recycled" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-xl px-4 py-3 text-center"
                  >
                    <div className="text-2xl font-extrabold text-white">
                      {s.val}
                    </div>
                    <div className="text-white/75 text-xs mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap gap-4"
              >
                <button
                  type="button"
                  onClick={() => scrollTo("services")}
                  className="px-8 py-3.5 text-sm font-semibold text-white border-2 border-white rounded-full hover:bg-white hover:text-[#1D4ED8] transition-all active:scale-95"
                  data-ocid="hero.primary_button"
                >
                  Explore Services
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="px-8 py-3.5 text-sm font-semibold bg-white text-[#1D4ED8] rounded-full hover:bg-blue-50 transition-all active:scale-95 shadow-lg"
                  data-ocid="hero.secondary_button"
                >
                  Contact Us
                </button>
              </motion.div>
            </div>
          </div>

          {/* Decorative wave */}
          <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
            <svg
              viewBox="0 0 1440 60"
              fill="white"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              role="presentation"
              style={{ display: "block", height: 60 }}
            >
              <title>Decorative wave</title>
              <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
            </svg>
          </div>
        </section>

        {/* ─── SERVICES ──────────────────────────────────────────────────── */}
        <section
          id="services"
          className="py-20 lg:py-28"
          style={{ backgroundColor: "#F3F6FB" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <span className="text-[#2563EB] text-sm font-semibold uppercase tracking-widest">
                What We Offer
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#111827] mt-2 mb-4">
                Our Core Services
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto text-sm lg:text-base leading-relaxed">
                From scrap procurement to recycled pellet production, we cover
                every stage of the plastic recycling value chain.
              </p>
            </motion.div>

            {/* Cards grid */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-ocid="services.list"
            >
              <div data-ocid="services.item.1">
                <ServiceCard
                  gradient="gradient-card-1"
                  icon={ShoppingCart}
                  number="01"
                  title="Plastic Scrap Buying"
                  description="We buy all grades of plastic scrap at competitive market rates — HDPE, LDPE, PET, PVC, PP, and more."
                />
              </div>
              <div data-ocid="services.item.2">
                <ServiceCard
                  gradient="gradient-card-2"
                  icon={Filter}
                  number="02"
                  title="Sorting & Segregation"
                  description="Advanced mechanical sorting and manual segregation of mixed plastic waste by type, color, and grade."
                />
              </div>
              <div data-ocid="services.item.3">
                <ServiceCard
                  gradient="gradient-card-3"
                  icon={Scissors}
                  number="03"
                  title="Shredding & Granulation"
                  description="State-of-the-art shredders and granulators convert bulky plastic scrap into uniform pellets for reuse."
                />
              </div>
              <div data-ocid="services.item.4">
                <ServiceCard
                  gradient="gradient-card-4"
                  icon={Recycle}
                  number="04"
                  title="Recycling Solutions"
                  description="Full-cycle recycling service turning post-consumer and industrial plastic waste into quality raw material."
                />
              </div>
            </div>

            {/* More services row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { icon: Package, label: "Bulk Packaging" },
                { icon: Shield, label: "Quality Certification" },
                { icon: BarChart3, label: "Market Rate Reports" },
                { icon: Globe, label: "Export Services" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 bg-white rounded-xl px-4 py-4 shadow-xs border border-gray-100 hover:shadow-card transition-shadow"
                >
                  <div className="w-9 h-9 gradient-brand rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─── STATS ─────────────────────────────────────────────────────── */}
        <section id="stats" className="py-20 gradient-stats" ref={statsRef}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest">
                Our Numbers
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mt-2">
                Proven Track Record
              </h2>
            </motion.div>

            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
              data-ocid="stats.list"
            >
              <div data-ocid="stats.item.1">
                <StatCard
                  value={yearsVal}
                  suffix="+"
                  label="Years in Business"
                  color="text-[#06B6D4]"
                  started={statsStarted}
                />
              </div>
              <div data-ocid="stats.item.2">
                <StatCard
                  value={warehousesVal}
                  suffix="+"
                  label="Collection Points"
                  color="text-[#3B82F6]"
                  started={statsStarted}
                />
              </div>
              <div data-ocid="stats.item.3">
                <StatCard
                  value={clientsVal}
                  suffix="+"
                  label="Happy Clients"
                  color="text-[#A78BFA]"
                  started={statsStarted}
                />
              </div>
              <div data-ocid="stats.item.4">
                <StatCard
                  value={cargoVal}
                  suffix="M+"
                  label="KG Recycled (Millions)"
                  color="text-[#FB923C]"
                  started={statsStarted}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── ABOUT + CONTACT ───────────────────────────────────────────── */}
        <section id="about" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-start">
              {/* ── About card ── */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-[#2563EB] text-sm font-semibold uppercase tracking-widest">
                  Who We Are
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-[#111827] mt-2 mb-5">
                  About Tarun Plastic
                </h2>

                {/* Gradient placeholder with Recycle icon instead of image */}
                <div className="rounded-2xl overflow-hidden mb-6 shadow-card">
                  <div className="w-full h-56 lg:h-72 gradient-card-3 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4 text-white/90">
                      <Recycle className="w-20 h-20 text-white/80" />
                      <span className="text-lg font-bold tracking-wide uppercase">
                        Recycle. Renew. Restore.
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Established in 2008, Tarun Plastic has grown from a single
                  collection center in Mumbai to a pan-India network serving
                  over 2,000 businesses and municipalities. We specialize in
                  comprehensive plastic waste management — from scrap
                  procurement to recycled pellet production — with a focus on
                  sustainability, quality, and circular economy principles.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      icon: Zap,
                      color: "text-[#F59E0B]",
                      bg: "bg-amber-50",
                      label: "Processing Efficiency",
                      desc: "99.5% material recovery rate",
                    },
                    {
                      icon: Shield,
                      color: "text-[#14B8A6]",
                      bg: "bg-teal-50",
                      label: "Quality Assured",
                      desc: "ISO 9001:2015 certified",
                    },
                    {
                      icon: CheckCircle2,
                      color: "text-[#2563EB]",
                      bg: "bg-blue-50",
                      label: "Reliability",
                      desc: "On-time pickups, 365 days",
                    },
                    {
                      icon: Globe,
                      color: "text-[#7C3AED]",
                      bg: "bg-purple-50",
                      label: "Pan-India Network",
                      desc: "50+ cities, 18 states",
                    },
                  ].map(({ icon: Icon, color, bg, label, desc }) => (
                    <div
                      key={label}
                      className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 hover:shadow-card transition-shadow"
                    >
                      <div
                        className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center shrink-0`}
                      >
                        <Icon className={`w-5 h-5 ${color}`} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#111827]">
                          {label}
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5">
                          {desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* ── Contact form ── */}
              <motion.div
                id="contact"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest">
                  Get In Touch
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-[#111827] mt-2 mb-3">
                  Why Choose Us?
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Ready to turn your plastic waste into value? Our recycling
                  experts are standing by to craft a solution tailored to your
                  business.
                </p>

                {/* Contact details */}
                <div className="space-y-3 mb-8">
                  {[
                    {
                      icon: Phone,
                      color: "text-[#14B8A6]",
                      bg: "bg-teal-50",
                      text: "+91 98182 84403 / +91 81783 22075",
                    },
                    {
                      icon: Mail,
                      color: "text-[#2563EB]",
                      bg: "bg-blue-50",
                      text: "tarachande3456@gmail.com",
                    },
                    {
                      icon: MapPin,
                      color: "text-[#F97316]",
                      bg: "bg-orange-50",
                      text: "Village Bhangrola, Khasra No. 104, Musti No. 61, Bhangrola, Gurugram, Haryana 122505",
                    },
                  ].map(({ icon: Icon, color, bg, text }) => (
                    <div key={text} className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center shrink-0`}
                      >
                        <Icon className={`w-4 h-4 ${color}`} />
                      </div>
                      <span className="text-sm text-gray-600">{text}</span>
                    </div>
                  ))}
                </div>

                {/* Form card */}
                <div
                  className="bg-white rounded-2xl p-6 lg:p-8 shadow-card border border-gray-100"
                  data-ocid="contact.panel"
                >
                  <h3 className="text-lg font-bold text-[#111827] mb-5">
                    Send Us a Message
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5"
                        htmlFor="contact-name"
                      >
                        Full Name
                      </label>
                      <Input
                        id="contact-name"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="rounded-xl border-gray-200 focus-visible:ring-[#2563EB]"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5"
                        htmlFor="contact-email"
                      >
                        Email Address
                      </label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="rounded-xl border-gray-200 focus-visible:ring-[#2563EB]"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5"
                        htmlFor="contact-message"
                      >
                        Message
                      </label>
                      <Textarea
                        id="contact-message"
                        placeholder="Tell us about your plastic scrap needs..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        className="rounded-xl border-gray-200 focus-visible:ring-[#2563EB] resize-none"
                        data-ocid="contact.textarea"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={submitForm.isPending}
                      className="w-full gradient-brand border-0 text-white font-semibold rounded-xl py-3 hover:opacity-90 transition-opacity"
                      data-ocid="contact.submit_button"
                    >
                      {submitForm.isPending ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending…
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Message <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                    {submitForm.isSuccess && (
                      <p
                        className="text-center text-sm text-green-600 font-medium"
                        data-ocid="contact.success_state"
                      >
                        ✓ Message sent successfully!
                      </p>
                    )}
                    {submitForm.isError && (
                      <p
                        className="text-center text-sm text-red-500"
                        data-ocid="contact.error_state"
                      >
                        Something went wrong. Please try again.
                      </p>
                    )}
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS ──────────────────────────────────────────────── */}
        <section className="py-16" style={{ backgroundColor: "#F3F6FB" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="text-[#2563EB] text-sm font-semibold uppercase tracking-widest">
                Testimonials
              </span>
              <h2 className="text-3xl font-bold text-[#111827] mt-2">
                What Our Clients Say
              </h2>
            </motion.div>

            <div
              className="grid md:grid-cols-3 gap-6"
              data-ocid="testimonials.list"
            >
              {[
                {
                  name: "Ramesh Gupta",
                  role: "Procurement Head, GreenPak Industries",
                  text: "Tarun Plastic gives us the best rates for our factory scrap. Pickups are always on time and payment is immediate. Best scrap partner we've had!",
                  rating: 5,
                },
                {
                  name: "Anjali Singh",
                  role: "Sustainability Lead, EcoWrap Pvt Ltd",
                  text: "Their sorting and granulation quality is unmatched. The recycled pellets we get are consistently high quality — zero contamination.",
                  rating: 5,
                },
                {
                  name: "Mohan Das",
                  role: "Director, WasteLess Solutions",
                  text: "We process 5 tonnes of plastic daily with Tarun Plastic. Their tech-enabled tracking and instant invoicing has streamlined our entire operation.",
                  rating: 5,
                },
              ].map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-card border border-gray-100"
                  data-ocid={`testimonials.item.${i + 1}`}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }, (_, j) => (
                      <Star
                        key={`star-${t.name}-${j}`}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-brand rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#111827]">
                        {t.name}
                      </div>
                      <div className="text-xs text-gray-400">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="gradient-footer text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-extrabold">Tarun Plastic</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                India&rsquo;s most trusted plastic scrap dealer and recycling
                partner. Building a greener tomorrow, one kilogram at a time.
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/15 hover:bg-white/25 rounded-lg flex items-center justify-center transition-colors"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() =>
                        scrollTo(
                          link === "Contact Us"
                            ? "contact"
                            : link.toLowerCase().replace(" ", ""),
                        )
                      }
                      className="text-sm text-white/75 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3" />
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">
                Our Services
              </h4>
              <ul className="space-y-3">
                {serviceLinks.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => scrollTo("services")}
                      className="text-sm text-white/75 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3" />
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">
                Contact Info
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#06B6D4] mt-0.5 shrink-0" />
                  <span className="text-sm text-white/75">
                    Village Bhangrola, Khasra No. 104,
                    <br />
                    Musti No. 61, Bhangrola,
                    <br />
                    Gurugram, Haryana 122505
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <div className="flex flex-col gap-1">
                    <a
                      href="tel:+919818284403"
                      className="text-sm text-white/75 hover:text-white"
                    >
                      +91 98182 84403
                    </a>
                    <a
                      href="tel:+918178322075"
                      className="text-sm text-white/75 hover:text-white"
                    >
                      +91 81783 22075
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <a
                    href="mailto:tarachande3456@gmail.com"
                    className="text-sm text-white/75 hover:text-white"
                  >
                    tarachande3456@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <span className="text-sm text-white/75">
                    GSTIN: 06AUEPM5557CIZQ
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/60 text-xs">
              &copy; 2026 Tarun Plastic. All rights reserved. | GSTIN:
              06AUEPM5557CIZQ
            </p>
            <p className="text-white/50 text-xs">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
