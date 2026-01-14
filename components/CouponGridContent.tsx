"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import { Container } from "./ui/Container";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";

import { Coupon } from "@/types";

interface CouponGridProps {
  coupons: Coupon[];
}

export function CouponGridContent({ coupons }: CouponGridProps) {
  return (
    <section id="coupons" className="py-24 relative overflow-hidden">
        {/* Background gradient blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-tr from-sage-50/50 via-off-white to-blue-50/30 -z-10 rounded-full blur-3xl pointer-events-none" />

      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif text-navy-900 mb-4">
            Curadoria & Benefícios
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Marcas que confio e indico com descontos exclusivos para meus pacientes e seguidores.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {coupons.map((coupon, index) => (
            <CouponCard key={coupon._id || coupon.id} coupon={coupon} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function CouponCard({ coupon, index }: { coupon: Coupon; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={clsx(
        "relative flex flex-col group overflow-hidden rounded-3xl p-6 transition-all hover:shadow-xl hover:-translate-y-1",
        "bg-white/60 backdrop-blur-md border border-white/50 shadow-sm h-full"
      )}
    >
      <div className="flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className={clsx("w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-navy-900 shrink-0", coupon.color || "bg-gray-100")}>
            {coupon.brand?.[0]}
          </div>
          {coupon.discount && (
             <span className="bg-sage-100 text-sage-800 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
               {coupon.discount}
             </span>
          )}
        </div>
        
        <h3 className="text-xl font-serif font-bold text-navy-900 mb-2">{coupon.brand}</h3>
        <p className="text-sm text-gray-500 mb-6 line-clamp-3">{coupon.description}</p>
      </div>

      <div className="flex flex-col gap-3 w-full mt-auto">
        <div 
          onClick={handleCopy}
          className="cursor-pointer bg-navy-50/50 border border-navy-100 rounded-xl p-3 flex items-center justify-between group-hover:border-navy-200 transition-colors"
        >
          <div className="flex flex-col overflow-hidden">
            <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Cupom</span>
            <span className="font-mono font-medium text-navy-900 truncate pr-2">{coupon.code}</span>
          </div>
          <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center shadow-sm text-navy-900 shrink-0">
             <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Check className="h-4 w-4 text-green-500" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Copy className="h-4 w-4" />
                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>

        {coupon.link && (
            <a 
              href={coupon.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-navy-900 text-white text-sm font-medium py-3 rounded-xl hover:bg-navy-800 transition-colors"
            >
              Ir para Loja
              <ExternalLink className="h-3 w-3" />
            </a>
        )}
      </div>
    </motion.div>
  );
}
