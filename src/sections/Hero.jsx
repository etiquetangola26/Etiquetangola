import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    // Animation variants for staggered children
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }
        }
    };

    return (
        <section className="relative lg:min-h-screen flex flex-col lg:flex-row items-stretch overflow-hidden bg-white pt-[72px] md:pt-0">
            {/* Part 1: Visual/Image Half */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="hidden lg:block lg:w-1/2 relative aspect-[3.2/5] lg:aspect-auto lg:min-h-screen overflow-hidden bg-brand-green"
            >
                <img
                    src="/M2.jpg.jpeg"
                    alt="Luxury Celebration"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-[center_18%] lg:object-[center_30%]"
                    style={{}} 
                />
                <div className="absolute inset-0 bg-brand-green/20 mix-blend-multiply" />
                <div className="absolute inset-0 bg-linear-to-r from-black/40 via-transparent to-transparent opacity-60" />

                {/* Watermark/Label */}
                <div className="absolute bottom-12 left-12 z-20 hidden lg:block">
                    <div className="flex items-center gap-4">
                        <div className="h-px w-12 bg-white/60" />
                        <span className="text-white/80 font-bold tracking-[0.4em] text-xs uppercase">Estética & Luxo</span>
                    </div>
                </div>
            </motion.div>
            {/* Part 2: Content Half - Pagedone Optimized Typography */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="lg:w-1/2 flex items-center justify-center bg-brand-green relative z-10 p-8 md:p-16 lg:p-24"
            >
                {/* Decorative background element typical of Pagedone blocks */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl pointer-events-none" />

                <div className="max-w-xl w-full relative z-10 text-center lg:text-left pt-12 md:pt-16 lg:pt-20">
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-8 border border-white/20">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="text-white text-xs font-bold tracking-widest uppercase">4ª Edição | 2026</span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-6xl lg:text-8xl font-black text-brand-gold mb-8 leading-[0.9] tracking-tighter uppercase"
                    >
                        Imersão <br />
                        <span className="text-white">Feminina</span>
                        <div className="font-heading italic font-normal text-3xl sm:text-4xl md:text-5xl mt-4 sm:mt-6 normal-case text-white/95 scale-x-110 origin-left">
                            Mente renovada, vida transformada
                        </div>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-white/90 text-lg md:text-xl mb-8 font-medium leading-relaxed border-l-4 border-white/30 pl-8 italic"
                    >
                        O evento de referência para mulheres que exigem a excelência. Eleve o seu magnetismo, comunique com a máxima autoridade e posicione-se no topo do seu mercado com leveza e sofisticação.
                    </motion.p>

                    {/* DATA E LOCALIZAÇÃO - DISPOSIÇÃO MELHORADA */}
                    <motion.div
                        variants={itemVariants}
                        className="mb-12 flex flex-col items-center lg:items-start gap-3"
                    >
                        {/* Data em destaque */}
                        <div className="flex items-center gap-3">
                            <span className="text-brand-gold font-black text-3xl sm:text-4xl md:text-5xl tracking-tight">25 de Abril de 2026</span>
                        </div>

                        {/* Localização elegante */}
                        <div className="flex items-center gap-4 ml-8">
                            <span className="w-8 h-px bg-white/20" />
                            <span className="text-white font-light text-lg tracking-wide">Luanda, Angola</span>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8"
                    >
                        <a href="#contacto" className="btn-pulse-gold w-full sm:w-auto px-10 py-5 font-black tracking-widest uppercase rounded-2xl shadow-2xl transition-all duration-500 text-center hover:bg-brand-green hover:text-white hover:opacity-90" style={{ backgroundColor: '#FFF', color: '#223938' }}>
                            Quero Garantir a Minha Vaga
                        </a>
                    </motion.div>
                </div>

                {/* Vertical Text - Pagedone stylistic touch */}
                <div className="absolute right-8 bottom-24 hidden xl:block vertical-rl rotate-180 opacity-20 pointer-events-none">
                    <span className="text-white text-sm font-black tracking-[1em] uppercase">Etiqueta Angola</span>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;