import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, ShieldCheck, Copy, Check } from 'lucide-react';

const Registration = () => {
    const [copied, setCopied] = useState(false);
    const iban = "AO06 0040 0000 4433 0704 1011 8";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(iban);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const scrollToInscricao = (e) => {
        e.preventDefault();
        const element = document.querySelector('#contacto');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="inscricao" className="py-24 bg-brand-green/5 relative lg:py-32 overflow-hidden">
            {/* Pagedone-style Background Decor */}
            <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* Left: Content & Policies - Pagedone Split Pattern */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <motion.span variants={itemVariants} className="text-brand-green font-black tracking-[0.4em] text-xs uppercase mb-6 block">
                            Inscrição Antecipada e Limitada
                        </motion.span>
                        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-black text-brand-green mb-8 leading-tight">
                            Garanta já o seu <span className="text-brand-green italic font-heading lowercase font-normal">Lugar</span>
                        </motion.h2>
                        <motion.p variants={itemVariants} className="text-brand-green/85 text-lg md:text-xl mb-12 leading-relaxed">
                            A 4ª Edição terá lotação esgotada rapidamente. As vagas são estritamente limitadas e não haverá excepções. Tome a decisão que vai elevar o seu patamar de vida hoje.
                        </motion.p>

                        <motion.div variants={itemVariants} className="space-y-10 border-t border-brand-green/10 pt-12">
                            <div className="flex gap-6">
                                <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                                    <CreditCard className="text-brand-gold" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-brand-green mb-2 uppercase tracking-wide">Métodos de Pagamento</h3>
                                    <p className="text-brand-green/60 text-sm leading-relaxed mb-4">
                                        Transferência bancária ou referência Multicaixa. A reserva definitiva ocorre após a validação do comprovativo por nossa equipa.
                                    </p>
                                    <div className="bg-brand-green/10 p-4 rounded-2xl space-y-2 border border-brand-green/10">
                                        <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                                            <span className="text-brand-green/60">Nome:</span>
                                            <span className="text-brand-green">ANA JUREMA ARCANJO SU, LDA</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                                            <span className="text-brand-green/60">Banco:</span>
                                            <span className="text-brand-green">BANCO BAI</span>
                                        </div>
                                        <div className="flex flex-col gap-1 text-xs font-bold uppercase tracking-tight pt-2 border-t border-brand-green/10 text-center relative group/iban">
                                            <span className="text-brand-green/60 text-[10px]">IBAN:</span>
                                            <div className="flex items-center justify-center gap-4">
                                                <span className="text-brand-green text-sm">{iban}</span>
                                                <button
                                                    onClick={copyToClipboard}
                                                    className="p-1.5 rounded-md bg-brand-green/5 hover:bg-brand-gold transition-all duration-300 group/copy"
                                                    title="Copiar IBAN"
                                                >
                                                    {copied ? (
                                                        <Check size={14} className="text-brand-gold group-hover/copy:text-brand-green" />
                                                    ) : (
                                                        <Copy size={14} className="text-brand-green/40 group-hover/copy:text-brand-green" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center shrink-0">
                                    <ShieldCheck className="text-brand-green" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-brand-green mb-2 uppercase tracking-wide">Política de Cancelamento</h3>
                                    <p className="text-brand-green/60 text-sm leading-relaxed">
                                        Solicitações de reembolso com até 8 dias de antecedência: devolução de 50% do valor pago. Solicitações com menos de 7 dias de antecedência: não há direito a reembolso.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Inscrição CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:w-1/2 w-full"
                    >
                        <div className="bg-brand-green rounded-3xl md:rounded-[48px] p-6 md:p-12 lg:p-16 shadow-[0_40px_80px_rgba(34,57,56,0.3)] relative overflow-hidden group">
                            {/* Decorative Inner elements typical of Pagedone */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-[200px] pointer-events-none transition-colors group-hover:bg-white/10" />

                            <div className="relative z-10">
                                <span className="inline-block px-4 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-black tracking-widest uppercase mb-8 border border-brand-gold/30">
                                    Pacotes Imersão - 4ª Edição
                                </span>

                                <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter text-white">
                                    Experiência Completa
                                </h3>

                                <div className="space-y-4 mb-10">
                                    {[
                                        "Brunch executivo",
                                        "Voucher SPA",
                                        "Checklist para receber bem",
                                        'Mentoria \u201cHumanização na base do Sucesso\u201d',
                                        'Workshop \u201cA jornada de transformação com leveza\u201d',
                                        "Brindes"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                                            <span className="text-white font-medium">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-4 mb-10 pb-8 border-b border-white/10">
                                    <div className="flex items-baseline gap-3 flex-wrap">
                                        <span className="text-3xl font-black text-brand-gold">Kz 110.000</span>
                                        <span className="text-white/90 text-sm font-bold uppercase tracking-widest">por pessoa</span>
                                    </div>
                                    <div className="flex items-baseline gap-3 flex-wrap">
                                        <span className="text-2xl font-black text-white">Kz 80.000</span>
                                        <span className="text-white/90 text-sm font-bold uppercase tracking-widest">por pessoa (grupo de duas)</span>
                                    </div>
                                </div>

                                <div className="mb-10">
                                    <p className="text-brand-gold font-bold mb-2">Aviso: As inscrições encerram a qualquer momento assim que a lotação for atingida.</p>
                                    <p className="text-white text-xs">Vagas super limitadas para garantir uma experiência diferenciada.</p>
                                </div>

                                <a
                                    href="#contacto"
                                    onClick={scrollToInscricao}
                                    className="btn-pulse-gold w-full flex items-center justify-center gap-4 py-6 font-black tracking-[0.2em] rounded-2xl transition-all duration-500 shadow-xl uppercase group cursor-pointer"
                                    style={{ backgroundColor: '#FFF', color: '#223938' }}
                                >
                                    <span className="text-center">Quero Garantir a Minha Vaga</span>
                                </a>
                                <p className="text-center text-xs mt-6 text-white/60 font-bold uppercase tracking-widest">
                                    Preencha o formulário e garanta sua vaga
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Registration;