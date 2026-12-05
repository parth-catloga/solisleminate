"use client";
import Image from "next/image";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";


export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: any;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <motion.div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.3,
      }}
      className={cn(
        "rounded-[10px] relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-[289px] w-full transition-all duration-500 ease-out will-change-transform",
        hovered === index && "scale-[1.06] shadow-xl z-10",
        hovered !== null && hovered !== index && "blur-sm scale-[0.97]"
      )}
    >

      {card?.src && (
        <a href="/luxury-collection">
          <Image
            src={card.src}
            alt={card?.title || "card"}
            fill
            className="object-cover absolute inset-0"
          />
        </a>
      )}

      {/* Title + Button Overlay */}
      <div className="absolute bottom-0 left-0 right-0">
        <div
          className={cn(
            "px-[20px] py-[16px] transition-all duration-300 flex items-center justify-between",
            hovered === index
              ? "bg-black/70 backdrop-blur-[7px]"
              : "bg-black/40 backdrop-blur-[7px]"
          )}
        >
          {/* Title or Logo */}
          <div className="text-[16px] md:text-[20px] leading-[20px] md:leading-[24px] font-sans -tracking-[0.32px] md:-tracking-[0.4] font-[400] text-white">
            <a href="/luxury-collection" className="block">
              {card.logo ? (
                <div className="relative h-[24px] w-[100px] md:h-[30px] md:w-[140px]">
                  <Image
                    src={card.logo}
                    alt={card.title}
                    fill
                    className="object-contain object-left"
                  />
                </div>
              ) : (
                card.title
              )}
            </a>
          </div>

          {/* View Product + Icon */}
          <div
            className={cn(
              "flex items-center gap-2 text-[12px] leading-[14px] -tracking-[0.24px] font-sans font-[400]  text-white transition-all duration-300",
              hovered === index
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-2"
            )}
          >

            <a href="/luxury-collection" className="cursor-pointer">
              View Catalogues
            </a>

            <FontAwesomeIcon icon={faArrowRight} className="text-white text-[14px]" />
          </div>
        </div>
      </div>
    </motion.div>
  )
);

Card.displayName = "Card";

type Card = {
  title: string;
  src: string;
  logo?: string;
};

export function FocusCardsHome({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  // Group cards into rows of 2
  const rows: Card[][] = [];
  for (let i = 0; i < cards.length; i += 2) {
    rows.push(cards.slice(i, i + 2));
  }

  return (
    <div className="container w-full flex flex-col gap-[20px] lg:gap-[25px]">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex flex-col md:flex-row gap-[20px] lg:gap-[25px]"
        >
          {row.map((card, cardIndex) => {
            const globalIndex = rowIndex * 2 + cardIndex;
            return (
              <div key={globalIndex} className="w-full md:w-[50%]">
                <Card
                  card={card}
                  index={globalIndex}
                  hovered={hovered}
                  setHovered={setHovered}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
