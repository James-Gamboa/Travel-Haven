import type { Metadata } from "next";
import { Suspense } from "react";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { RevealSection } from "@/components/motion/RevealSection";
import { Skeleton } from "@/components/ui/skeleton";
import { getDestinations } from "@/lib/api/mockapi";

export const metadata: Metadata = {
  title: "Destinies",
};

const DestiniesGallery = async () => {
  const destinations = await getDestinations();

  return (
    <ul id="galery" className="galery">
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          href={`/destiny/${destination.id}`}
          variant="gallery"
        />
      ))}
    </ul>
  );
};

const DestiniesPage = () => {
  return (
    <RevealSection className="py-6">
      <Suspense fallback={<GallerySkeleton />}>
        <DestiniesGallery />
      </Suspense>
    </RevealSection>
  );
};

const GallerySkeleton = () => (
  <ul className="galery">
    {Array.from({ length: 6 }).map((_, index) => (
      <li key={index} className="mx-[25px] my-[25px] list-none">
        <Skeleton className="h-[320px] w-[250px]" />
      </li>
    ))}
  </ul>
);

export default DestiniesPage;
