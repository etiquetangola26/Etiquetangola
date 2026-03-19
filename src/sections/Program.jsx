import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Program = () => {
    const schedule = [
        {
            time: "09:00",
            title: "Recepção",
            description: "Check-in silencioso e elegante. Aromaterapia personalizada, welcome drink funcional e entrega de kit luxo.",
            emotion: "Desligar do mundo externo",
            emotionColor: "bg-white/10 text-white border border-white/20"
        },
        {
            time: "09:30",
            title: "Abertura — Presença e Pertencimento",
            speaker: "Dra. Cipriana Calengue",
            description: "Meditação guiada, ritual de intenção e círculo feminino. Um momento para criar segurança e acolhimento entre as participantes.",
            emotion: "Segurança e acolhimento",
            emotionColor: "bg-brand-gold/20 text-white border border-brand-gold/40"
        },
        {
            time: "10:30",
            title: "Workshop — A Mulher que Eu Sou Hoje",
            speaker: "Dra. Sweine Coelho",
            description: "Identificação de padrões emocionais, exercício de escrita profunda e reflexão guiada para alcançar autoconsciência.",
            emotion: "Lucidez",
            emotionColor: "bg-brand-gold/20 text-white border border-brand-gold/40"
        },
        {
            time: "11:30",
            title: "Vivência de Cura & Libertação — Soltar o que pesa",
            speaker: "Dra. Nádia Brock",
            description: "Movimento corporal consciente, exercício de liberação emocional e ritual simbólico de soltura.",
            emotion: "Alívio",
            emotionColor: "bg-white/10 text-white border border-white/20"
        },
        {
            time: "12:30",
            title: "Almoço Consciente",
            description: "Menu leve e nutritivo, momento de interacção, música ambiente e convidadas especiais. Prazer sem culpa.",
            emotion: "Prazer sem culpa",
            emotionColor: "bg-brand-gold/20 text-white border border-brand-gold/40"
        },
        {
            time: "14:00",
            title: "Poder Feminino & Autoimagem — Habitar o Próprio Corpo",
            speaker: "A definir",
            description: "Dinâmica de reconexão consciente, exercício de limites e presença, e o poderoso ritual do espelho.",
            emotion: "Autoconfiança",
            emotionColor: "bg-white/10 text-white border border-white/20"
        },
        {
            time: "15:00",
            title: "Visão & Posicionamento — A Mulher que Eu Escolho Ser",
            speaker: "Ana Jurema Arcanjo",
            description: "Meditação de futuro, exercício de decisão e ancoragem simbólica para definir o caminho adiante.",
            emotion: "Clareza",
            emotionColor: "bg-brand-gold/20 text-white border border-brand-gold/40"
        },
        {
            time: "16:00",
            title: "Encerramento",
            description: "Brinde final, entrega de lembrança especial, fotos oficiais e despedida com sensação de integração plena.",
            emotion: "Integração e conexão",
            emotionColor: "bg-brand-gold/15 text-brand-green border border-brand-gold/30"
        }
    ];

    return (
        <section id="programa" className="py-24 bg-white relative lg:py-32 overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-20 lg:mb-28">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-brand-green font-black tracking-[0.4em] text-xs uppercase mb-4"
                    >
                        Programa Oficial
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl md:text-5xl lg:text-7xl font-black text-brand-green leading-tight mb-4"
                    >
                        Cronograma <span className="text-brand-green italic font-heading lowercase font-normal block md:inline underline decoration-brand-green/20 underline-offset-8">Completo</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                        className="text-brand-green/60 text-base md:text-lg max-w-2xl"
                    >
                        Um dia intensivo de transformação — das 09h às 17h. Acesso a dinâmicas de alto impacto, ferramentas práticas e networking com mulheres singulares.
                    </motion.p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Central vertical line — desktop */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-brand-green/30 via-brand-green/15 to-brand-green/30 -translate-x-1/2 hidden lg:block" />
                    {/* Left vertical line — mobile */}
                    <div className="absolute left-[23px] lg:hidden top-0 bottom-0 w-px bg-linear-to-b from-brand-green/30 via-brand-green/15 to-brand-green/30" />

                    <div className="space-y-10 lg:space-y-14">
                        {schedule.map((item, index) => {
                            const isRight = index % 2 === 0;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                    className="relative"
                                >
                                    {/* Dot on timeline */}
                                    <div className="absolute left-[14px] lg:left-1/2 lg:-translate-x-1/2 top-8 z-20">
                                        <div className="w-[18px] h-[18px] rounded-full bg-brand-green border-[3px] border-white shadow-md flex items-center justify-center">
                                            <div className="w-[5px] h-[5px] rounded-full bg-white" />
                                        </div>
                                    </div>

                                    {/* Card row */}
                                    <div className={`flex items-start lg:gap-0 ${isRight ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                                        {/* Time side (empty on mobile) */}
                                        <div className={`hidden lg:flex lg:w-1/2 items-start pt-7 ${isRight ? 'justify-end pr-12' : 'justify-start pl-12'}`}>
                                            <div className={`flex flex-col ${isRight ? 'items-end text-right' : 'items-start text-left'}`}>
                                                <span className="text-brand-green font-black text-2xl lg:text-3xl tracking-tight">{item.time}</span>
                                                <div className="h-[2px] w-10 bg-brand-green/30 rounded-full mt-1" />
                                            </div>
                                        </div>

                                        {/* Content side */}
                                        <div className={`lg:w-1/2 w-full pl-12 lg:pl-0 ${isRight ? 'lg:pl-12' : 'lg:pr-12'}`}>
                                            <div className="bg-brand-green p-6 md:p-8 rounded-2xl border border-white/10 hover:border-brand-gold/40 transition-all duration-500 group shadow-sm hover:shadow-xl relative overflow-hidden">
                                                {/* Decorative corner accent */}
                                                <div className={`absolute top-0 ${isRight ? 'left-0 rounded-br-[60px]' : 'right-0 rounded-bl-[60px]'} w-16 h-16 bg-white/5 pointer-events-none group-hover:bg-brand-gold/10 transition-colors duration-500`} />

                                                <div className="relative z-10">
                                                    {/* Mobile time */}
                                                    <span className="text-white font-black text-xl tracking-tight mb-2 block lg:hidden">{item.time}</span>

                                                    <div className="flex items-start gap-3 mb-3">
                                                        <CheckCircle2 size={18} className="text-brand-gold opacity-60 group-hover:opacity-100 transition-opacity mt-1 shrink-0" />
                                                        <h3 className="text-lg md:text-xl font-black text-white leading-tight">
                                                            {item.title}
                                                        </h3>
                                                    </div>

                                                    {item.speaker && (
                                                        <p className="text-brand-gold font-bold text-sm mb-3 italic flex items-center gap-2 ml-[30px]">
                                                            <span className="w-5 h-px bg-brand-gold/40" />
                                                            {item.speaker}
                                                        </p>
                                                    )}

                                                    <p className="text-white/80 leading-relaxed text-sm md:text-base font-medium mb-4 ml-[30px]">
                                                        {item.description}
                                                    </p>

                                                    {/* Emotion Tag */}
                                                    <div className="ml-[30px]">
                                                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs text-white font-black tracking-wider ${item.emotionColor}`}>
                                                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                                                            {item.emotion}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-green/5 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(34,57,56,0.02)_0%,transparent_70%)] pointer-events-none" />
        </section>
    );
};

export default Program;
