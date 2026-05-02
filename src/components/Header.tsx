import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Imóveis", href: "#imoveis" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4">
      <div className="container mx-auto px-4">
        <div className="surface-elevated neon-ring rounded-2xl px-4 md:px-6 flex items-center justify-between h-20">
        <a href="#home" aria-label="Lúcia Imóvel - Página Inicial">
          <img
            src="https://scontent.fgru6-1.fna.fbcdn.net/v/t39.30808-6/482213310_1234488201644076_774951832791454624_n.jpg?stp=dst-jpg_s565x565_tt6&_nc_cat=108&ccb=1-7&_nc_sid=13d280&_nc_ohc=WrP80TlQnZsQ7kNvwGviBMx&_nc_oc=AdrlBGrVuItzT3oGGdxk7YQIHu1lFuk-wNhqidElAS_aksc5OobjpOwpvymXblCH784vECPEX3fhZnE1irJu00mC&_nc_zt=23&_nc_ht=scontent.fgru6-1.fna&_nc_gid=Gwlvbj0BLAuJdAY9BdETXw&_nc_ss=7a30f&oh=00_AfxrZBfXO-TFRWZtr6iiuOW6e9Cm7xa6Ow5ulkTQh4CXVQ&oe=69C4B8D0"
            alt="Lúcia Imóvel - A Chave é Sua"
            className="h-14 w-14 rounded-full object-cover border-2 border-gold shadow-[0_0_35px_hsla(43,89%,56%,0.25)]"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300 tracking-[0.14em] uppercase"
              aria-label={`Ir para ${link.label}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="gold" size="lg" asChild>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contato via WhatsApp"
            >
              <Phone className="w-4 h-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground p-2 rounded-lg border border-border/80 bg-secondary/40"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden container mx-auto px-4 mt-2"
          >
            <nav className="surface-elevated rounded-2xl px-4 py-6 flex flex-col gap-4" aria-label="Menu mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-body text-sm font-medium text-foreground/80 hover:text-primary transition-colors uppercase tracking-wide py-2"
                  aria-label={`Ir para ${link.label}`}
                >
                  {link.label}
                </a>
              ))}
              <Button variant="gold" asChild className="mt-2">
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" aria-label="Contato via WhatsApp">
                  <Phone className="w-4 h-4" />
                  WhatsApp
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
