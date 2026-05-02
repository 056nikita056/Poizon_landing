import {
  AdditionalServices,
  Benefits,
  BotCalculator,
  DeliverySection,
  FAQ,
  FinalCTA,
  Footer,
  Header,
  HeroSection,
  HowToOrder,
  LegitCheck,
  PopularBrands,
  Reviews,
  WhatIsPoizon,
} from "@/sections/landing";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "#080808",
        fontFamily: "'Inter', sans-serif",
        overflowX: "hidden",
      }}
    >
      <Header />
      <HeroSection />
      <WhatIsPoizon />
      <Benefits />
      <HowToOrder />
      <PopularBrands />
      <LegitCheck />
      <DeliverySection />
      <BotCalculator />
      <Reviews />
      <FAQ />
      <AdditionalServices />
      <FinalCTA />
      <Footer />
    </div>
  );
}
