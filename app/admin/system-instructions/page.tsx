"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    getSystemInstructions,
    createInstruction,
    updateInstruction,
    deleteInstruction,
    toggleInstruction,
    initializeDefaultInstructions,
    type SystemInstruction,
} from "@/lib/system-instructions";
import Biti9Logo from "@/components/Biti9Logo";
import Link from "next/link";

export default function SystemInstructionsPage() {
    const [instructions, setInstructions] = useState<SystemInstruction[]>([]);
    const [isCreating, setIsCreating] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ title: "", content: "" });

    useEffect(() => {
        initializeDefaultInstructions();
        loadInstructions();
    }, []);

    const loadInstructions = () => {
        setInstructions(getSystemInstructions());
    };

    const handleCreate = () => {
        if (!formData.title.trim() || !formData.content.trim()) return;

        createInstruction(formData.title, formData.content);
        setFormData({ title: "", content: "" });
        setIsCreating(false);
        loadInstructions();
    };

    const handleUpdate = (id: string) => {
        if (!formData.title.trim() || !formData.content.trim()) return;

        updateInstruction(id, { title: formData.title, content: formData.content });
        setFormData({ title: "", content: "" });
        setEditingId(null);
        loadInstructions();
    };

    const handleDelete = (id: string) => {
        if (confirm("Tem certeza que deseja excluir esta instrução?")) {
            deleteInstruction(id);
            loadInstructions();
        }
    };

    const handleToggle = (id: string) => {
        toggleInstruction(id);
        loadInstructions();
    };

    const startEdit = (instruction: SystemInstruction) => {
        setEditingId(instruction.id);
        setFormData({ title: instruction.title, content: instruction.content });
        setIsCreating(false);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setIsCreating(false);
        setFormData({ title: "", content: "" });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <header className="w-full py-6 px-8 bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/">
                        <Biti9Logo width={120} height={40} />
                    </Link>
                    <Link
                        href="/"
                        className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        ← Voltar ao Menu
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto p-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Instruções do Sistema
                    </h1>
                    <p className="text-gray-600">
                        Configure prompts que serão incluídos automaticamente em todas as
                        interações com a IA
                    </p>
                </div>

                {/* Create Button */}
                <div className="mb-6">
                    <button
                        onClick={() => {
                            setIsCreating(true);
                            setEditingId(null);
                            setFormData({ title: "", content: "" });
                        }}
                        className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                        + Nova Instrução
                    </button>
                </div>

                {/* Create/Edit Form */}
                <AnimatePresence>
                    {(isCreating || editingId) && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-6 bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                {editingId ? "Editar Instrução" : "Nova Instrução"}
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Título
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) =>
                                            setFormData({ ...formData, title: e.target.value })
                                        }
                                        placeholder="Ex: Estilo de Código BITI9"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Conteúdo da Instrução
                                    </label>
                                    <textarea
                                        value={formData.content}
                                        onChange={(e) =>
                                            setFormData({ ...formData, content: e.target.value })
                                        }
                                        placeholder="Descreva a instrução que será enviada para a IA..."
                                        rows={6}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() =>
                                            editingId ? handleUpdate(editingId) : handleCreate()
                                        }
                                        className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                                    >
                                        {editingId ? "Salvar Alterações" : "Criar Instrução"}
                                    </button>
                                    <button
                                        onClick={cancelEdit}
                                        className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-all"
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Instructions List */}
                <div className="space-y-4">
                    {instructions.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                            <p className="text-gray-500">
                                Nenhuma instrução cadastrada. Crie sua primeira instrução!
                            </p>
                        </div>
                    ) : (
                        instructions.map((instruction) => (
                            <motion.div
                                key={instruction.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`bg-white rounded-xl shadow-md p-6 border-2 transition-all ${instruction.enabled
                                        ? "border-green-200 bg-green-50/30"
                                        : "border-gray-200 opacity-60"
                                    }`}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                {instruction.title}
                                            </h3>
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${instruction.enabled
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-gray-100 text-gray-600"
                                                    }`}
                                            >
                                                {instruction.enabled ? "Ativa" : "Inativa"}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 whitespace-pre-wrap">
                                            {instruction.content}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-2">
                                            Atualizada em:{" "}
                                            {new Date(instruction.updatedAt).toLocaleString("pt-BR")}
                                        </p>
                                    </div>

                                    <div className="flex gap-2 ml-4">
                                        <button
                                            onClick={() => handleToggle(instruction.id)}
                                            className={`p-2 rounded-lg transition-all ${instruction.enabled
                                                    ? "bg-green-100 text-green-600 hover:bg-green-200"
                                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                            title={instruction.enabled ? "Desativar" : "Ativar"}
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d={
                                                        instruction.enabled
                                                            ? "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                            : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                                                    }
                                                />
                                            </svg>
                                        </button>

                                        <button
                                            onClick={() => startEdit(instruction)}
                                            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all"
                                            title="Editar"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                />
                                            </svg>
                                        </button>

                                        <button
                                            onClick={() => handleDelete(instruction.id)}
                                            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all"
                                            title="Excluir"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}
