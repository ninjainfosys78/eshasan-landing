import LandingHero from "@/components/landing/LandingHero";
import Impact from "@/components/landing/Impact";
import Channels from "@/components/landing/Channels";
import Functions from "@/components/landing/Functions";
import Sectors from "@/components/landing/Sectors";
import Architecture from "@/components/landing/Architecture";
import Voices from "@/components/landing/Voices";
import Closing from "@/components/landing/Closing";
import "@/styles/landing.css";

export default function HomeView() {
  return (
    <div className="lp">
      <LandingHero />
      <Impact />
      <Channels />
      <Functions />
      <Sectors />
      <Architecture />
      <Voices />
      <Closing />
    </div>
  );
}
