import { MockApiImage } from "@/components/ui/MockApiImage";
import type { HotelRoom } from "@/lib/types";

type RoomCardProps = {
  room: HotelRoom;
};

export const RoomCard = ({ room }: RoomCardProps) => {
  return (
    <li data-card className="card slideshow__fade">
      <div className="card__wrapper">
        <MockApiImage
          src={room.roomImage}
          alt={room.roomName}
          width={300}
          height={200}
          className="card__img"
        />
        <div className="card__info">
          <p className="card__info__name">{room.roomName}</p>
          <p className="text-sm">Features</p>
          <ul className="text-left text-xs">
            {room.features.map((feature) => (
              <li key={feature} className="card__info__description">
                {feature}
              </li>
            ))}
          </ul>
          <p>{room.price}</p>
          {room.discount ? (
            <p className="card__info__discount">{room.discount}</p>
          ) : null}
        </div>
      </div>
    </li>
  );
};
