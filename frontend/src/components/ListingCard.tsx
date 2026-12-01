import { Link } from "react-router-dom";
import type { Listing } from "../features/listings/model/listing.types";
import FavoriteButton from "../features/favorites/components/FavoriteButton";

export default function ListingCard({ listing, compact = false }: { listing: Listing; compact?: boolean }) {
  const detailUrl = `/annonce/${listing.slug ?? listing.id}`;
  const useBlueAccent = listing.id.toString().split("").reduce((total, character) => total + character.charCodeAt(0), 0) % 2 === 0;
  const accentText = useBlueAccent ? "text-network-blue" : "text-network-red";
  const accentDot = useBlueAccent ? "bg-network-blue shadow-[0_0_0_4px_rgba(77,163,255,.1)]" : "bg-network-red shadow-[0_0_0_4px_rgba(255,77,79,.1)]";
  const rating = listing.rating === null ? null : Math.min(5, Math.max(0, listing.rating));
  const filledStars = rating === null ? 0 : Math.round(rating);
  const formattedRating = rating?.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <article className={`group relative overflow-hidden rounded-xl border bg-[#1d2127] text-start-cream shadow-[inset_0_1px_0_rgba(255,255,255,.035),0_18px_44px_rgba(0,0,0,.24)] transition hover:-translate-y-1 hover:border-start-gold/70 ${compact ? "border-start-gold/45 shadow-[inset_0_1px_0_rgba(255,255,255,.04),0_18px_46px_rgba(0,0,0,.28),0_0_28px_rgba(199,164,93,.06)]" : "border-start-cream/15"}`}>
      <Link to={detailUrl} className="absolute inset-0 z-0" aria-label={`Voir l'annonce ${listing.title}`} />
      <div className="overflow-hidden">
        <img src={listing.image} alt="" loading="lazy" decoding="async" className={`pointer-events-none w-full object-cover transition duration-500 group-hover:scale-105 ${compact ? "h-40" : "h-52"}`} />
      </div>
      <FavoriteButton listing={listing} />
      <div className={`pointer-events-none relative z-10 ${compact ? "p-4" : "p-5"}`}>
        <span className={`inline-flex items-center gap-2 text-xs font-bold tracking-wide uppercase ${accentText}`}><span className={`size-1.5 rounded-full ${accentDot}`} aria-hidden="true" />{listing.category}</span>
        <h3 className="mt-2 text-lg font-bold leading-6 text-start-cream transition group-hover:text-start-gold">{listing.title}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-start-cream/55">{listing.description}</p>
        <p className={`${compact ? "mt-3" : "mt-4"} text-sm text-start-cream/65`}><span className={`mr-1 ${accentText}`} aria-hidden="true">⌖</span>{listing.city}, {listing.department}</p>
        <div className={`${compact ? "mt-3 pt-3" : "mt-4 pt-4"} flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-start-cream/10`}>
          <Link
            to={`${detailUrl}#avis`}
            className="pointer-events-auto relative z-20 inline-flex min-w-0 items-center gap-2 text-sm text-start-cream/70 transition hover:text-start-gold"
            aria-label={rating !== null ? `Note ${formattedRating} sur 5, basée sur ${listing.reviewCount} avis. Voir les avis` : "Aucune évaluation pour le moment. Évaluer ce professionnel"}
          >
            <span className="inline-flex shrink-0 tracking-[.08em] text-[.8rem] leading-none" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => <span key={index} className={index < filledStars ? "text-start-gold" : "text-start-cream/20"}>★</span>)}
            </span>
            {rating !== null ? <>
              <span className="whitespace-nowrap font-semibold text-start-cream">{formattedRating}<span className="font-normal text-start-cream/50">/5</span></span>
              <span className="whitespace-nowrap text-start-cream/55">({listing.reviewCount} avis)</span>
            </> : <>
              <span className="whitespace-nowrap font-semibold text-start-cream">0<span className="font-normal text-start-cream/50">/5</span></span>
              <span className="whitespace-nowrap text-start-cream/55">(0 avis)</span>
            </>}
          </Link>
          <strong className="text-start-cream">{listing.price ? `À partir de ${listing.price} €` : "Prix libre"}</strong>
        </div>
      </div>
    </article>
  );
}
