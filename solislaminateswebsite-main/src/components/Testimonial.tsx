"use client";

import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";
import Image from "next/image";

export default function Testimonials() {
 const testimonials = [
  {
    quote:
      "Solis laminates brought a calm, luxurious character to our interiors. The textures feel premium, the tones are beautifully balanced.luxurious character to our intluxurious character to our int",
    name: "Riya Mehta",
    title: "Founder",
    star: 5, 
  },
  {
    quote:
      "Our studio loves working with Solis. The surfaces look refined, install beautifully, and consistently deliver that modern, understated luxury clients expect.",
    name: "Kunal Patel",
    title: "Architect",
    star: 4, 
  },
  {
    quote:
      "The finish, the color harmony, the texture everything feels intentionally crafted. Solis delivers luxury in the most effortless way.",
    name: "Leena Khurana",
    title: "Interior Designer",
    star: 5, 
  },
{
  quote:
    "Every detail speaks precision. The surface clarity, the grain definition — Solis truly elevates spaces with timeless elegance.",
  name: "Rohit Deshmukh",
  title: "Interior Designer",
  star: 5,
},

];


  return (
    <section className="relative w-full overflow-hidden">
      <ParallaxComponent
    layers={[{ selector: "[data-layer='bg']", yPercent: 28 }]}
  >
    <div
      data-layer="bg"
      className=" w-full h-[353px] md:h-[437px] lg:h-[609px] overflow-hidden"
    >
      <Image
        src="/images/solis26.webp"
        alt="Testimonials Background"
        fill
        loading="lazy" 
        className="w-full h-full object-cover"
      />
    </div>
  </ParallaxComponent>

      <div className="-mt-[103px] lg:-mt-[64px] pb-[100px]">
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="normal"
          pauseOnHover={true}
          className=""
        />
      </div>
    </section>
  );
}
