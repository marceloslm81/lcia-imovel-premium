import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Danubia e Jessia",
    text: "Um ótimo atendimento e um bom profissionalismo contendo muita transparência e clareza nas transações e passo a passo com o financiamento, me ajudando a realizar o sonho da casa própria!",
  },
  {
    name: "Rayssa Melo",
    text: "Muita eficiência e rapidez no processo de financiamento sempre esclarecendo minhas dúvidas e me dando cada vez mais segurança e confiança em seu trabalho e hoje posso dizer que realizei o sonho da casa própria.",
  },
  {
    name: "Adriana Barros",
    text: "Super indico, pessoa maravilhosa, humana, que ajuda todos a conquistar seu sonho de ter um imóvel próprio! ❤️❤️❤️❤️❤️",
  },
  {
    name: "Karina Benício",
    text: "Recomendo muitooooo… Atendimento humanizado e super competentes.",
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const quoteY = useTransform(scrollYProgress, [0, 1], [130, -130]);

  return (
    <section ref={sectionRef} id="depoimentos" className="py-24 relative overflow-hidden">
      {/* Parallax decorative elements */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [90, -120]) }}
        className="absolute top-16 right-[8%] w-80 h-80 rounded-full bg-primary/[0.08] blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-60, 90]) }}
        className="absolute bottom-10 left-[3%] w-56 h-56 rounded-full bg-primary/[0.1] blur-3xl pointer-events-none"
      />

      {/* Parallax quote mark */}
      <motion.div
        style={{ y: quoteY }}
        className="absolute top-24 left-[12%] pointer-events-none hidden lg:block"
      >
        <Quote className="w-36 h-36 text-primary/[0.1]" />
      </motion.div>
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [110, -90]) }}
        className="absolute bottom-24 right-[10%] pointer-events-none hidden lg:block"
      >
        <Quote className="w-28 h-28 text-primary/[0.1] rotate-180" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            O Que Nossos Clientes{" "}
            <span className="text-gradient-gold">Dizem</span>
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="bg-glass rounded-lg p-8 relative"
            >
              <Quote className="w-8 h-8 text-primary/30 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-foreground/80 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <p className="font-display text-primary font-semibold">{testimonial.name}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
