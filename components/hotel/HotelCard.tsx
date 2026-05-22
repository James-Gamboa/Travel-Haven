import Link from "next/link";
import { MockApiImage } from "@/components/ui/MockApiImage";
import type { Hotel } from "@/lib/types";

type HotelCardProps = {
  hotel: Hotel;
};

export const HotelCard = ({ hotel }: HotelCardProps) => {
  return (
    <li data-card className="card cards">
      <Link href={`/hotel/${hotel.id}`} prefetch className="block">
        <div className="card__wrapper">
          <MockApiImage
            src={hotel.image}
            alt={hotel.hotelName}
            width={300}
            height={200}
            className="card__img"
          />
          <div className="card__info">
            <p className="card__info__name">{hotel.hotelName}</p>
            <p className="card__info__description">{hotel.description}</p>
          </div>
        </div>
      </Link>
    </li>
  );
};
