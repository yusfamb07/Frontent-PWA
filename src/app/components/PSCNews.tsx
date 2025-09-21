"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useState } from "react";

const newsData = [
  {
    id: 1,
    author: "Budi Santoso",
    date: "Selasa, 31 Mei 2022",
    avatar: "/avatars/user-3.png",
    color: "bg-yellow-500",
    colorText: "text-yellow-500",
    content: [
      "Kalimat 1 - Lorem ipsum dolor sit amet consec",
      "Kalimat 2 - Lorem ipsum dolor sit amet consec",
      "Kalimat 3 - Lorem ipsum dolor sit amet consec",
      "Kalimat 4 - Lorem ipsum dolor sit amet consec",
    ],
  },
  {
    id: 2,
    author: "Ana Riswati",
    date: "Senin, 30 Mei 2022",
    avatar: "/avatars/user-1.png",
    color: "bg-orange-500",
    colorText: "text-orange-500",
    content: [
      "Kalimat 1 - Lorem ipsum dolor sit amet consec",
      "Kalimat 2 - Lorem ipsum dolor sit amet consec",
      "Kalimat 3 - Lorem ipsum dolor sit amet consec",
      "Kalimat 4 - Lorem ipsum dolor sit amet consec",
    ],
  },
  {
    id: 3,
    author: "Citra Lestari",
    date: "Rabu, 1 Juni 2022",
    avatar: "/avatars/user-2.png",
    color: "bg-pink-500",
    colorText: "text-pink-500",
    content: [
      "Kalimat 1 - Lorem ipsum dolor sit amet consec",
      "Kalimat 2 - Lorem ipsum dolor sit amet consec",
      "Kalimat 3 - Lorem ipsum dolor sit amet consec",
      "Kalimat 4 - Lorem ipsum dolor sit amet consec",
    ],
  },
];

export default function PCSNews() {
  const [current, setCurrent] = useState(1);

  return (
    <section className="w-full">
      <h3 className="font-bold mb-2">PCS News</h3>

      <Carousel
        className="w-full mx-auto"
        opts={{
          align: "start",
          loop: false,
        }}
        setApi={(api) => {
          if (!api) return;
          setCurrent(api.selectedScrollSnap());
          api.on("select", () => setCurrent(api.selectedScrollSnap()));
        }}
      >
        <CarouselContent>
          {newsData.map((news) => (
            <CarouselItem key={news.id}>
              <Card className="shadow-xl rounded-2xl">
                <CardContent className="p-4">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-12 h-12 rounded-full ring-2 ring-white overflow-hidden flex items-center justify-center ${news.color}`}
                      >
                        <Image
                          src={news.avatar}
                          alt={news.author}
                          width={48}
                          height={48}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      </div>
                      <p className={`font-semibold ${news.colorText}`}>
                        {news.author}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500">{news.date}</span>
                  </div>

                  {/* Content */}
                  <div className="space-y-1 m">
                    {news.content.map((line, idx) => (
                      <p key={idx} className="text-sm">
                        {line}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Bullet Indicators */}
      <div className="flex justify-center gap-2 mt-3">
        {newsData.map((_, idx) => (
          <span
            key={idx}
            className={`w-2 h-2 rounded-full transition-colors ${
              idx === current ? "bg-red-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
