import Image from "next/image";
import { Suspense } from "react";
import { CardSlider } from "@/components/cards/CardSlider";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { RevealSection } from "@/components/motion/RevealSection";
import { Skeleton } from "@/components/ui/skeleton";
import { getDestinations } from "@/lib/api/mockapi";

const HomeDestinations = async () => {
  const destinations = await getDestinations();

  return (
    <CardSlider>
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          href={`/destiny/${destination.id}`}
        />
      ))}
    </CardSlider>
  );
};

const HomePage = () => {
  return (
    <>
      <RevealSection>
        <HeroParallax>
          <div className="homeImgCont">
            <Image
              src="/img/heroImage/hero-img.png"
              alt="Travel Haven hero"
              width={1920}
              height={800}
              priority
              className="homeImgCont__img h-auto object-cover"
            />
          </div>
        </HeroParallax>
      </RevealSection>
      <h2 className="title">Travel Destinies</h2>
      <Suspense fallback={<DestinationsSliderSkeleton />}>
        <HomeDestinations />
      </Suspense>
    </>
  );
};

const DestinationsSliderSkeleton = () => (
  <div className="slideshow__container">
    <ul className="card__container">
      {Array.from({ length: 4 }).map((_, index) => (
        <li key={index} className="mx-[25px] my-[25px] list-none">
          <Skeleton className="h-[280px] w-[250px] min-[1024px]:w-[300px]" />
        </li>
      ))}
    </ul>
  </div>
);

export default HomePage;
