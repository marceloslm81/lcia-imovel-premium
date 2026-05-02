import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Clock, Users, TrendingDown } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Comprometimento Total",
    description: "N.º 1: Temos total comprometimento com os clientes.",
  },
  {
    icon: Clock,
    title: "Experiência Comprovada",
    description: "+ de 7 Anos de experiência imobiliária.",
  },
  {
    icon: Users,
    title: "Profissionais Credenciados",
    description: "2 Corretores de imóveis credenciados.",
  },
  {
    icon: TrendingDown,
    title: "Oportunidades Únicas",
    description: "Imóvel Caixa: Imóveis de leilão com até 80% de desconto em cima do valor de avaliação.",
  },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Floating gold lines parallax
  const lineY1 = useTransform(scrollYProgress, [0, 1], [160, -160]);
  const lineY2 = useTransform(scrollYProgress, [0, 1], [130, -190]);
  const titleY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={sectionRef} id="sobre" className="py-24 relative overflow-hidden">
      {/* Parallax decorative gold lines */}
      <motion.div
        style={{ y: lineY1 }}
        className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent"
      />
      <motion.div
        style={{ y: lineY2 }}
        className="absolute bottom-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
      />

      {/* Parallax floating gold orbs */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [90, -140]) }}
        className="absolute top-32 right-[10%] w-72 h-72 rounded-full bg-primary/[0.08] blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-70, 100]) }}
        className="absolute bottom-32 left-[5%] w-56 h-56 rounded-full bg-primary/[0.1] blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Por Que Escolher a{" "}
            <span className="text-gradient-gold">Lúcia Imóvel</span>?
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-glass rounded-lg p-8 text-center group hover:border-primary/30 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-500">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
