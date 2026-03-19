import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Compass, Feather, Gem, Briefcase, Star, Award, Users, Sparkles, Brain, Heart, Flame, Clock, MapPin } from 'lucide-react';

const Experience = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const menteRenovada = [
        { icon: <Brain size={22} />, text: "Decisões mais conscientes" },
        { icon: <Crown size={22} />, text: "Liderança mais madura" },
        { icon: <Flame size={22} />, text: "Posicionamento firme" },
        { icon: <Sparkles size={22} />, text: "Resultados consistentes" },
    ];

    const resultados = [
        { icon: <Compass size={20} />, text: "Mais clarificada, consciente da sua identidade, dos seus valores e da direcção que deseja seguir." },
        { icon: <Crown size={20} />, text: "Mais elegante e comedida, expressando segurança, presença e maturidade nas suas atitudes e decisões." },
        { icon: <Feather size={20} />, text: "Mais serena e alinhada, em paz com as escolhas que faz e com o caminho que decide trilhar." },
        { icon: <Gem size={20} />, text: "Um reposicionamento interno imediato, que se reflete naturalmente na forma como se apresenta, se comunica e ocupa o seu espaço no mundo." }
    ];

    const perfil = [
        { icon: <Briefcase size={18} />, text: "Empreendedoras que desejam expandir negócios e consolidar autoridade." },
        { icon: <Star size={18} />, text: "Executivas e gestoras que buscam posicionamento sólido e resultados estratégicos." },
        { icon: <Award size={18} />, text: "Profissionais liberais que querem elevar sua imagem, influência e desempenho." },
        { icon: <Users size={18} />, text: "Jovens líderes determinadas a acelerar crescimento pessoal e profissional." }
    ];

    return (
        <section className="py-24 bg-brand-green/3 relative lg:py-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 w-[700px] h-[700px] bg-brand-gold/5 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/3 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-green/5 rounded-full blur-[100px] translate-x-1/3 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                {/* Header */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
                >
                    <motion.span variants={itemVariants} className="inline-block text-brand-gold font-black tracking-[0.4em] text-xs uppercase mb-6 bg-brand-green px-4 py-1.5 rounded-full border border-brand-gold/20">
                        Tema 2026
                    </motion.span>
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-black text-brand-green leading-tight mb-6">
                        Mente Renovada, <br /><span className="text-brand-gold italic font-heading font-normal">Vida Transformada</span>
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-brand-green/70 text-lg md:text-xl leading-relaxed">
                        O seu sucesso externo é o reflexo inegável do seu estado interno. Prepare-se para reformular a sua mentalidade e decuplicar os seus resultados.
                    </motion.p>
                </motion.div>

                {/* Hero Quote Card — Full Width */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-10"
                >
                    <div className="bg-brand-green rounded-[32px] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-bl-[200px] pointer-events-none group-hover:bg-white/8 transition-colors duration-700" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-gold/5 rounded-tr-[150px] pointer-events-none" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                            {/* Left: Quote */}
                            <div className="lg:w-1/2 text-center lg:text-left">
                                <span className="text-xs font-black text-brand-gold uppercase tracking-[0.3em] mb-4 block">Conceito Central</span>
                                <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading text-white mb-6 leading-tight italic font-normal">
                                    "Luxo é <span className="text-brand-gold">tempo</span>, <span className="text-brand-gold">presença</span> e <span className="text-brand-gold">verdade</span>."
                                </h3>
                                <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-lg">
                                    Um dia para desacelerar, se escutar e se reposicionar internamente — com beleza, cuidado e profundidade.
                                </p>
                            </div>

                            {/* Right: Mente renovada gera */}
                            <div className="lg:w-1/2 w-full">
                                <span className="text-xs font-black text-white/50 uppercase tracking-[0.2em] mb-5 block text-center lg:text-left">Uma mente renovada gera</span>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {menteRenovada.map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: i * 0.08 }}
                                            className="bg-white/8 rounded-2xl p-3 md:p-5 border border-white/10 hover:border-brand-gold/30 hover:bg-white/12 transition-all duration-500 group/card flex flex-col"
                                        >
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold mb-2 md:mb-3 group-hover/card:scale-110 transition-transform duration-500 shrink-0">
                                                {item.icon}
                                            </div>
                                            <span className="text-white font-bold text-[12px] sm:text-xs md:text-sm leading-tight block">{item.text}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Row 2: Three info cards - Espaço reduzido */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6">
                    {/* Resultado Esperado */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                        className="h-full"
                    >
                        <div className="bg-white rounded-[28px] p-6 lg:p-7 shadow-lg border border-brand-green/8 h-full hover:shadow-xl hover:border-brand-gold/20 transition-all duration-500 group">
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-10 h-10 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform duration-500">
                                    <Heart size={20} />
                                </div>
                                <span className="text-xs font-black text-brand-gold uppercase tracking-[0.2em]">Resultado</span>
                            </div>
                            <h3 className="text-lg lg:text-xl font-black text-brand-green mb-4">A mulher sai da imersão</h3>
                            <div className="space-y-2.5">
                                {resultados.map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-7 h-7 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                                            {item.icon}
                                        </div>
                                        <span className="text-brand-green/80 font-medium text-sm">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Perfil do Público */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        className="h-full"
                    >
                        <div className="bg-white rounded-[28px] p-6 lg:p-7 shadow-lg border border-brand-green/8 h-full hover:shadow-xl hover:border-brand-gold/20 transition-all duration-500 group">
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-10 h-10 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform duration-500">
                                    <Star size={20} />
                                </div>
                                <span className="text-xs font-black text-brand-gold uppercase tracking-[0.2em]">Público</span>
                            </div>
                            <h3 className="text-lg lg:text-xl font-black text-brand-green mb-4">Para quem é a imersão</h3>
                            <div className="space-y-2.5 mb-4">
                                {perfil.map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-7 h-7 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                                            {item.icon}
                                        </div>
                                        <span className="text-brand-green/80 font-medium text-sm">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-brand-green/8 pt-3">
                                <p className="text-brand-green/45 text-xs italic leading-relaxed">
                                    Mulheres com poder de decisão que valorizam sofisticação e experiências de excelência.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
