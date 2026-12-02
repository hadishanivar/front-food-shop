import Image, { ImageProps } from "next/image";
import { useNextSanityImage } from "next-sanity-image";
import { client } from "@/lib/sanity";

interface CmsImageData {
  alt?: string;
  asset?: {
    _ref?: string;
  };
}

type CmsImageProps = Omit<ImageProps, "src"> & {
  image?: CmsImageData;
};

function SanityImage({
  imageRef,
  fill,
  ...props
}: Omit<ImageProps, "src"> & { imageRef: string }) {
  const { width, height, ...imageProps } = useNextSanityImage(client, imageRef);

  if (fill) {
    return <Image {...imageProps} {...props} fill />;
  }

  return <Image {...imageProps} width={width} height={height} {...props} />;
}

export default function CmsImage({ image, alt, ...props }: CmsImageProps) {
  const imageRef = image?.asset?._ref;
  const imageAlt = alt ?? image?.alt ?? "";

  if (!imageRef) {
    return null;
  }

  if (imageRef.startsWith("/")) {
    if (props.fill) {
      return <Image src={imageRef} alt={imageAlt} {...props} />;
    }

    return (
      <Image
        src={imageRef}
        alt={imageAlt}
        width={800}
        height={600}
        {...props}
      />
    );
  }

  return <SanityImage imageRef={imageRef} alt={imageAlt} {...props} />;
}
