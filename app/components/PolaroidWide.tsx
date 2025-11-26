type PolaroidWideProps = {
  imageSrc: string;
  imageAlt: string;
  polaroidImage?: React.ReactNode;
  footer?: {
    leftText: string;
    rightText: string;
  };
};

export default function PolaroidWide({
  imageSrc,
  imageAlt,
  polaroidImage,
  footer,
}: PolaroidWideProps) {
  return (
    <div className="relative w-3/5 px-7 pt-14 rounded-xl bg-violet-500">
      <div className="relative">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="object-contain rounded-sm border border-secondary w-full"
        />
        {polaroidImage}
      </div>
      {footer && (
        <div className="flex justify-between items-end text-end font-mono py-6">
          <p className="text-primary text-2xl">{footer.leftText}</p>
          <p className="text-secondary text-xs">{footer.rightText}</p>
        </div>
      )}
    </div>
  );
}
