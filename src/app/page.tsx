import { Hero } from "@/components/sections/home/Hero";
import { Benefits } from "@/components/sections/home/Benefits";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { Personas } from "@/components/sections/home/Personas";
import { LogoWall } from "@/components/sections/home/LogoWall";
import { HomeCta } from "@/components/sections/home/HomeCta";

/**
 * Powerpath home / landing — the flagship surface. Composes the hero and each
 * marketing section; sections own their own spacing and interactivity. Title
 * and description come from the layout's metadata defaults.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoWall />
      <Benefits />
      <HowItWorks />
      <Personas />
      <HomeCta />
    </>
  );
}
