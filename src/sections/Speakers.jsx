import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Speakers = () => {
    const [expandedStates, setExpandedStates] = useState({});

    const speakers = [
        {
            id: "ana",
            name: "Ana Jurema Arcanjo",
            role: "Mestre em Etiqueta | Fundadora da Etiqueta Angola",
            image: "/M2.jpg.jpeg",
            bio: "Mestre em Etiqueta e a primeira angolana certificada internacionalmente pela The British School of Etiquette Brasil. Autora do primeiro livro sobre etiqueta em Angola e coautora de outras obras na área, possui mais de seis anos de experiência como formadora, com mais de 2.000 pessoas impactadas. Licenciada em Economia, contabilista inscrita e formadora certificada, soma mais de 20 anos de experiência no sector financeiro e corporativo. É fundadora da Etiqueta Angola e criadora de metodologias próprias aplicadas ao ensino da etiqueta."
        },
        {
            id: "cipriana",
            name: "Dra. Cipriana Calengue",
            role: "Doutora em Ciências da Educação | Psicóloga | Terapeuta Integrativa",
            image: "/IMG_7448.JPG.jpeg",
            bio: "Doutora em Ciências da Educação pela Universidade do Minho, Mestre em Gestão de Empresas e Recursos Humanos, Psicóloga e Terapeuta Integrativa (TRG). Professora Auxiliar no Instituto Superior de Ciências da Educação de Benguela, investigadora e autora de publicações científicas, com participação em eventos nacionais e internacionais. É mentora do projecto 'Mulher + Mulher', com actuação voltada ao fortalecimento e empoderamento feminino. Actua nas áreas de desenvolvimento humano, equilíbrio emocional e liderança."
        },
        {
            id: "brock",
            name: "Dra. Nádia Brock",
            role: "Médica Especialista em Medicina Intensiva | Medicina Funcional | Neurociência",
            image: "/IMG_7480.JPG.jpeg",
            bio: "Médica especialista em medicina intensiva, casada e mãe de duas filhas. Após a maternidade teve a necessidade de expandir a sua prática clínica.  Fez pós-graduações em medicina funcional, nutrição, neurociência e práticas sistêmicas.  Vai além do corpo, numa abordagem em diferentes camadas do ser. No evento iremos fazer práticas para soltar o que trava e promover  expansão"
        },
        {
            id: "sweine",
            name: "Dra. Sweine Coelho",
            role: "Médica | Professora Universitária | Fundadora do 'Vamos Falar de Saúde'",
            image: "/IMG_7447.JPG.jpeg",
            bio: "Médica angolana licenciada pela Universidade Jean Piaget de Angola, com pós-graduações em Gestão de Saúde e formação avançada em Saúde e Medicina do Trabalho. É professora universitária, escritora e fundadora do podcast 'Vamos Falar de Saúde'. Recebeu o Prémio Tigra Nova Garra 2025 e outras distinções nacionais e internacionais na área da saúde. Actua em iniciativas sociais e exerce funções de direcção clínica, com foco em saúde pública."
        },
        {
            id: "surprise",
            name: "Convidada Surpresa",
            role: "Revelação em Breve",
            image: "/Artboard 1.png",
            bio: ""
        }
    ];

    const toggleExpand = (id) => {
        setExpandedStates(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const isExpanded = (id) => expandedStates[id];

    const headerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
    };

    const headerItemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <section id="oradores" className="py-24 bg-white relative lg:py-32 overflow-hidden">

            {/* ── Círculos decorativos ── */}
            <motion.div
                animate={{ opacity: [0.15, 0.3, 0.15], scale: [1, 1.2, 1], x: [-20, 20, -20] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 -left-32 w-[600px] h-[600px] bg-brand-green/30 rounded-full blur-[100px] pointer-events-none"
            />
            <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2], scale: [0.9, 1.1, 0.9], y: [-40, 40, -40] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -right-32 w-[700px] h-[700px] bg-brand-gold/25 rounded-full blur-[120px] pointer-events-none"
            />
            <motion.div
                animate={{ opacity: [0.1, 0.25, 0.1], scale: [1.1, 0.9, 1.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-40 left-10 w-[450px] h-[450px] bg-brand-green/20 rounded-full blur-[80px] pointer-events-none"
            />
            <motion.div
                animate={{ opacity: [0.05, 0.15, 0.05], rotate: [0, 360] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 left-1/2 w-[800px] h-[800px] border border-brand-gold/15 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
            />
            <motion.div
                animate={{ opacity: [0.1, 0.2, 0.1], scale: [0.8, 1, 0.8] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-brand-gold/20 rounded-full blur-[60px] pointer-events-none"
            />
            <motion.div
                animate={{ opacity: [0.05, 0.15, 0.05], scale: [1, 1.5, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-1/3 w-96 h-96 bg-brand-green/10 rounded-full blur-[100px] pointer-events-none"
            />

            <div className="container mx-auto px-4 max-w-[1400px] relative z-10">

                {/* ── Header ── */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={headerVariants}
                    className="flex flex-col items-center text-center mb-16 lg:mb-20"
                >
                    <motion.span variants={headerItemVariants} className="text-brand-gold font-black tracking-[0.4em] text-xs uppercase mb-6 inline-block bg-brand-green px-6 py-2 rounded-full">
                        Curadoria de Especialistas
                    </motion.span>
                    <motion.h2 variants={headerItemVariants} className="text-5xl lg:text-7xl font-black text-brand-green mb-8 tracking-tighter">
                        Vozes que <span className="text-brand-gold italic font-heading lowercase font-normal block md:inline">Inspiram</span>
                    </motion.h2>
                    <motion.p variants={headerItemVariants} className="max-w-3xl text-brand-green/70 text-lg md:text-xl font-medium leading-relaxed">
                        Um painel multidisciplinar reunido para guiar a sua jornada de{' '}
                        <span className="text-brand-gold font-bold">renovação e alta performance feminina</span> na 4ª Edição.
                    </motion.p>
                </motion.div>

                {/* ── Desktop: 5 colunas fixas ── */}
                <div className="hidden lg:grid grid-cols-5 gap-4 items-start">
                    {speakers.map((speaker, index) => (
                        <motion.div
                            key={speaker.id}
                            initial={{ opacity: 0, y: 50, scale: 0.93 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.75,
                                delay: index * 0.1,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-brand-green/10 hover:border-brand-gold/30 group flex flex-col relative"
                        >
                            {speaker.id === 'surprise' ? (
                                <div className="relative w-full h-full">
                                    {/* Estrutura invisível para manter a altura exata igual aos outros cards */}
                                    <div className="invisible pointer-events-none opacity-0 select-none flex flex-col h-full">
                                        <div className="aspect-square w-full shrink-0"></div>
                                        <div className="p-4 flex flex-col flex-1">
                                            <h3 className="text-sm mb-1 line-clamp-1">Placeholder</h3>
                                            <p className="text-[10px] mb-2 min-h-[28px]">Role</p>
                                            <div className="mt-auto">
                                                <div className="mb-2"><p className="text-xs line-clamp-2">Bio<br/>Line 2</p></div>
                                                <button className="text-[10px] flex gap-1"><span>Ver mais</span></button>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Conteúdo visível */}
                                    <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden">
                                        <img
                                            src={speaker.image}
                                            alt={speaker.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col items-center justify-end p-5 pb-8 text-center">
                                            <h3 className="text-white font-black text-sm mb-2 tracking-tight">
                                                {speaker.name}
                                            </h3>
                                            <span className="text-brand-gold font-black text-[9px] uppercase tracking-[0.4em] drop-shadow-md">
                                                Quem será???
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {/* Imagem */}
                                    <div className="relative aspect-square overflow-hidden shrink-0">
                                        <img
                                            src={speaker.image}
                                            alt={speaker.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>

                                    {/* Conteúdo */}
                                    <div className="p-4 flex flex-col flex-1 overflow-hidden">
                                        <h3 className="text-sm font-bold text-brand-green mb-1 line-clamp-1">
                                            {speaker.name}
                                        </h3>
                                        <p className="text-[10px] text-brand-gold font-semibold uppercase tracking-wide mb-2 line-clamp-2 min-h-[28px]">
                                            {speaker.role}
                                        </p>
                                        <div className="mt-auto">
                                            <div className="mb-2">
                                                <p className={`text-xs text-brand-green/70 leading-relaxed transition-all duration-300 ${isExpanded(speaker.id) ? '' : 'line-clamp-2'}`}>
                                                    {speaker.bio}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => toggleExpand(speaker.id)}
                                                className="text-[10px] font-bold text-brand-gold hover:text-brand-green transition-colors duration-300 flex items-center gap-1"
                                            >
                                                <span>{isExpanded(speaker.id) ? 'Ver menos' : 'Ver mais'}</span>
                                                <svg
                                                    className={`w-2.5 h-2.5 transition-transform duration-300 ${isExpanded(speaker.id) ? 'rotate-180' : ''}`}
                                                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* ── Mobile: 2 colunas ── */}
                <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {speakers.map((speaker, index) => (
                        <motion.div
                            key={speaker.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.7, delay: index * 0.08 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-brand-green/10 group flex flex-col h-full relative"
                        >
                            {speaker.id === 'surprise' ? (
                                <div className="relative w-full h-full min-h-[450px] sm:min-h-0 sm:aspect-square lg:aspect-auto">
                                    <div className="absolute inset-0 w-full h-full">
                                        <img
                                            src={speaker.image}
                                            alt={speaker.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col items-center justify-end p-5 pb-8 text-center">
                                            <h3 className="text-white font-black text-lg mb-2 tracking-tight">
                                                {speaker.name}
                                            </h3>
                                            <span className="text-brand-gold font-black text-xs uppercase tracking-[0.4em] drop-shadow-lg">
                                                Quem será???
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="relative aspect-square overflow-hidden shrink-0">
                                        <img
                                            src={speaker.image}
                                            alt={speaker.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5 flex flex-col flex-1">
                                        <h3 className="text-lg font-bold text-brand-green mb-1">{speaker.name}</h3>
                                        <p className="text-xs text-brand-gold font-semibold uppercase tracking-wide mb-3 line-clamp-2">{speaker.role}</p>
                                        <div className="mt-auto">
                                            {speaker.id !== 'surprise' && (
                                                <div className="mt-auto">
                                                    <p className={`text-sm text-brand-green/70 leading-relaxed ${isExpanded(speaker.id) ? '' : 'line-clamp-2'}`}>{speaker.bio}</p>
                                                    <button onClick={() => toggleExpand(speaker.id)} className="mt-3 text-xs font-bold text-brand-gold hover:text-brand-green transition-colors flex items-center gap-1">
                                                        <span>{isExpanded(speaker.id) ? 'Ver menos' : 'Ver mais'}</span>
                                                        <svg className={`w-3 h-3 transition-transform ${isExpanded(speaker.id) ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Speakers;