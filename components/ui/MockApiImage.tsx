import Image, { type ImageProps } from "next/image";
import { normalizeImageSrc } from "@/lib/images";

type MockApiImageProps = Omit<ImageProps, "src"> & {
  src: string;
};

export const MockApiImage = ({ src, alt, ...props }: MockApiImageProps) => {
  return <Image src={normalizeImageSrc(src)} alt={alt} {...props} />;
};
