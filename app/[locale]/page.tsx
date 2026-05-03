import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { AIAssistantSection } from "@/components/landing/ai-assistant-section";
import { TestSetsSection } from "@/components/landing/test-sets-section";
import { SkillsSection } from "@/components/landing/skills-section";
import { InterfaceSection } from "@/components/landing/interface-section";
import { AIPracticeSection } from "@/components/landing/ai-practice-section";
import { TestLibrarySection } from "@/components/landing/test-library-section";
import { AnswerSection } from "@/components/landing/answer-section";
import { PracticeModesSection } from "@/components/landing/practice-modes-section";
import { AIGradingSection } from "@/components/landing/ai-grading-section";
import { WhyChooseSection } from "@/components/landing/why-choose-section";
import { BenefitsGridSection } from "@/components/landing/benefits-grid-section";
import { FAQSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />

      <HeroSection />

      <PracticeModesSection />

      <TestSetsSection />

      <AIGradingSection />

      <AIAssistantSection />

      <SkillsSection />

      <InterfaceSection />

      <AIPracticeSection />

      <TestLibrarySection />

      <AnswerSection />

      <WhyChooseSection />

      <BenefitsGridSection />

      <FAQSection />

      <Footer />
    </main>
  );
}
