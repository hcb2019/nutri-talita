import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { CouponGrid } from "@/components/CouponGrid";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-off-white selection:bg-sage-200">
      <Hero />
      <SocialProof />
      <CouponGrid />
      <Footer />
    </main>
  );
}
