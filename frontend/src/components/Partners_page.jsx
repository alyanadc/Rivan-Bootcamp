import React, { useRef, useEffect } from "react";
import jollibeat from "../assets/partner/jollibeat.png";
import kisko from "../assets/partner/kisko.png";
import malasme from "../assets/partner/malasme.png";
import mangsinakal from "../assets/partner/mangsinakal.png";
import nyek from "../assets/partner/nyek.png";
import puregreen from "../assets/partner/puregreen.png";

export default function OurPartner() {
  const scrollRef = useRef(null);

  const partners = [
    jollibeat,
    kisko,
    malasme,
    mangsinakal,
    nyek,
    puregreen,
  ];

  // Auto scroll
  useEffect(() => {
    const container = scrollRef.current;

    const autoScroll = setInterval(() => {
      if (!container) return;

      container.scrollLeft += 1;

      // seamless loop
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
    }, 15);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <section className="w-full bg-linear-to-b from-[#0b2a5b] to-[#0a1f45] py-20">
      <div className="w-full px-10">
        <h2 className="mb-12 text-3xl font-semibold text-white">
          Our Partners
        </h2>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex w-full gap-10 overflow-x-scroll whitespace-nowrap"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {[...partners, ...partners].map((logo, index) => (
            <div
              key={index}
              className="flex h-40 min-w-85 shrink-0 items-center justify-center rounded-lg bg-white shadow-lg"
            >
              <img
                src={logo}
                alt="Partner logo"
                className="max-h-20 object-contain"
                draggable="false"
              />
            </div>
          ))}
        </div>

        {/* hide scrollbar */}
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
      </div>
    </section>
  );
}