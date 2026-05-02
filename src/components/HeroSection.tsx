import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-property.jpg";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const prefersReducedMotion = useReducedMotion();
  const yRaw = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const y = useSpring(yRaw, {
    stiffness: 70,
    damping: 24,
    mass: 0.6,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background image - parallax */}
      <motion.div
        className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
        style={{ y: prefersReducedMotion ? 0 : y }}
      >
        <img
          src={heroImage}
          alt="Mansão de luxo com piscina ao entardecer"
          className="w-full h-full object-cover scale-120 transform-gpu"
        />
        <div className="absolute inset-0 bg-background/78 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/62 to-background/35" />
      </motion.div>

      {/* Content fades on scroll */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity }}></motion.div>

      {/* Gold accent lines */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-body text-primary uppercase tracking-[0.3em] text-sm mb-6"
        >
          Grupo Lúcia Imóveis
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-tight max-w-5xl mx-auto mb-8"
        >
          Lúcia Imóvel: A Melhor Imobiliária de São Paulo para{" "}
          <span className="text-gradient-gold">Realizar Seu Sonho</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Quer comprar ou vender um imóvel? Você veio ao lugar certo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button variant="gold" size="lg" asChild className="text-base px-10 py-6 rounded-full">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fale Conosco no WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              Fale Conosco no WhatsApp
            </a>
          </Button>
        </motion.div>

        {/* Decorative gold diamond */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <div className="w-3 h-3 rotate-45 bg-primary/40" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
