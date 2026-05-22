import Link from "next/link";
import { MockApiImage } from "@/components/ui/MockApiImage";
import { cn } from "@/lib/utils";
import type { Destination } from "@/lib/types";

type DestinationCardProps = {
  destination: Destination;
  href: string;
  className?: string;
  variant?: "slider" | "gallery";
};

export const DestinationCard = ({
  destination,
  href,
  className = "",
  variant = "slider",
}: DestinationCardProps) => {
  return (
    <li
      data-card
      className={cn(
        "card slideshow__fade",
        variant === "gallery" && "cards",
        className,
      )}
    >
      <Link href={href} className="block" prefetch>
        <div className="card__wrapper">
          <MockApiImage
            src={destination.heroImage}
            alt={destination.destination}
            width={300}
            height={200}
            className="card__img"
            sizes="(max-width: 1024px) 250px, 300px"
          />
          <div className="card__info">
            <p className="card__info__name">{destination.destination}</p>
            <p className="card__info__description">{destination.description}</p>
          </div>
        </div>
      </Link>
    </li>
  );
};
