import React, { useMemo, useState } from "react";
import {
  ChevronRight,
  Flame,
  MapPin,
  Menu,
  ShieldCheck,
  Star,
  Wheat,
  X,
} from "lucide-react";

const menuItems = [
  {
    title: "Cornet Signature",
    subtitle: "Frites fraîches taillées du jour",
    description:
      "Pommes de terre sélectionnées localement, double cuisson minute, croustillant doré et cœur fondant.",
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=1200&q=80",
    tags: ["Fraîcheur quotidienne", "Cuisson artisanale"],
  },
  {
    title: "Boeuf & Tradition",
    subtitle: "Méthode authentique à la graisse de bœuf",
    description:
      "Une cuisson fidèle à la tradition du Nord pour une saveur profonde et une texture incomparable.",
    image:
      "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=1200&q=80",
    tags: ["Recette historique", "Goût généreux"],
  },
  {
    title: "Burger Bistrot",
    subtitle: "Pain brioché, viande française, sauces maison",
    description:
      "Un burger premium équilibré, pensé comme un plat de bistrot : gourmand, précis et élégant.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    tags: ["Artisanal", "Produits premium"],
  },
];

const savoirFaire = [
  {
    icon: Wheat,
    title: "Sélection des produits",
    text: "Nous privilégions des ingrédients simples, tracés et qualitatifs pour une cuisine sincère.",
  },
  {
    icon: Flame,
    title: "Maîtrise des cuissons",
    text: "Chaque bain est contrôlé pour obtenir des frites croustillantes, régulières et parfumées.",
  },
  {
    icon: ShieldCheck,
    title: "Exigence artisanale",
    text: "Hygiène irréprochable, gestes précis et service chaleureux à chaque commande.",
  },
];

const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "Carte", href: "#carte" },
  { label: "Savoir-Faire", href: "#savoir-faire" },
  { label: "Contact", href: "#contact" },
];

export default function LothentiquePremiumV2() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2F2A24] selection:bg-[#8A2E1F] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#D9D2C6] bg-[#F9F7F2]/95 backdrop-blur-md supports-[backdrop-filter]:bg-[#F9F7F2]/85">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#accueil" className="group inline-flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8A2E1F] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Star className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8A2E1F]">Bistro Chic</p>
              <p className="text-lg font-semibold leading-none">L'Authentique Premium</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#4A443D] transition hover:text-[#8A2E1F]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-[#8A2E1F] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#742617]"
            >
              Réserver
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#8A2E1F] md:hidden"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E5DED3] bg-[#F9F7F2] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#4A443D] transition hover:bg-[#EFE8DC] hover:text-[#8A2E1F]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="accueil" className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-16">
          <div>
            <p className="mb-4 inline-flex items-center rounded-full border border-[#D9D2C6] bg-[#F4EFE6] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A2E1F]">
              L'esprit friterie, version haut de gamme
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-[#2B251F] sm:text-5xl lg:text-6xl">
              Une friterie d'exception
              <span className="mt-1 block text-[#8A2E1F]">entre tradition et élégance.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A534B] sm:text-lg">
              Découvrez un univers Bistro Chic : service soigné, produits nobles et recettes inspirées du patrimoine culinaire du Nord.
              Chaque assiette raconte une histoire de terroir, de précision et de passion.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#carte"
                className="inline-flex items-center gap-2 rounded-full bg-[#8A2E1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#742617]"
              >
                Découvrir la carte
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC5B8] bg-white px-6 py-3 text-sm font-semibold text-[#4A443D] transition hover:border-[#8A2E1F] hover:text-[#8A2E1F]"
              >
                Nous trouver
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#D8D0C3] bg-white p-3 shadow-xl shadow-[#5F3A2A]/10">
            <img
              src="https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=1400&q=80"
              alt="Frites artisanales servies dans un esprit bistrot chic"
              className="h-[420px] w-full rounded-[1.5rem] object-cover sm:h-[500px]"
            />
            <div className="absolute inset-x-8 bottom-8 rounded-2xl bg-[#F9F7F2]/95 p-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8A2E1F]">Signature maison</p>
              <p className="mt-1 text-sm text-[#433D36]">
                Frites fraîches, sauces artisanales et cuisson traditionnelle pour une expérience chaleureuse et raffinée.
              </p>
            </div>
          </div>
        </section>

        <section id="carte" className="border-y border-[#E4DCCD] bg-[#F5F1E9] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A2E1F]">La Carte</p>
              <h2 className="mt-3 text-3xl font-semibold text-[#2B251F] sm:text-4xl">Des recettes iconiques, mises en scène avec élégance</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {menuItems.map((item) => (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-3xl border border-[#DDD4C8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#5F3A2A]/10"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#8A2E1F]">{item.subtitle}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#2D2721]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A534B]">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#EFE8DC] px-3 py-1 text-xs font-medium text-[#6A6258]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="savoir-faire" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A2E1F]">Notre Savoir-Faire</p>
              <h2 className="mt-3 text-3xl font-semibold text-[#2B251F] sm:text-4xl">L'art de la friterie, transmis et perfectionné</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A534B]">
                Nous traitons la friterie comme une cuisine de caractère : matières premières de confiance, gestes précis, et exigence constante.
                Ce parti-pris nous permet d'offrir une expérience à la fois conviviale et premium, fidèle à l'identité du bistrot chic.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DDD4C8] bg-white p-5">
                  <p className="text-3xl font-semibold text-[#8A2E1F]">100%</p>
                  <p className="mt-1 text-sm text-[#5A534B]">Pommes de terre fraîches</p>
                </div>
                <div className="rounded-2xl border border-[#DDD4C8] bg-white p-5">
                  <p className="text-3xl font-semibold text-[#8A2E1F]">Maison</p>
                  <p className="mt-1 text-sm text-[#5A534B]">Sauces préparées sur place</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {savoirFaire.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="rounded-2xl border border-[#DDD4C8] bg-white p-5">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5EEE2] text-[#8A2E1F]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-[#2D2721]">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#5A534B]">{item.text}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-[#E4DCCD] bg-[#F5F1E9] py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-[#DDD4C8] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A2E1F]">Contact & Accès</p>
              <h2 className="mt-3 text-3xl font-semibold text-[#2B251F]">Venez vivre l'expérience sur place</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5A534B]">
                Place de la Mairie, 59000 Lille<br />
                Ouvert du mardi au dimanche · 11h30 – 22h30
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Place+de+la+Mairie+Lille"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8A2E1F] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#742617]"
              >
                Itinéraire Google Maps
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#DDD4C8] bg-white shadow-sm">
              <iframe
                title="Carte Google Maps - L'Authentique Premium"
                src="https://www.google.com/maps?q=Place+de+la+Mairie+Lille&output=embed"
                className="h-[380px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DDD4C8] bg-[#F9F7F2]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-[#5A534B] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {year} L'Authentique Premium — Tous droits réservés.</p>
          <p className="text-xs uppercase tracking-[0.16em] text-[#8A2E1F]">Bistro Chic · Artisanal · Convivial</p>
        </div>
      </footer>
    </div>
  );
}
