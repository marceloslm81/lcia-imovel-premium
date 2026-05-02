import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import ctaBg from "@/assets/cta-bg.jpg";

const CTASection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-35%", "35%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [60, -40]);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Parallax background image */}
      <motion.div className="absolute inset-0 -top-44 -bottom-44" style={{ y: bgY }}>
        <img
          src={ctaBg}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover scale-125"
        />
        {/* Black smoke layers */}
        <div className="absolute -top-20 left-[-12%] w-[56%] h-[58%] rounded-full bg-black/42 blur-[90px]" />
        <div className="absolute top-[28%] right-[-10%] w-[52%] h-[54%] rounded-full bg-black/36 blur-[100px]" />
        <div className="absolute -bottom-16 left-[18%] w-[60%] h-[46%] rounded-full bg-black/34 blur-[110px]" />
        <div className="absolute inset-0 bg-background/84" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/100 via-background/45 to-background/100" />
      </motion.div>

      {/* Parallax gold accent line */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [50, -50]) }}
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/55 to-transparent"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-45, 45]) }}
        className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/55 to-transparent"
      />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div style={{ y: contentY }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl md:text-5xl font-bold mb-6"
          >
            Agende Sua Visita e Encontre o{" "}
            <span className="text-gradient-gold">Imóvel Perfeito</span>!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-body text-lg text-muted-foreground max-w-3xl mx-auto mb-10"
          >
            Temos as melhores opções de imóveis para compra ou locação em diversas regiões de São Paulo e Litoral,
            contando com parceria com as construtoras mais sofisticadas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button variant="gold" size="lg" asChild className="text-base px-10 py-6 rounded-full">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fale Conosco no WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
                Fale Conosco
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
