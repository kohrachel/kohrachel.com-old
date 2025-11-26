type PolaroidWideProps = {
  imageSrc?: string;
  imageAlt?: string;
  overlay?: React.ReactNode;
  footer?: {
    leftText: string;
    rightText: string;
  };
};

export default function PolaroidWide({
  imageSrc,
  imageAlt,
  overlay,
  footer,
}: PolaroidWideProps) {
  return (
    <div className="relative w-3/5 px-7 pt-14 rounded-xl bg-violet-500">
      <div className="relative aspect-video w-full rounded-sm">
        {imageSrc && imageAlt ? (
          <>
            <img
              src={imageSrc}
              alt={imageAlt}
              className="object-contain w-full h-full"
            />
            {overlay}
          </>
        ) : (
          <div
            className="w-full h-full grid bg-yellow-500"
            style={{
              gridTemplateColumns: "repeat(16, 1fr)",
              gridTemplateRows: "repeat(9, 1fr)",
            }}
          >
            {Array.from({ length: 144 }, (_, index) => (
              <div
                key={index}
                className="bg-secondary border-green-300 border"
              ></div>
            ))}
          </div>
        )}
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
