import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HotelDetailPanels } from "@/components/hotel/HotelDetailPanels";
import { MockApiImage } from "@/components/ui/MockApiImage";
import { RevealSection } from "@/components/motion/RevealSection";
import { getHotelById } from "@/lib/api/mockapi";

type HotelPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({
  params,
}: HotelPageProps): Promise<Metadata> => {
  const { id } = await params;

  try {
    const hotel = await getHotelById(id);
    return {
      title: hotel.hotelName,
      description: hotel.description,
    };
  } catch {
    return { title: "Hotel Info" };
  }
};

const HotelPage = async ({ params }: HotelPageProps) => {
  const { id } = await params;

  try {
    const hotel = await getHotelById(id);

    return (
      <>
        <RevealSection>
          <div id="hotelInfo" className="description__above--line container">
            <div className="container__flex">
              <MockApiImage
                src={hotel.image}
                alt={hotel.hotelName}
                width={968}
                height={600}
                className="container__flex--img"
                priority
              />
              <div className="container__flex--list">
                <h2 className="subtitle__main">{hotel.hotelName}</h2>
                <Image
                  src="/img/hotelImage/stars.png"
                  alt="Hotel rating"
                  width={120}
                  height={24}
                  className="my-2"
                />
                <p className="text__address">{hotel.address}</p>
                <Link href={`tel:${hotel.phoneNunber}`}>
                  {hotel.phoneNunber}
                </Link>
              </div>
            </div>
          </div>
        </RevealSection>
        <HotelDetailPanels hotel={hotel} />
      </>
    );
  } catch {
    notFound();
  }
};

export default HotelPage;
