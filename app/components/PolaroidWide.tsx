import React from "react";

type PolaroidWideProps = ImageSectionProps &
  GalleryProps & {
    footer?: {
      leftText: string;
      rightText: string;
    };
  };

export default function PolaroidWide({
  imageSrc,
  imageAlt,
  overlay,
  galleryItems,
  footer,
}: PolaroidWideProps) {
  const showImageSection = imageSrc && imageAlt;
  return (
    <div className="relative w-3/5 px-7 pt-14 rounded-xl bg-violet-500">
      <div className="relative aspect-video w-full rounded-sm">
        {showImageSection && (
          <ImageSection
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            overlay={overlay}
          />
        )}

        {galleryItems && <Gallery galleryItems={galleryItems} />}
      </div>
      <div className="flex justify-between items-end text-end font-mono py-6 h-20">
        {footer && (
          <>
            <p className="text-primary text-2xl">{footer.leftText}</p>
            <p className="text-secondary text-xs">{footer.rightText}</p>
          </>
        )}
      </div>
    </div>
  );
}

type ImageSectionProps = {
  imageSrc?: string;
  imageAlt?: string;
  overlay?: React.ReactNode;
};

function ImageSection({ imageSrc, imageAlt, overlay }: ImageSectionProps) {
  return (
    <>
      <img
        src={imageSrc}
        alt={imageAlt}
        className="object-contain w-full h-full"
      />
      {overlay}
    </>
  );
}

type GalleryItem = {
  title: string;
  description?: string;
  backgroundColor?: string;
};

type GalleryProps = {
  galleryItems?: GalleryItem[];
};

function Gallery({ galleryItems }: GalleryProps) {
  if (!galleryItems) return;

  const config = {
    3: {
      1: "bg-amber-500 col-span-5 row-span-full",
      2: "bg-red-500 col-span-6 row-span-full",
      3: "bg-green-500 col-span-5 row-span-full",
    },
    4: {
      1: "bg-amber-500 col-span-8 row-span-6",
      2: "bg-red-500 col-span-8 row-span-3",
      3: "bg-green-500 col-span-8 row-span-6",
      4: "bg-blue-500 col-span-8 row-span-3",
    },
    5: {
      1: "bg-amber-500 col-span-6 row-span-6",
      2: "bg-red-500 col-span-10 row-span-5 col-start-7",
      3: "bg-blue-500 col-span-5 row-span-4 col-start-7",
      4: "bg-green-500 col-span-6 row-span-3",
      5: "bg-sky-300 col-span-5 row-span-4 col-start-12 row-start-6",
    },
  };
  return (
    <div
      className="w-full h-full grid font-semibold"
      style={{
        gridTemplateColumns: "repeat(16, 1fr)",
        gridTemplateRows: "repeat(9, 1fr)",
      }}
    >
      {galleryItems.map(({ title, description, backgroundColor }, index) => (
        <div
          key={index}
          className={`w-full h-full p-3 ${
            config[galleryItems.length][index + 1]
          } ${backgroundColor}`}
        >
          {title}
        </div>
      ))}
    </div>
  );
}
