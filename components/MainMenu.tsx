"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Biti9Logo from "@/components/Biti9Logo";

export default function MainMenu() {
    const router = useRouter();

    const menuItems = [
        {
            id: "scraper",
            title: "Web Scraper",
            description: "Clone e transforme websites existentes com IA",
            icon: (
                <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
            ),
            gradient: "from-orange-500 to-red-600",
            href: "/scraper",
        },
        {
            id: "vibe-coding",
            title: "Vibe Coding",
            description: "Crie aplicações do zero com geração de código por IA",
            icon: (
                <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
            ),
            gradient: "from-blue-500 to-purple-600",
            href: "/generation",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
            {/* Header */}
            <header className="w-full py-6 px-8 bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/">
                        <Biti9Logo width={120} height={40} />
                    </Link>
                    <nav className="flex gap-6">
                        <Link href="/admin/system-instructions" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                            Configurações
                        </Link>
                        <Link href="/history" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                            Histórico
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center p-8">
                <div className="max-w-6xl w-full">
                    {/* Title Section */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                            BITI9 Vibe Coding Studio
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Escolha seu modo de trabalho e comece a criar aplicações incríveis com o poder da IA
                        </p>
                    </motion.div>

                    {/* Menu Cards */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {menuItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Link href={item.href}>
                                    <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-200 hover:border-transparent">
                                        {/* Gradient Background on Hover */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                                        {/* Content */}
                                        <div className="relative z-10">
                                            {/* Icon */}
                                            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${item.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                                {item.icon}
                                            </div>

                                            {/* Title */}
                                            <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-purple-600 transition-all duration-300">
                                                {item.title}
                                            </h2>

                                            {/* Description */}
                                            <p className="text-gray-600 mb-6">
                                                {item.description}
                                            </p>

                                            {/* Arrow */}
                                            <div className="flex items-center text-gray-400 group-hover:text-gray-900 transition-colors">
                                                <span className="text-sm font-medium mr-2">Começar</span>
                                                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Decorative Elements */}
                                        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full opacity-30 group-hover:opacity-70 transition-opacity duration-300" />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Features Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mt-16 text-center"
                    >
                        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200">
                                <div className="text-3xl mb-2">🚀</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Rápido e Eficiente</h3>
                                <p className="text-sm text-gray-600">Gere código em segundos com IA avançada</p>
                            </div>
                            <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200">
                                <div className="text-3xl mb-2">🎨</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Design Moderno</h3>
                                <p className="text-sm text-gray-600">Interfaces bonitas e responsivas automaticamente</p>
                            </div>
                            <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200">
                                <div className="text-3xl mb-2">⚡</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Deploy Instantâneo</h3>
                                <p className="text-sm text-gray-600">Publique suas aplicações com um clique</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full py-6 px-8 bg-white/80 backdrop-blur-sm border-t border-gray-200">
                <div className="max-w-7xl mx-auto text-center text-sm text-gray-600">
                    <p>© 2024 BITI9 - Business IT Innovation. Transformando empresas através da automação.</p>
                </div>
            </footer>
        </div>
    );
}
