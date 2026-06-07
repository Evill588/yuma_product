import { cn } from "@/lib/utils";
import type { StaticImageData } from "next/image";
import Image from "next/image";

type imageProps = {
  src: StaticImageData | string;
  className: string;
  rounded: string;
};

const ImageCust = ({ src, className, rounded }: imageProps) => {
  return (
    <div className={cn("relative", className)}>
      <Image
        src={src}
        alt="alternative image"
        fill
        loading="lazy"
        className={cn("object-cover", rounded)}
      />
    </div>
  );
};

export default ImageCust;
