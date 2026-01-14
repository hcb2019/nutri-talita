import { Container } from "./ui/Container";
import { profileData as mockProfile } from "@/lib/data";
import { getProfile } from "@/sanity/lib/queries";
import { HeroContent } from "./HeroContent";

export async function Hero() {
  const profile = await getProfile().catch(() => null) || mockProfile;

  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          {/* Framer motion components moved to client wrapper if needed, 
              but for simplicity in Server Component, we might lose exit animations 
              or strict client-side hook behavior if direct. 
              Ideally, we pass data to a Client Component. 
           */}
          <HeroContent profile={profile} />

        </div>
      </Container>
      
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sage-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl -z-10" />
    </section>
  );
}
