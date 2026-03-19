import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Eye, Users, Sparkles } from 'lucide-react';

const About = () => {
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

    // Variants para as imagens com efeitos diferentes
    const imageContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8, rotate: -3 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: {
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    const luxoItems = [
        { icon: <Gem size={20} />, text: "Curadoria estética (cores, tecidos, luz)" },
        { icon: <Eye size={20} />, text: "Experiência sensorial completa" },
        { icon: <Users size={20} />, text: "Grupo reduzido (12 a 40 mulheres)" },
        { icon: <Sparkles size={20} />, text: "Profundidade emocional com elegância" },
    ];

    return (
        <section id="sobre" className="py-24 relative bg-white overflow-hidden">
            <div className="container mx-auto px-4 max-w-[1440px]">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    {/* Photos - Left Side com efeitos de entrada */}
                    <motion.div
                        variants={imageContainerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="lg:w-1/2 w-full"
                    >
                        <div className="flex gap-3">
                            {/* Left column */}
                            <div className="w-1/2 space-y-3">
                                <motion.div
                                    variants={imageVariants}
                                    className="rounded-2xl overflow-hidden aspect-square shadow-xl group"
                                >
                                    <img
                                        src="/IF26/IMG_0682.JPG.jpeg"
                                        alt="Imersão anterior"
                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-90"
                                    />
                                </motion.div>
                                <motion.div
                                    variants={imageVariants}
                                    className="rounded-2xl overflow-hidden aspect-3/4 shadow-xl group"
                                >
                                    <img
                                        src="/IF26/IMG_0687.JPG.jpeg"
                                        alt="Networking feminino"
                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-90"
                                    />
                                </motion.div>
                            </div>
                            {/* Right column */}
                            <div className="w-1/2 space-y-3 pt-6">
                                <motion.div
                                    variants={imageVariants}
                                    className="rounded-2xl overflow-hidden aspect-3/4 shadow-xl group"
                                >
                                    <img
                                        src="/IF26/IMG_4274.jpg"
                                        alt="Participantes"
                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-90"
                                    />
                                </motion.div>
                                <motion.div
                                    variants={imageVariants}
                                    className="rounded-2xl overflow-hidden aspect-square shadow-xl group"
                                >
                                    <img
                                        src="/IF26/IMG_4298.jpg"
                                        alt="Experiência de luxo"
                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-90"
                                    />
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Content - Right Side */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="lg:w-1/2 w-full relative z-20"
                    >
                        <motion.span
                            variants={itemVariants}
                            className="inline-block text-brand-green font-black tracking-[0.3em] text-xs uppercase mb-4 border-b-2 border-brand-green/30 pb-2"
                        >
                            A Experiência
                        </motion.span>

                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-green mb-6 leading-tight"
                        >
                            Onde mulheres de <br />
                            <span className="text-brand-green italic font-heading lowercase font-normal">visão se encontram</span>
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-brand-green/80 font-medium text-base md:text-lg leading-relaxed mb-4 max-w-xl"
                        >
                            A <strong>Imersão Feminina</strong> é mais do que um evento. É um espaço cuidadosamente concebido para reunir mulheres que decidiram não viver na sombra, mas posicionar-se com propósito, influência e excelência.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-brand-green/70 font-medium text-sm md:text-base leading-relaxed mb-4 max-w-xl"
                        >
                            Durante esta experiência imersiva, terá acesso a metodologias validadas que irão elevar o seu magnetismo pessoal, fortalecer o seu posicionamento e ampliar a sua capacidade de gerar resultados concretos na vida e na carreira.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-brand-green/70 font-medium text-sm md:text-base leading-relaxed mb-4 max-w-xl"
                        >
                            Com um histórico de três edições marcantes, a <strong>4ª edição</strong> foi desenhada com mais intencionalidade e foco. 
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-brand-green/80 font-medium text-sm md:text-base leading-relaxed mb-8 max-w-xl italic"
                        >
                            Mais do que um encontro. Uma experiência que eleva padrões, expande mentalidades e cria conexões transformadoras.
                        </motion.p>

                        {/* O que torna esta imersão "luxo" diferente */}
                        <motion.div variants={itemVariants} className="border-t border-brand-green/20 pt-6">
                            <p className="text-xs font-black text-brand-green uppercase tracking-[0.2em] mb-4">
                                O que torna esta imersão diferente
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {luxoItems.map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 + 0.5 }}
                                        whileHover={{ x: 5 }}
                                        className="flex items-center gap-3 text-brand-green/80 group cursor-default"
                                    >
                                        <div className="text-brand-gold shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                            {item.icon}
                                        </div>
                                        <span className="text-sm font-medium transition-colors duration-300 group-hover:text-brand-green">
                                            {item.text}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Background Texture/Accent */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-brand-green/5 -rotate-6 pointer-events-none" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-brand-gold/10 rotate-12 pointer-events-none translate-y-12" />
        </section>
    );
};

export default About;