import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const properties = [
  {
    image: "https://scontent.fgru6-1.fna.fbcdn.net/v/t39.30808-6/485796067_1243107414115488_1452805284370069319_n.jpg?stp=c0.99.1203.1203a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=a934a8&_nc_ohc=N9KpRK5In9QQ7kNvwElI1ZD&_nc_oc=AdrfY-Wd7HUckvNlXcY5Tsg2hBTObWWhsP3jSJlUOQQV4YYoq2vx5nxspIpVm056hC4BO-fdKrAt8FRIonnybcuC&_nc_zt=23&_nc_ht=scontent.fgru6-1.fna&_nc_gid=xz5agHHSnenewpKosQwXGQ&_nc_ss=7a30f&oh=00_AfwYCl4CKYW0k1WHWQElOdoVb0Out6xXHUrMXAtYK0Oqdg&oe=69C49664",
    title: "Apartamento Premium",
    location: "São Paulo - SP",
  },
  {
    image: "https://scontent.fgru6-1.fna.fbcdn.net/v/t39.30808-6/486176765_1243924250700471_5828474833605624669_n.jpg?stp=c104.0.621.621a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=5df8b4&_nc_ohc=CWE1IQ2p_lsQ7kNvwFSs2vF&_nc_oc=Adr2jPduV_PdVdYAQRyllwfc64PJfqU-gXNEt6aFlTksRtN0kxYr89H-bpyMZ5o4Tqa77TgJuDmR16oCySrKqSuj&_nc_zt=23&_nc_ht=scontent.fgru6-1.fna&_nc_gid=_ncPwoQXAAvg4kZfKBY1XA&_nc_ss=7a30f&oh=00_Afw14oXrz56V_cuhw3jnM4k8sULhKBIG3oaC8zKMo4XisQ&oe=69C48B05",
    title: "Casa Espaçosa",
    location: "Litoral Paulista",
  },
  {
    image: "https://scontent.fgru6-1.fna.fbcdn.net/v/t39.30808-6/468405114_18270131629300267_7821121826370638620_n.jpg?stp=c0.106.1294.1294a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=a934a8&_nc_ohc=3pnRSHKRHAQQ7kNvwEEN-ye&_nc_oc=Adq8dDpVXO7pAGvzlMUxgS0gxmlClB4Jk16G3TXbrldo75jvzR0irJhRBwicYRxIBrAxEER_KKK9cZYgrBcl6Oj7&_nc_zt=23&_nc_ht=scontent.fgru6-1.fna&_nc_gid=BPRr7gmrF16Lr3T0cWIU2Q&_nc_ss=7a30f&oh=00_Afy0taLXFo9jwr47t4d8PoY7UGBmYTU4e5XHD4okZIUPCg&oe=69C4BC5C",
    title: "Residência Moderna",
    location: "São Paulo - SP",
  },
  {
    image: "https://scontent.fgru6-1.fna.fbcdn.net/v/t39.30808-6/486096673_1243924494033780_588982679629688919_n.jpg?stp=c0.185.828.828a_dst-jpg_s206x206_tt6&_nc_cat=105&ccb=1-7&_nc_sid=5df8b4&_nc_ohc=o2-r5hJZDd0Q7kNvwGND1HN&_nc_oc=AdqrPZEojWXpg3Cfloy3XXiXNj1BSncSepRuTEBk5c3BI65dE4HlBWZ8bP11Ss28M7bY9mPi7KK6_iBKk8J7whjg&_nc_zt=23&_nc_ht=scontent.fgru6-1.fna&_nc_gid=XBJE9qU7_LbGH5byGoN-tA&_nc_ss=7a30f&oh=00_AfzIp94B-T9ORGOTrkYTDKRXi2bzX1G73xK1FIKL2WbXIw&oe=69C48B1C",
    title: "Cobertura de Luxo",
    location: "São Paulo - SP",
  },
  {
    image: "https://scontent.fgru6-1.fna.fbcdn.net/v/t39.30808-6/484580831_1240710121021884_6179950491652819930_n.jpg?stp=c120.0.720.720a_dst-jpg_s206x206_tt6&_nc_cat=102&ccb=1-7&_nc_sid=a934a8&_nc_ohc=2HdV9LlWwSQQ7kNvwF5P55A&_nc_oc=AdrmkrKcahhnV9zHveUjRpfna7reY61kvGHTDfLOQmt9bY0duul16PbyZ8bP11Ss28M7bY9mPi7KK6_iBKk8J7whjg&_nc_zt=23&_nc_ht=scontent.fgru6-1.fna&_nc_gid=1E7rFNZcdS1qYXdI3bbYnQ&_nc_ss=7a30f&oh=00_Afyj-A0RpKcDZlipJkmtGJebHyfQJknnXzNNL5l7TkL_Fw&oe=69C4C0E5",
    title: "Imóvel Leilão Caixa",
    location: "São Paulo - SP",
  },
];

const PropertyGallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "30%"]);

  return (
    <section ref={sectionRef} id="imoveis" className="py-24 relative overflow-hidden">
      {/* Parallax background gradient */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-28 -bottom-28 bg-secondary/65"
      />

      {/* Parallax floating orb */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [110, -130]) }}
        className="absolute top-1/4 left-[5%] w-80 h-80 rounded-full bg-primary/[0.1] blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Nossas Opções de{" "}
            <span className="text-gradient-gold">Imóveis</span>
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group relative rounded-lg overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={property.image}
                  alt={`${property.title} - ${property.location}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold mb-1">{property.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{property.location}</p>
              </div>
              <div className="absolute top-3 right-3 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-body font-semibold uppercase tracking-wider">
                Destaque
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGallery;
