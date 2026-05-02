import { MapPin, Clock, Facebook } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Imóveis", href: "#imoveis" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-border/70 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-12 right-[12%] h-64 w-64 rounded-full bg-primary/15 blur-[100px]" />
        <div className="absolute bottom-0 left-[5%] h-56 w-56 rounded-full bg-violet-500/15 blur-[100px]" />
      </div>
      <div className="container mx-auto px-4">
        <div className="surface-elevated rounded-3xl p-8 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-gradient-gold mb-4">Lúcia Imóvel</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              A Chave é Sua. Sua imobiliária premium em São Paulo.
            </p>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da Lúcia Imóvel"
              className="inline-flex items-center gap-2 mt-4 text-muted-foreground hover:text-primary transition-colors"
            >
              <Facebook className="w-5 h-5" />
              <span className="font-body text-sm">Facebook</span>
            </a>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Navegação</h3>
            <nav aria-label="Menu do rodapé">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                        className="font-body text-sm text-muted-foreground hover:text-primary transition-colors tracking-wide"
                      aria-label={`Ir para ${link.label}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Address & Hours */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Endereço e Horários</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-1 text-primary shrink-0" />
                <p className="font-body text-sm">Av. Pires do Rio, 2758 - Jardim Norma, São Paulo - SP, 08041-000</p>
              </div>
              <div className="flex items-start gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 mt-1 text-primary shrink-0" />
                <div className="font-body text-sm space-y-1">
                  <p>Seg-Sex: 09:00 - 17:00</p>
                  <p>Sábado: 09:00 - 13:00</p>
                  <p>Domingo: Fechado</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Localização</h3>
            <div className="rounded-2xl overflow-hidden border border-border aspect-square">
              <iframe
                title="Localização Lúcia Imóvel"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.4!2d-46.4728!3d-23.5756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce6700f06ed28d%3A0x0!2sAv.+Pires+do+Rio%2C+2758+-+Jardim+Norma%2C+S%C3%A3o+Paulo+-+SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Mapa da localização da Lúcia Imóvel"
              />
            </div>
          </div>
          </div>
          <div className="gold-divider w-full mb-6" />
          <p className="font-body text-sm text-muted-foreground text-center">
            © 2026 Lúcia Imóvel. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
