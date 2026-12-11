import { RoyalHero3D } from "@/components/RoyalHero3D";
import { CoutureCollections } from "@/components/CoutureCollections";
import { CoutureShowcase } from "@/components/CoutureShowcase";
import { FitFinderSalon } from "@/components/FitFinderSalon";
import { SalonTrustBand } from "@/components/SalonTrustBand";

export default function HomePage() {
  return (
    <>
      <RoyalHero3D />
      <CoutureCollections />
      <CoutureShowcase />
      <FitFinderSalon />
      <SalonTrustBand />
    </>
  );
}
