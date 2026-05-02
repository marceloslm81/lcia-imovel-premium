import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, Send } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Olá! Meu nome é ${formData.name}. ${formData.message}`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contato" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-8 left-[8%] h-64 w-64 rounded-full bg-primary/20 blur-[90px]" />
        <div className="absolute bottom-0 right-[5%] h-72 w-72 rounded-full bg-cyan-400/15 blur-[100px]" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Tem Dúvidas?{" "}
            <span className="text-gradient-gold">Entre em Contato</span> Conosco!
          </h2>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 surface-elevated rounded-2xl p-8 md:p-10"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold mb-6">Informações de Contato</h3>
              <div className="space-y-5">
                <a href="tel:+5511999999999" className="flex items-center gap-4 text-foreground/85 hover:text-primary transition-colors group" aria-label="Ligar para (11) 97648-9213">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-body">(11) 99999-9999</span>
                </a>
                <a href="mailto:achaveesualucia@gmail.com" className="flex items-center gap-4 text-foreground/85 hover:text-primary transition-colors group" aria-label="Enviar email">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-body">achaveesualucia@gmail.com</span>
                </a>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-foreground/85 hover:text-primary transition-colors group" aria-label="Contato via WhatsApp">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <MessageCircle className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-body">(11) 99999-9999</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="surface-elevated rounded-2xl p-8 md:p-10 space-y-5 neon-ring">
              <div>
                <label htmlFor="name" className="font-body text-sm text-muted-foreground mb-2 block">Nome</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-input/80 border border-border rounded-xl px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  aria-label="Seu nome"
                />
              </div>
              <div>
                <label htmlFor="email" className="font-body text-sm text-muted-foreground mb-2 block">E-mail</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-input/80 border border-border rounded-xl px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  aria-label="Seu e-mail"
                />
              </div>
              <div>
                <label htmlFor="phone" className="font-body text-sm text-muted-foreground mb-2 block">Telefone</label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-input/80 border border-border rounded-xl px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  aria-label="Seu telefone"
                />
              </div>
              <div>
                <label htmlFor="message" className="font-body text-sm text-muted-foreground mb-2 block">Mensagem</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-input/80 border border-border rounded-xl px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                  aria-label="Sua mensagem"
                />
              </div>
              <Button variant="gold" type="submit" className="w-full py-6 rounded-full text-base">
                <Send className="w-4 h-4" />
                Enviar Mensagem
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
