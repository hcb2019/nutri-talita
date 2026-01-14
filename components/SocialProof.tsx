"use client";

import { Dna, Leaf, Dumbbell } from "lucide-react";
import { Container } from "./ui/Container";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Dna,
    title: "Ciência",
    description: "Protocolos baseados em evidências atualizadas.",
  },
  {
    icon: Leaf,
    title: "Natureza",
    description: "Fitoterapia para equilíbrio natural do corpo.",
  },
  {
    icon: Dumbbell,
    title: "Performance",
    description: "Estratégias para resultados esportivos reais.",
  },
];

export function SocialProof() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-off-white hover:bg-sage-500/5 transition-colors"
            >
              <div className="h-14 w-14 flex items-center justify-center rounded-full bg-navy-900/5 text-navy-900 mb-4">
                <pillar.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-serif font-medium text-navy-900 mb-2">
                {pillar.title}
              </h3>
              <p className="text-gray-600 text-sm max-w-xs">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
