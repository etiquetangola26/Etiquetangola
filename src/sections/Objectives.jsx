import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Lightbulb, Heart } from 'lucide-react';

const Objectives = () => {
    const goals = [
        {
            icon: <Lightbulb className="text-brand-gold" size={32} />,
            title: "Desbloqueio de Crenças",
            description: "Elimine padrões de autossabotagem e assuma uma postura inabalável perante desafios de alto nível."
        },
        {
            icon: <TrendingUp className="text-brand-gold" size={32} />,
            title: "Posicionamento Premium",
            description: "Aprenda a comunicar o seu verdadeiro valor, cobrando o que merece e atraindo os clientes certos."
        },
        {
            icon: <Target className="text-brand-gold" size={32} />,
            title: "Networking 5 Estrelas",
            description: "Aceda a uma rede de contactos estratégica com mulheres decisoras prontas para fechar parcerias de alto impacto."
        },
        {
            icon: <Heart className="text-brand-gold" size={32} />,
            title: "Magnetismo Singular",
            description: "Construa uma imagem pessoal irresistível e magnética que fala por si antes mesmo de abrir a boca."
        }
    ];

    return (
        <section className="py-24 bg-brand-green text-white relative lg:py-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl -mr-40 -mt-40 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl -ml-40 -mb-40 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block px-4 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-black tracking-widest uppercase mb-6 border border-brand-gold/30"
                    >
                        O QUE VAI ALCANÇAR
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight mb-8"
                    >
                        Resultados <span className="text-brand-gold italic font-heading lowercase font-normal block md:inline">imediatos e duradouros</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        className="text-white/90 text-lg md:text-xl leading-relaxed"
                    >
                        Sairá com clareza absoluta, um plano de acção estratégico e prático para transformar a sua vida, atrair oportunidades de alto valor e liderar com autoridade e presença em qualquer ambiente.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-6 w-full">
                    {goals.map((goal, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="p-5 lg:p-6 rounded-3xl border-2 border-brand-gold/30 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-brand-gold hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,208,85,0.3)] group relative h-full flex flex-col items-center text-center"
                        >
                            {/* Card Accent */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-bl-[100px] pointer-events-none group-hover:bg-brand-gold/20 transition-colors" />

                            <div className="w-16 h-16 rounded-2xl bg-brand-gold/20 flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                                {goal.icon}
                            </div>
                            <h3 className="text-[16px] xl:text-lg font-black mb-3 flex items-center justify-center gap-2 text-white group-hover:text-brand-gold transition-colors leading-tight">
                                {goal.title}
                            </h3>
                            <p className="text-white/85 leading-relaxed text-sm group-hover:text-white transition-colors grow">
                                {goal.description}
                            </p>

                            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border-2 border-brand-gold/60 blur-[1px]" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Objectives;