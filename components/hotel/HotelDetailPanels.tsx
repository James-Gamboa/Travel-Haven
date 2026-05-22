"use client";

import { CardSlider } from "@/components/cards/CardSlider";
import { ContactForm } from "@/components/hotel/ContactForm";
import { RoomCard } from "@/components/hotel/RoomCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Hotel } from "@/lib/types";

type HotelDetailPanelsProps = {
  hotel: Hotel;
};

export const HotelDetailPanels = ({ hotel }: HotelDetailPanelsProps) => {
  return (
    <div className="details-container">
      <Tabs defaultValue="detail" className="w-full">
        <TabsList aria-label="Hotel sections">
          <TabsTrigger value="form">Form</TabsTrigger>
          <TabsTrigger value="detail">Detail</TabsTrigger>
        </TabsList>

        <TabsContent value="detail" id="hotels">
          <div id="features" className="container px-2 min-[800px]:px-4">
            <h4 className="subtitle__description">About {hotel.hotelName}</h4>
            <p className="text__description">{hotel.description}</p>
            <div className="container__list--flex">
              <ul className="list__styles">
                {hotel.featuresHotel.slice(0, 4).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <ul className="list__styles">
                {hotel.featuresHotel.slice(4, 7).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
          <CardSlider listId="roomSlider">
            {hotel.roomsList.map((room) => (
              <RoomCard key={room.roomName} room={room} />
            ))}
          </CardSlider>
        </TabsContent>

        <TabsContent value="form">
          <section id="form-content" className="form-content">
            <ContactForm />
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
};
