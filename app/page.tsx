import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Comparison } from "@/components/comparison";
import { Features } from "@/components/features";
import { Steps } from "@/components/steps";
import { Compatibility } from "@/components/compatibility";
import { NoLockin } from "@/components/no-lockin";
import { WalineExample } from "@/components/waline-example";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Comparison />
        <Features />
        <Steps />
        <Compatibility />
        <NoLockin />
        <WalineExample />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
