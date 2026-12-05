import { ArcGalleryHero } from "@/components/ui/arc-gallery-hero-component";

export default function ImageArc() {

  // Dummy placeholder images
  const memoryImages = [
  '/images/solis21.webp',
  '/images/solis22.webp',
  '/images/solis23.webp',
  '/images/solis24.webp',
  '/images/solis25.webp',
  '/images/solis35.webp',
  '/images/solis27.webp',
  '/images/solis28.webp',
  '/images/solis29.webp',
  '/images/solis30.webp',
  '/images/solis31.webp',
  '/images/solis32.webp'
  ];

  return (
    <div className="w-full mt-[40px]">
      <ArcGalleryHero images={memoryImages} />
    </div>
  );
}
