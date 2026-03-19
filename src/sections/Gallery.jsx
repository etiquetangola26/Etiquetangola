import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, useAnimationFrame } from "framer-motion";

const Gallery = () => {

    /*
    =========================================
    IMAGENS
    =========================================
    */

    const row1 = [
        { src: "/IF26/IMG_0595.jpg", alt: "Check-in aromaterapia", caption: "Recepção & Aromaterapia" },
        { src: "/IF26/IMG_0682.JPG.jpeg", alt: "Participantes", caption: "Conexão & Networking" },
        { src: "/IF26/IMG_0687.JPG.jpeg", alt: "Oradoras", caption: "Liderança Feminina" },
        { src: "/IF26/IMG_0689.JPG.jpeg", alt: "Luxo", caption: "Estética & Luxo" },
        { src: "/IF26/IMG_0744.JPG.jpeg", alt: "Momento", caption: "Partilha Estratégica" },
        { src: "/IF26/IMG_9579.jpg", alt: "Workshop", caption: "Desenvolvimento Pessoal" },
        { src: "/IF26/IMG_9768.jpg", alt: "Oradora", caption: "Mentoria de Alto Nível" },
        { src: "/IF26/IMG_4298.jpg", alt: "Evento Premium", caption: "Ambiente Sofisticado" },
    ];

    const row2 = [
        { src: "/IF26/IMG_4292.jpg", alt: "Detalhes luxo", caption: "Curadoria Estética" },
        { src: "/IF26/IMG_9377.jpg", alt: "Coffee break", caption: "Networking Estratégico" },
        { src: "/IF26/IMG_9768.jpg", alt: "Kit luxo", caption: "Experiência de Luxo" },
        { src: "/IF26/IMG_9901.JPG.jpeg", alt: "Premium", caption: "Presença e Elegância" },
        { src: "/IF26/IMG_0742.JPG.jpeg", alt: "Grupo", caption: "Comunidade Fortalecida" },
    ];

    /*
    =========================================
    MARQUEE ULTRA SUAVE (FRAME BASED)
    =========================================
    */

    const MarqueeRow = ({ images, speed = 40, reverse = false }) => {
        const containerRef = useRef(null);
        const [contentWidth, setContentWidth] = useState(0);
        const x = useRef(0);
        const rafRef = useRef(null);
        const lastTimeRef = useRef(0);

        // duplicação suficiente para nunca aparecer fim
        const duplicated = [...images, ...images, ...images];

        useEffect(() => {
            if (containerRef.current) {
                // Pega a largura de um conjunto de imagens (não o total)
                const singleSetWidth = containerRef.current.scrollWidth / 3;
                setContentWidth(singleSetWidth);

                // Posição inicial baseada na direcção
                x.current = reverse ? -singleSetWidth : 0;

                if (containerRef.current) {
                    containerRef.current.style.transform = `translateX(${x.current}px)`;
                }
            }
        }, [images, reverse]);

        const updatePosition = useCallback((currentTime) => {
            if (!lastTimeRef.current) {
                lastTimeRef.current = currentTime;
                rafRef.current = requestAnimationFrame(updatePosition);
                return;
            }

            const deltaTime = currentTime - lastTimeRef.current;
            lastTimeRef.current = currentTime;

            if (!contentWidth) return;

            // Movimento baseado no tempo (speed pixels por segundo)
            const move = (deltaTime / 1000) * speed;

            // Atualiza posição baseado na direcção
            if (reverse) {
                x.current += move;

                // Reset suave quando ultrapassar o limite
                if (x.current >= 0) {
                    x.current = -contentWidth;
                }
            } else {
                x.current -= move;

                // Reset suave quando ultrapassar o limite
                if (x.current <= -contentWidth * 2) {
                    x.current = -contentWidth;
                }
            }

            // Aplica a transformação
            if (containerRef.current) {
                containerRef.current.style.transform = `translateX(${x.current}px)`;
            }

            rafRef.current = requestAnimationFrame(updatePosition);
        }, [contentWidth, speed, reverse]);

        useEffect(() => {
            // Inicia a animação
            rafRef.current = requestAnimationFrame(updatePosition);

            // Cleanup
            return () => {
                if (rafRef.current) {
                    cancelAnimationFrame(rafRef.current);
                }
            };
        }, [updatePosition]);

        return (
            <div className="overflow-hidden relative">
                {/* Fade lateral */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

                <div
                    ref={containerRef}
                    className="flex gap-6 w-max"
                    style={{ willChange: "transform" }}
                >
                    {duplicated.map((img, index) => (
                        <div
                            key={index}
                            className="shrink-0 w-[280px] md:w-[340px] lg:w-[400px] group"
                        >
                            <div className="relative aspect-16/10 rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    loading="lazy"
                                    className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                                />

                                {/* Overlay com gradiente melhorado */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                {/* Caption com animação suave */}
                                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#FFD055] animate-pulse" />
                                        <span className="text-[#FFD055] text-[10px] font-black tracking-widest uppercase">
                                            IF26
                                        </span>
                                    </div>
                                    <p className="text-white font-bold text-lg drop-shadow-lg">
                                        {img.caption}
                                    </p>
                                </div>

                                {/* Efeito de brilho nas bordas no hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(255,208,85,0.3)] rounded-2xl" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    /*
    =========================================
    RETURN
    =========================================
    */

    return (
        <section className="py-20 bg-white overflow-hidden lg:py-28">
            <div className="container mx-auto px-4 max-w-7xl mb-14">
                <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="text-[#223938] font-black tracking-[0.4em] text-xs uppercase mb-4 block">
                            Galeria
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#223938] leading-tight">
                            Momentos que{" "}
                            <span className="text-[#223938] italic font-normal lowercase">
                                marcam
                            </span>
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        className="text-[#223938]/60 text-base md:text-lg max-w-md md:text-right"
                    >
                        Reviva os melhores momentos das edições anteriores da Imersão
                        Feminina.
                    </motion.p>
                </div>
            </div>

            <div className="space-y-10">
                {/* Linha 1 - esquerda para direita */}
                <MarqueeRow images={row1} speed={35} reverse={false} />

                {/* Linha 2 - direita para esquerda (CORRIGIDO) */}
                <MarqueeRow images={row2} speed={30} reverse={true} />
            </div>

            <div className="container mx-auto px-4 max-w-7xl mt-16 text-center">
                <motion.a
                    href="#contacto"
                    animate={{
                        boxShadow: ["0 0 0 0 rgba(34,57,56,0.3), 0 4px 20px rgba(34,57,56,0.15)", "0 0 0 8px rgba(34,57,56,0), 0 4px 28px rgba(34,57,56,0.25)", "0 0 0 0 rgba(34,57,56,0.3), 0 4px 20px rgba(34,57,56,0.15)"],
                        scale: [1, 1.03, 1]
                    }}
                    transition={{
                        boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                        scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-pulse-gold inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-black tracking-widest uppercase text-sm transition-colors duration-500 hover:shadow-2xl shadow-xl"
                    style={{ backgroundColor: "#223938", color: "#FFF" }}
                >
                    Quero fazer parte da próxima edição
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </motion.a>
            </div>
        </section>
    );
};

export default Gallery;