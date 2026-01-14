"use client";

import { Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import Image from "next/image";

import { Profile } from "@/types";

interface HeroContentProps {
  profile: Profile;
}

export function HeroContent({ profile }: HeroContentProps) {
  const instagramUrl = profile?.instagram || "https://www.instagram.com/nutricionistatalitasilva?igsh=MXI3MW54bm01ZnZqYw==";

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center lg:text-left z-10"
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-sage-600 uppercase bg-sage-500/10 rounded-full">
          {profile?.title || "Nutricionista"} | {profile?.crn || "CRN"}
        </span>
        <h1 className="text-4xl lg:text-6xl font-serif font-medium text-navy-900 leading-tight mb-6">
          Saúde com Base em <br className="hidden lg:block" />
          <span className="text-sage-600 italic">Ciência</span> e Humanização.
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
          {profile?.bio || "Descrição breve sobre o profissional."}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <Button onClick={() => window.open(instagramUrl, '_blank')}>
            Me siga no Instagram
            <Instagram className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={() => document.getElementById('coupons')?.scrollIntoView({ behavior: 'smooth' })}>
            Ver Parceiros
          </Button>
        </div>
      </motion.div>

      {/* Image / Visual */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex-1 relative w-full max-w-md lg:max-w-full"
      >
        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-2xl">
          <Image 
            src="/talita-hero.png" 
            alt="Dra. Talita Sorrindo" 
            fill 
            className="object-cover object-top"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          
          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Floating Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute -bottom-6 -left-6 lg:bottom-10 lg:-left-10 bg-white p-4 rounded-xl shadow-xl max-w-[200px]"
        >
          <p className="text-sm font-serif text-navy-900 italic">
            &quot;A nutrição transforma de dentro para fora.&quot;
          </p>
        </motion.div>
      </motion.div>
    </>
  );
}


