import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/marketing/Hero";
import { SocialProof } from "@/components/marketing/SocialProof";
import { Features } from "@/components/marketing/Features";
import { RoiCalculator } from "@/components/marketing/RoiCalculator";
import { VideoTestimonials } from "@/components/marketing/VideoTestimonials";
import { FAQ } from "@/components/marketing/FAQ";
import { CTA } from "@/components/marketing/CTA";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-sans bg-background" id="root">
      <Header />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <Features />
        <RoiCalculator />
        <VideoTestimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
