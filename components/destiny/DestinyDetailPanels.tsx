"use client";

import { CardSlider } from "@/components/cards/CardSlider";
import { HotelCard } from "@/components/hotel/HotelCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Destination, Hotel } from "@/lib/types";

type DestinyDetailPanelsProps = {
  destination: Destination;
  hotel: Hotel;
};

export const DestinyDetailPanels = ({
  destination,
  hotel,
}: DestinyDetailPanelsProps) => {
  return (
    <Tabs defaultValue="hotels" className="w-full">
      <TabsList aria-label="Destination sections">
        <TabsTrigger value="hotels">Hotels</TabsTrigger>
        <TabsTrigger value="detail">Detail</TabsTrigger>
      </TabsList>

      <TabsContent value="detail" className="text">
        <div
          id="words"
          className="mx-auto block w-full px-2 min-[1024px]:mt-10 min-[1024px]:flex min-[1024px]:w-[60%] min-[1024px]:px-0"
        >
          <p className="text-lg leading-7 font-normal">
            {destination.description}
          </p>
        </div>
      </TabsContent>

      <TabsContent value="hotels" className="text">
        <div id="cardcontainer" className="travel-list">
          <CardSlider>
            <HotelCard hotel={hotel} />
          </CardSlider>
        </div>
      </TabsContent>
    </Tabs>
  );
};
