import CallOut from "@/components/sections/CallOut";
import FlashSale from "@/components/sections/FlashSale";
import Hero from "@/components/sections/Hero";
import Navigation from "@/components/layout/Navigation";
import Stores from "@/components/sections/Stores";
import ToDay from "@/components/sections/ToDay";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <div className="bg-slate-50 text-slate-900">
        <Navigation />
        <Hero />
        <FlashSale />
        <ToDay />
        <Stores />
        <CallOut />
      </div>

      <footer className="bg-slate-950 text-slate-300">
        <Footer />
      </footer>
    </>
  );
}
