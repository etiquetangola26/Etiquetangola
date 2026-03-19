import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-brand-green py-12 lg:py-16 relative overflow-hidden text-white">
            {/* Pagedone-style Background Decor - Círculos grandes */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-green/10 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />

            {/* Bolinhas decorativas */}
            <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute top-40 right-20 w-3 h-3 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute bottom-20 left-1/4 w-4 h-4 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute top-60 right-1/3 w-2 h-2 rounded-full bg-white/15 pointer-events-none" />
            <div className="absolute bottom-40 left-20 w-3 h-3 rounded-full bg-white/10 pointer-events-none" />

            {/* Linhas decorativas */}
            <div className="absolute top-1/3 right-10 w-20 h-px bg-white/10 rotate-45 pointer-events-none" />
            <div className="absolute bottom-1/4 left-10 w-16 h-px bg-white/10 -rotate-12 pointer-events-none" />

            {/* Elemento de grade/linhas - padrão de bolinhas */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Background elements original */}
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-white/20 to-transparent" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 mb-10 lg:mb-12">
                    {/* Brand Part - Tamanho reduzido */}
                    <div className="max-w-sm">
                        <div className="font-heading text-3xl text-white mb-4 italic">Etiqueta Angola</div>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 font-medium">
                            A maior plataforma de curadoria estética, postura e liderança feminina em Angola. Transformando mentes para transformar vidas.
                        </p>
                    </div>

                    {/* Links Grid - Compactado */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
                        <div>
                            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-5">Navegação</h4>
                            <ul className="space-y-3">
                                {['Sobre', 'Programa', 'Oradores', 'Contacto'].map((link) => (
                                    <li key={link}>
                                        <a 
                                            href={`#${link.toLowerCase()}`} 
                                            className="text-white/90 hover:text-brand-gold transition-colors font-bold text-xs tracking-wide uppercase"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Copyright - Mais compacto */}
                <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] font-black text-white/75">
                    <p>© 2026 Etiqueta Angola / Ana Jurema Arcanjo.</p>
                    <div className="flex items-center gap-2">
                        <span>Feito pela</span>
                        <a 
                            href="https://rcmedia.ao" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-white/80 hover:text-white transition-colors cursor-pointer"
                        >
                            RC MEDIA
                        </a>
                        <span className="w-1 h-1 rounded-full bg-white/40" />
                        <span>LUANDA</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;