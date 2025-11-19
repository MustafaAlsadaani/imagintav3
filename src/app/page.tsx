import VintageModernHero from "@/components/hero/VintageModernHero";
import PromoBlock from "@/components/blocks/PromoBlock";
import ServicesTabsBlock from "@/components/blocks/ServicesTabsBlock";
import TheOfferBlock from "@/components/blocks/TheOfferBlock";
import ServicesGridBlock from "@/components/blocks/ServicesGridBlock";
import OnboardingRoadmapBlock from "@/components/blocks/OnboardingRoadmapBlock";
import PlatformAllianceBlock from "@/components/blocks/PlatformAllianceBlock";
import PeaceOfMindBlock from "@/components/blocks/PeaceOfMindBlock";
import FounderMessageBlock from "@/components/blocks/FounderMessageBlock";
import CTABlock from "@/components/blocks/CTABlock";

export default function Home() {
  return (
    <main>
      <VintageModernHero />
      <PromoBlock />
      <ServicesTabsBlock />
      <TheOfferBlock />
      <ServicesGridBlock />
      <OnboardingRoadmapBlock />
      <PlatformAllianceBlock />
      <PeaceOfMindBlock />
      <FounderMessageBlock />
      <CTABlock />
    </main>
  );
}
