import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { mockListings } from "../data/mockListings";
import { homeCategories } from "../data/categories";
import CategoryIcon from "../components/CategoryIcon";
import ListingCard from "../components/ListingCard";
import StartNetworkCycle from "../components/StartNetworkCycle";
import ThemeToggle from "../components/ThemeToggle";
import { useAllListings } from "../features/listings/hooks/use-all-listings";
import { getDataSource } from "../lib/data-source";
import type { Listing } from "../features/listings/model/listing.types";

const FranceListingsMap = lazy(() => import("../components/FranceListingsMap"));

function HeroGradientBackdrop() {
  return (
    <div
      className="hero-gradient-backdrop pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(199,164,93,.28)_0%,rgba(199,164,93,.11)_30%,transparent_60%),linear-gradient(145deg,rgba(31,34,41,.18)_0%,rgba(12,15,21,.66)_72%)]"
      aria-hidden="true"
    ></div>
  );
}

function SearchByLocation({
  listings,
  selectedDepartment,
  onDepartmentSelect,
}: {
  listings: Listing[];
  selectedDepartment: string;
  onDepartmentSelect: (department: string) => void;
}) {
  return (
    <section className="home-hero relative grid min-h-[calc(100svh-150px)] grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)] items-center gap-[clamp(20px,2vw,40px)] overflow-hidden rounded-3xl bg-[#171a21] px-[clamp(20px,3.5vw,52px)] py-[clamp(32px,4.5vh,54px)] max-lg:min-h-0 max-lg:grid-cols-1 max-lg:justify-items-center max-lg:gap-10 max-lg:py-10 max-sm:gap-9 max-sm:rounded-2xl max-sm:px-4 max-sm:pt-20 max-sm:pb-10">
      <HeroGradientBackdrop />
      <ThemeToggle />

      <div className="home-hero-copy relative z-10 flex w-full max-w-[520px] min-w-0 flex-col items-center justify-self-center text-center max-lg:order-2 max-lg:max-w-[560px]">
        <div className="home-hero-eyebrow">Site d’annonce professionnel</div>

        <h1 className="home-hero-brand">
          <span className="sr-only">START Réseau Chrétien Professionnel</span>
          <span
            className="home-hero-brand__letters"
            aria-hidden="true"
          >
            <span>S</span>
            <span>T</span>
            <svg
              className="h-[.96em] w-[.78em] shrink-0 overflow-visible"
              viewBox="0 0 100 120"
              fill="none"
            >
              <path
                d="M45 31L22 83M55 31L78 83"
                stroke="#F5F5F3"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="50"
                cy="19"
                r="17"
                fill="#D4AF37"
                stroke="#F5F5F3"
                strokeWidth="8"
              />
              <circle
                cx="19"
                cy="94"
                r="17"
                fill="#D4AF37"
                stroke="#F5F5F3"
                strokeWidth="8"
              />
              <circle
                cx="81"
                cy="94"
                r="17"
                fill="#D4AF37"
                stroke="#F5F5F3"
                strokeWidth="8"
              />
            </svg>
            <span>R</span>
            <span>T</span>
          </span>
        </h1>

        <div className="home-hero-tagline">Réseau chrétien professionnel</div>

        <p className="home-hero-message">
          Valoriser votre entreprise et{" "}
          <span className="text-start-gold">soutenir l’économie</span>
          <br /> qui porte nos valeurs.
        </p>

        <div className="home-hero-actions">
          <Link
            to="/publier"
            className="home-hero-primary"
          >
            Rejoindre le réseau
            <span className="ml-3" aria-hidden="true">
              →
            </span>
          </Link>
          <Link
            to="/annonces"
            className="home-hero-secondary"
          >
            Découvrir les annonces
          </Link>
        </div>
      </div>

      <div className="home-hero-map relative z-10 mx-auto w-full max-w-[800px] min-w-0 max-lg:order-1 max-lg:max-w-[680px] max-sm:max-w-[430px]">
        <div className="france-map-shell mx-auto w-full">
          <Suspense fallback={<div className="aspect-[5/4] w-full animate-pulse rounded-2xl bg-start-cream/[.035]" role="status" aria-label="Chargement de la carte France et Suisse" />}>
            <FranceListingsMap
              listings={listings}
              selectedDepartment={selectedDepartment}
              onDepartmentSelect={onDepartmentSelect}
            />
          </Suspense>
        </div>
      </div>

      <div
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[.68rem] tracking-[.28em] text-start-cream/65 max-lg:hidden"
        aria-label="Découvrir la suite"
      >
        <span>DÉCOUVRIR</span>
        <span className="animate-bounce text-2xl leading-none text-start-gold">
          ↓
        </span>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const dataSource = getDataSource();
  const listingsQuery = useAllListings({
    search: null,
    category: null,
    countryCode: null,
    subdivision: null,
  }, { enabled: dataSource === "supabase" });
  const realListings = listingsQuery.data ?? [];
  const homeListings = dataSource === "supabase" ? realListings : mockListings;
  const featuredListings = homeListings.slice(0, 8);
  const activeCategory = homeCategories[activeCategoryIndex] ?? homeCategories[0];
  const activeCategoryCount = homeListings.filter(
    (listing) => listing.categorySlug === activeCategory.slug,
  ).length;
  const categoryPreviews = homeCategories
    .slice(activeCategoryIndex + 1)
    .concat(homeCategories.slice(0, activeCategoryIndex));

  function selectCategory(index: number) {
    setActiveCategoryIndex((index + homeCategories.length) % homeCategories.length);
  }

  function handleDepartmentSelect(department: string) {
    setSelectedDepartment((current) =>
      current === department ? "" : department,
    );
  }

  return (
    <div className="home-page overflow-hidden rounded-3xl bg-[#171a21]">
      <SearchByLocation
        listings={homeListings}
        selectedDepartment={selectedDepartment}
        onDepartmentSelect={handleDepartmentSelect}
      />

      <section className="home-listings-section relative overflow-hidden border-y border-start-cream/10 bg-[radial-gradient(circle_at_14%_18%,rgba(199,164,93,.14),transparent_34%),linear-gradient(125deg,#24231f_0%,#1b1e23_48%,#12161c_100%)] px-[clamp(20px,5vw,72px)] py-28 text-start-cream max-sm:py-16">
        <div className="relative z-10 mb-14 flex items-end justify-between gap-6 max-sm:mb-9 max-sm:flex-col max-sm:items-start">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[.24em] text-network-blue uppercase"><span className="size-1.5 rounded-full bg-network-blue" aria-hidden="true" />
              À la une
            </span>
            <h2 className="mt-2 text-[clamp(1.65rem,3vw,2.8rem)] font-bold tracking-[-.035em]">
              Les dernières annonces
            </h2>
            <p className="mt-2 max-w-xl text-start-cream/65">
              Découvrez les nouvelles opportunités et services proposés par le
              réseau.
            </p>
          </div>
          <Link
            to="/annonces"
            className="home-section-cta shrink-0 rounded-lg px-5 py-3 font-semibold transition"
          >
            Voir toutes les annonces{" "}
            <span className="ml-3" aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        <div className="relative z-10 grid grid-cols-4 gap-x-6 gap-y-12 max-lg:grid-cols-2 max-lg:gap-y-10 max-sm:grid-cols-1 max-sm:gap-y-8">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} compact />
          ))}
        </div>
      </section>

      <section className="home-categories-section relative isolate overflow-hidden border-t border-start-cream/10 px-[clamp(20px,5vw,72px)] py-28 text-start-cream shadow-[inset_0_1px_0_rgba(255,255,255,.025)] max-sm:py-16">
        <div className="home-categories-orbit home-categories-orbit--one" aria-hidden="true" />
        <div className="home-categories-orbit home-categories-orbit--two" aria-hidden="true" />
        <div className="home-categories-header relative z-10 mb-14 flex items-end justify-between gap-6 max-sm:mb-9 max-sm:flex-col max-sm:items-start">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[.22em] text-network-yellow uppercase"><span className="size-1.5 rounded-full bg-network-yellow" aria-hidden="true" />
              Explorez le réseau
            </span>
            <h2 className="mt-2 text-[clamp(1.65rem,3vw,2.8rem)] font-bold tracking-[-.035em]">
              Parcourez les catégories
            </h2>
            <p className="mt-2 max-w-xl text-start-cream/65">
              Trouvez facilement les services, opportunités et ressources dont
              vous avez besoin.
            </p>
          </div>
          <Link
            to="/categories"
            className="home-section-cta shrink-0 rounded-lg px-5 py-3 text-sm font-semibold transition"
          >
            Voir toutes les catégories{" "}
            <span className="ml-3" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <div className="home-category-carousel relative z-10">
          <div className="home-category-stage">
            <div className="home-category-active">
              <div className="home-category-active__surface">
                <div
                  className="home-category-active__image"
                  style={activeCategory.image ? { backgroundImage: `url(${activeCategory.image})` } : undefined}
                  aria-hidden="true"
                />
                <div className="home-category-active__content">
                  <span className="home-category-active__position">
                    {String(activeCategoryIndex + 1).padStart(2, "0")} / {String(homeCategories.length).padStart(2, "0")}
                  </span>
                  <h3>{activeCategory.label}</h3>
                  <div className="home-category-active__subcategories" aria-label={`Sous-catégories ${activeCategory.label}`}>
                    {activeCategory.subcategories.slice(0, 3).map((subcategory) => (
                      <span key={subcategory}>{subcategory}</span>
                    ))}
                  </div>
                  <span className="home-category-active__count">{activeCategoryCount} annonce{activeCategoryCount === 1 ? "" : "s"}</span>
                </div>
                <div className="home-category-active__controls">
                  <button type="button" onClick={() => selectCategory(activeCategoryIndex - 1)} aria-label="Catégorie précédente">←</button>
                  <button type="button" onClick={() => selectCategory(activeCategoryIndex + 1)} aria-label="Catégorie suivante">→</button>
                </div>
                <Link
                  to={`/annonces?category=${encodeURIComponent(activeCategory.slug)}`}
                  className="home-category-active__link"
                  aria-label={`Voir les annonces ${activeCategory.label}`}
                />
              </div>
            </div>

            <div className="home-category-preview-deck" aria-label="Autres catégories">
              {categoryPreviews.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="home-category-preview"
                  style={category.image ? { backgroundImage: `url(${category.image})` } : undefined}
                  onClick={() => selectCategory(homeCategories.findIndex((item) => item.id === category.id))}
                  aria-label={`Afficher ${category.label}`}
                >
                  <span className="home-category-preview__shade" />
                  <span className="home-category-preview__content">
                    <CategoryIcon name={category.icon} className="size-5" />
                    <span>{category.shortLabel ?? category.label}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="home-category-tabs" role="tablist" aria-label="Catégories à parcourir">
            {homeCategories.map((category, index) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={index === activeCategoryIndex}
                className={index === activeCategoryIndex ? "is-active" : undefined}
                onClick={() => selectCategory(index)}
              >
                {category.shortLabel ?? category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <StartNetworkCycle />
    </div>
  );
}
