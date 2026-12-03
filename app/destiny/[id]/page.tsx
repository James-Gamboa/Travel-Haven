import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinyDetailPanels } from "@/components/destiny/DestinyDetailPanels";
import { MockApiImage } from "@/components/ui/MockApiImage";
import { RevealSection } from "@/components/motion/RevealSection";
import type { Destination, Hotel } from "@/lib/types";
import { getDestinationById, getHotelById } from "@/lib/api/mockapi";

type DestinyPageProps = {
  params: Promise<{ id: string }>;
};

export const generateStaticParams = async () => {
  try {
    const { getDestinations } = await import("@/lib/api/mockapi");
    const destinations = await getDestinations();
    return destinations.map((destination) => ({ id: destination.id }));
  } catch {
    return [];
  }
};

export const generateMetadata = async ({
  params,
}: DestinyPageProps): Promise<Metadata> => {
  const { id } = await params;

  try {
    const destination = await getDestinationById(id);
    return {
      title: destination.destination,
      description: destination.description,
    };
  } catch {
    return { title: "Destination" };
  }
};

const DestinyPage = async ({ params }: DestinyPageProps) => {
  const { id } = await params;

  let destination: Destination;
  let hotel: Hotel;

  try {
    [destination, hotel] = await Promise.all([
      getDestinationById(id),
      getHotelById(id),
    ]);
  } catch {
    notFound();
  }

  return (
    <>
      <RevealSection>
        <div id="destiny">
          <h2 className="title">{destination.destination}</h2>
          <div className="imageCont">
            <MockApiImage
              src={destination.heroImage}
              alt={destination.destination}
              width={1200}
              height={700}
              className="imageCont__img h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </RevealSection>
      <DestinyDetailPanels destination={destination} hotel={hotel} />
    </>
  );
};

export default DestinyPage;
