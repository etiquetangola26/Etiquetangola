import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Handshake, Target, Crown } from 'lucide-react';

const Impact = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const vantagens = [
        {
            icon: <Eye size={28} />,
            title: "Visibilidade Qualificada",
            description: "Exposição institucional de alto nível junto de um público feminino influente e decisor."
        },
        {
            icon: <Handshake size={28} />,
            title: "Valores de Liderança",
            description: "Associação directa a valores de transformação, liderança e desenvolvimento humano."
        },
        {
            icon: <Target size={28} />,
            title: "Acesso Directo",
            description: "Contacto directo com um público activo, com poder de decisão e de compra."
        },
        {
            icon: <Crown size={28} />,
            title: "Posicionamento Premium",
            description: "Integração da marca num ambiente de luxo, sofisticação e curadoria estética."
        }
    ];

    return (
        <section className="py-24 bg-brand-green text-white relative lg:py-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] -ml-64 -mt-64 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] -mr-64 -mb-64 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                {/* Layout: Texto à esquerda, Cards à direita */}
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

                    {/* Esquerda: Texto */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="lg:w-2/5 shrink-0"
                    >
                        <motion.p variants={itemVariants} className="text-brand-gold text-lg font-body leading-relaxed mb-5">
                            PATROCÍNIOS EXCLUSIVOS
                        </motion.p>
                        <motion.h2 variants={itemVariants} className="text-2xl md:text-5xl lg:text-5xl font-black text-white leading-tight mb-6">
                            Acesso ao <span className="text-brand-gold italic font-heading lowercase font-normal">topo 1%</span>
                        </motion.h2>
                        <motion.p variants={itemVariants} className="text-white/85 text-lg leading-relaxed">
                            Coloque a sua marca em contacto directo com as maiores líderes, empresárias e decisoras de Angola num ambiente de extrema confiança e altíssima conversão.
                        </motion.p>
                    </motion.div>

                    {/* Direita: Cards em linha única no Desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 flex-1 min-w-0">
                        {vantagens.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ y: -6 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-brand-gold/40 hover:bg-white/10 transition-all duration-500 group flex flex-col overflow-hidden min-w-0"
                            >
                                {/* Ícone */}
                                <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-5 group-hover:scale-110 transition-transform duration-500">
                                    {item.icon}
                                </div>

                                {/* Título */}
                                <h3 className="text-lg font-bold text-white mb-3 leading-snug wrap-break-word">
                                    {item.title}
                                </h3>

                                {/* Descrição */}
                                <p className="text-white/70 text-sm leading-relaxed wrap-break-word">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Impact;
