import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isAtTop, setIsAtTop] = useState(true);
    const [showScrollButton, setShowScrollButton] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Body scroll lock for premium experience
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileMenuOpen]);

    useEffect(() => {
        const handleScroll = () => {
            // Verificar se está no topo da página
            if (window.scrollY < 100) {
                setIsAtTop(true);
                setShowScrollButton(false);
            } else {
                setIsAtTop(false);
                setShowScrollButton(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const scrollToSection = (e, targetId) => {
        e.preventDefault();
        setMobileMenuOpen(false); // Fechar menu mobile se estiver aberto
        const element = document.querySelector(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToInscricao = (e) => {
        scrollToSection(e, '#contacto');
    };

    return (
        <>
            {/* MOBILE-ONLY: Barra cinza fixa sempre visível */}
            <div className="md:hidden fixed top-0 left-0 w-full z-50 bg-brand-green border-none shadow-none outline-none">
                <div className="flex items-center justify-between px-4 py-3">
                    {/* Logo */}
                    <img
                        src="/etiquetangola.png"
                        alt="Etiqueta Angola"
                        className="h-12 w-auto cursor-pointer"
                        onClick={scrollToTop}
                    />

                    {/* Hamburguer dourado */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="relative z-60 w-11 h-11 flex flex-col items-end justify-center gap-[5px] focus:outline-none"
                        aria-label="Menu"
                    >
                        <motion.span
                            animate={mobileMenuOpen
                                ? { rotate: 45, y: 7, width: "28px", backgroundColor: "#FFD055" }
                                : { rotate: 0, y: 0, width: "28px", backgroundColor: "#FFD055" }}
                            className="block h-[2px] rounded-full origin-center"
                        />
                        <motion.span
                            animate={mobileMenuOpen
                                ? { opacity: 0, x: 16 }
                                : { opacity: 1, x: 0, width: "20px", backgroundColor: "#FFD055" }}
                            className="block h-[2px] rounded-full"
                        />
                        <motion.span
                            animate={mobileMenuOpen
                                ? { rotate: -45, y: -7, width: "28px", backgroundColor: "#FFD055" }
                                : { rotate: 0, y: 0, width: "24px", backgroundColor: "#FFD055" }}
                            className="block h-[2px] rounded-full origin-center"
                        />
                    </button>
                </div>
            </div>

            {/* DESKTOP: Header transparente */}
            <motion.header
                initial={{ y: 0 }}
                animate={{
                    y: (isAtTop || mobileMenuOpen) ? 0 : -100,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="hidden md:block fixed top-0 left-0 w-full z-50 pointer-events-none"
            >
                <div className="container mx-auto px-4 py-4 max-w-7xl pointer-events-auto">
                    <div className="flex items-center justify-between">
                        {/* Logo no header desktop */}
                        <img className='size-16' src="/etiquetangola.png" alt="Etiqueta Angola" />

                        {/* Menu e botão de inscrição - só aparecem no topo */}
                        <AnimatePresence>
                            {isAtTop && (
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 50 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex items-center gap-6 xl:gap-8"
                                >
                                    <nav className="flex items-center gap-4 xl:gap-8 font-bold text-xs xl:text-sm tracking-widest uppercase text-white whitespace-nowrap">
                                        <a href="#sobre" onClick={(e) => scrollToSection(e, '#sobre')} className="hover:text-brand-gold transition-colors">Sobre</a>

                                        <a href="#oradores" onClick={(e) => scrollToSection(e, '#oradores')} className="hover:text-brand-gold transition-colors">Oradores</a>
                                        <a href="#contacto" onClick={(e) => scrollToSection(e, '#contacto')} className="hover:text-brand-gold transition-colors">Contacto</a>
                                    </nav>

                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="hidden lg:block h-px w-8 bg-brand-gold" />
                                        <a
                                            href="#contacto"
                                            onClick={scrollToInscricao}
                                            className="text-[10px] xl:text-xs font-bold tracking-[0.2em] xl:tracking-[0.3em] uppercase hover:opacity-70 cursor-pointer"
                                            style={{ color: '#FFD055' }}
                                        >
                                            <motion.span
                                                animate={{ opacity: [0.7, 1, 0.7] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                            >
                                                INSCREVER-SE
                                            </motion.span>
                                        </a>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.header>

            {/* Premium Mobile Overlay (Glassmorphism) */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-40 md:hidden overflow-hidden"
                    >
                        {/* Translucent Glass Backdrop */}
                        <div className="absolute inset-0 bg-brand-green/60 backdrop-blur-xl saturate-150" />

                        {/* Floating Ambient Glows */}
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.1, 0.2, 0.1]
                            }}
                            transition={{ duration: 8, repeat: Infinity }}
                            className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-brand-gold/20 rounded-full blur-[120px] pointer-events-none"
                        />
                        <motion.div
                            animate={{
                                scale: [1.2, 1, 1.2],
                                opacity: [0.1, 0.2, 0.1]
                            }}
                            transition={{ duration: 10, repeat: Infinity }}
                            className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none"
                        />

                        {/* Content Container */}
                        <div className="relative h-full flex flex-col px-10 pt-24 pb-16 justify-between items-center text-center">
                            {/* Staggered Navigation */}
                            <nav className="flex flex-col gap-8 w-full">
                                {[
                                    { href: '#sobre', label: 'Sobre' },

                                    { href: '#oradores', label: 'Oradores' },
                                    { href: '#contacto', label: 'Contacto' }
                                ].map((link, i) => (
                                    <motion.div
                                        key={link.href}
                                        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                        transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <a
                                            href={link.href}
                                            onClick={(e) => scrollToSection(e, link.href)}
                                            className="block text-white font-black text-3xl sm:text-4xl tracking-tighter transition-colors duration-300 active:text-brand-gold"
                                        >
                                            {link.label}
                                        </a>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* Center Divider inside Mobile Menu */}
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ delay: 0.6, duration: 0.6 }}
                                className="w-16 h-px bg-brand-gold/30 my-8"
                            />

                            {/* Bottom Fixed Area */}
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7, duration: 1 }}
                                className="w-full flex flex-col items-center gap-6"
                            >
                                <a
                                    href="#contacto"
                                    onClick={(e) => scrollToSection(e, '#contacto')}
                                    className="w-full py-5 sm:py-6 rounded-2xl font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm shadow-[0_20px_40px_rgba(0,0,0,0.3)] active:scale-[0.98] transition-transform duration-300"
                                    style={{ backgroundColor: '#FFD055', color: '#223938' }}
                                >
                                    Inscrever-se agora
                                </a>

                                <div className="text-white/30 text-[9px] font-bold uppercase tracking-[0.5em]">
                                    Etiqueta Angola 2026
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Logo flutuante - apenas desktop (mobile já tem barra fixa com logo) */}
            <motion.img
                initial={{ opacity: 0 }}
                animate={{ opacity: isAtTop ? 0 : 1 }}
                transition={{ duration: 0.3 }}
                src="/etiquetangola.png"
                alt="Etiqueta Angola"
                className="hidden md:block fixed top-4 md:left-43 z-100 size-16 cursor-pointer"
                onClick={scrollToTop}
            />

            {/* Botão flutuante para subir */}
            <AnimatePresence>
                {showScrollButton && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: [0, -8, 0, -4, 0],
                        }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        whileHover={{
                            scale: 1.15,
                            y: [0, -10, 0, -5, 0],
                            transition: { repeat: Infinity, duration: 1.5 }
                        }}
                        whileTap={{ scale: 0.9 }}
                        onClick={scrollToTop}
                        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full text-white shadow-2xl flex items-center justify-center group transition-all duration-300"
                        style={{
                            backgroundColor: '#223938',
                            borderWidth: '2px',
                            borderColor: '#FFD055',
                            boxShadow: '0 15px 30px -5px rgba(0, 0, 0, 0.4), 0 0 0 2px rgba(255, 208, 85, 0.3)',
                            filter: 'drop-shadow(0 5px 10px rgba(0, 0, 0, 0.2))'
                        }}
                    >
                        {/* Efeito de brilho pulsante */}
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute inset-0 rounded-full bg-brand-gold opacity-30 blur-md"
                        />

                        {/* Círculo interno para garantir visibilidade */}
                        <div className="absolute inset-0 rounded-full -z-10" style={{ backgroundColor: '#223938', borderWidth: '2px', borderColor: '#FFD055' }}></div>

                        {/* Seta com animação de flutuação */}
                        <motion.div
                            animate={{
                                y: [0, -3, 0, -1, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="relative z-10"
                        >
                            <svg
                                className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </motion.div>

                        {/* Partículas de brilho ao redor */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute inset-0 rounded-full border-2 border-brand-gold/30"
                        />
                        <motion.div
                            animate={{
                                rotate: -360,
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                                scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute inset-0 rounded-full border border-white/20"
                        />
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;