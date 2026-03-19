import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        nome: '',
        telefone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const mensagem = `Olá, equipa comercial da Etiqueta Angola!%0A%0A` +
            `Gostaria de obter mais informações sobre a 4ª Edição da Imersão Feminina.%0A%0A` +
            `Dados para contacto:%0A` +
            `Nome: ${formData.nome}%0A` +
            `WhatsApp: ${formData.telefone}%0A%0A` +
            `Agradeço desde já pela atenção e fico no aguardo do retorno para dar seguimento à minha inscrição.`;

        const numeroWhatsApp = '244948912167';
        window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagem}`, '_blank');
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

    return (
        <section id="contacto" className="py-24 bg-brand-green relative lg:py-32 overflow-hidden text-white">
            {/* Pagedone-style Background Decor */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                    {/* Left: Contact Info - Pagedone Style */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <motion.span variants={itemVariants} className="text-brand-gold font-black tracking-[0.4em] text-xs uppercase mb-6 block">
                            Canais Oficiais
                        </motion.span>
                        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-8 leading-tight">
                            Estamos aqui para <span className="text-brand-gold italic font-heading lowercase font-normal">ajudar</span>
                        </motion.h2>
                        <motion.p variants={itemVariants} className="text-white/90 text-lg md:text-xl mb-12 leading-relaxed max-w-xl">
                            Tem alguma dúvida sobre a imersão ou precisa de auxílio com a sua inscrição? Nossa equipa concierge está pronta para lhe atender.
                        </motion.p>

                        <div className="space-y-10">
                            {[
                                { icon: <Mail className="text-brand-gold" size={24} />, label: "Email Oficial", value: "info@etiquetangola.com" },
                                { icon: <Phone className="text-brand-gold" size={24} />, label: "WhatsApp Concierge", value: "+244 948 912 167" },
                                { icon: <MapPin className="text-brand-gold" size={24} />, label: "Localização", value: "Patriota, rua 40, casa 483, SPA Light House" }
                            ].map((item, i) => (
                                <motion.div key={i} variants={itemVariants} className="flex items-center gap-6 group">
                                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
                                        <div className="group-hover:text-brand-green transition-colors duration-500">
                                            {item.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-brand-gold font-black text-[10px] uppercase tracking-widest mb-1">{item.label}</p>
                                        <p className="text-white font-bold text-xl">{item.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Formulário de Inscrição */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:w-1/2 w-full"
                    >
                        <div className="bg-white rounded-3xl md:rounded-[48px] p-8 md:p-12 lg:p-16 text-brand-green shadow-2xl relative overflow-hidden group">
                            {/* Inner Decor */}
                            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-green/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-1000" />

                            <div className="relative z-10">
                                <div className="mb-12">
                                    <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">Formulário de Inscrição</h3>
                                    <p className="text-brand-green/60 font-medium mb-8">
                                        Preencha seus dados para reservar sua vaga na 4ª Edição da Imersão Feminina.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-black text-brand-green/70 mb-2 uppercase tracking-wider">
                                            Nome Completo <span className="text-brand-gold">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="nome"
                                            value={formData.nome}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-brand-green/20 focus:border-brand-gold focus:outline-none transition-colors bg-brand-green/5 text-brand-green placeholder:text-brand-green/30"
                                            placeholder="Seu nome completo"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-black text-brand-green/70 mb-2 uppercase tracking-wider">
                                            Telefone / WhatsApp <span className="text-brand-gold">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            name="telefone"
                                            value={formData.telefone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-brand-green/20 focus:border-brand-gold focus:outline-none transition-colors bg-brand-green/5 text-brand-green placeholder:text-brand-green/30"
                                            placeholder="+244 900 000 000"
                                        />
                                    </div>

                                    {/* Botão de Inscrição Premium e Chamativo */}
                                    <motion.button
                                        type="submit"
                                        whileHover={{
                                            scale: 1.05,
                                            boxShadow: "0 0 40px rgba(34, 57, 56, 0.7)",
                                            y: -4
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                        animate={{
                                            boxShadow: ["0 0 0 0 rgba(34,57,56,0.4), 0 4px 20px rgba(34,57,56,0.2)", "0 0 0 10px rgba(34,57,56,0), 0 4px 30px rgba(34,57,56,0.35)", "0 0 0 0 rgba(34,57,56,0.4), 0 4px 20px rgba(34,57,56,0.2)"],
                                            scale: [1, 1.03, 1]
                                        }}
                                        transition={{
                                            boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                                            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                                        }}
                                        className="w-full mt-10 py-6 font-black tracking-[0.3em] uppercase rounded-2xl transition-colors duration-300 flex items-center justify-center gap-4 group/btn relative overflow-hidden shadow-[0_20px_40px_rgba(34,57,56,0.3)]"
                                        style={{ backgroundColor: '#FFD055', color: '#223938' }}
                                    >
                                        <motion.span
                                            initial={{ x: "-100%" }}
                                            whileHover={{ x: "100%" }}
                                            transition={{ duration: 0.8, ease: "easeInOut" }}
                                            className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent skew-x-12"
                                        />

                                        <Send size={22} className="text-brand-green group-hover/btn:translate-x-2 group-hover/btn:-translate-y-2 transition-transform duration-500" />
                                        <span className="relative z-10 text-lg font-black text-brand-green">Garantir minha vaga agora</span>
                                        <Sparkles size={20} className="text-brand-green group-hover/btn:rotate-12 group-hover/btn:scale-150 transition-transform duration-500" />

                                        {/* Efeito de brilho pulsante interno */}
                                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl rounded-full" />
                                    </motion.button>

                                    <p className="text-center text-xs text-brand-green/60 mt-6">
                                        Ao enviar, você será redirecionado para o WhatsApp.
                                        <br />
                                        <span className="text-brand-gold font-bold">Entraremos em contacto em até 24h</span>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;