"use client"

import heroImg from "@/public/hero.png";
import Image from "next/image";
import Button from "../../_components/ui/Button";

export default function Hero() {
  return (
    <div className="z-0 min-h-250 rounded-2xl relative flex items-center justify-center text-white text-4xl font-bold tracking-wider overflow-hidden">
      <Image
        src={heroImg}
        alt="Hero Image"
        fill
        className="-z-10 rounded-2xl brightness-70 absolute select-none"
      />
      <div className="text-center flex items-center justify-center flex-col gap-6">
        <h1 className="text-7xl">Find and buy the best cars</h1>
        <p>Find your dream car in a few simple steps.</p>
        <div className="flex items-center gap-10">
          <Button type="secondary" onClick={() => {}}>Browse cars</Button>
        </div>
      </div>
    </div>
  );
}
