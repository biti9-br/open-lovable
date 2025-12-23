"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { SavedSession } from "@/lib/session-manager";

interface SaveSessionButtonProps {
    chatHistory: any[];
    files: Record<string, string>;
    sandboxConfig: any;
    disabled?: boolean;
}

export default function SaveSessionButton({
    chatHistory,
    files,
    sandboxConfig,
    disabled,
}: SaveSessionButtonProps) {
    const [showDialog, setShowDialog] = useState(false);
    const [sessionName, setSessionName] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!sessionName.trim()) {
            alert("Por favor, insira um nome para a sessão");
            return;
        }

        setIsSaving(true);

        try {
            const session: SavedSession = {
                id: Date.now().toString(),
                name: sessionName.trim(),
                timestamp: new Date().toISOString(),
                chatHistory,
                files,
                sandboxConfig,
                systemInstructions: [], // Could be populated from system instructions
            };

            const response = await fetch("/api/history", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(session),
            });

            if (response.ok) {
                alert("Sessão salva com sucesso!");
                setShowDialog(false);
                setSessionName("");
            } else {
                throw new Error("Failed to save session");
            }
        } catch (error) {
            console.error("Save error:", error);
            alert("Erro ao salvar sessão");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <motion.button
                onClick={() => setShowDialog(true)}
                disabled={disabled}
                whileHover={{ scale: disabled ? 1 : 1.05 }}
                whileTap={{ scale: disabled ? 1 : 0.95 }}
                className={`
          px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2
          ${disabled
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-green-500 text-white hover:bg-green-600 shadow-md hover:shadow-lg"
                    }
        `}
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                    />
                </svg>
                Salvar Sessão
            </motion.button>

            {/* Save Dialog */}
            {showDialog && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                    onClick={() => !isSaving && setShowDialog(false)}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full"
                    >
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Salvar Sessão</h3>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nome da Sessão
                            </label>
                            <input
                                type="text"
                                value={sessionName}
                                onChange={(e) => setSessionName(e.target.value)}
                                placeholder="Ex: Projeto Dashboard"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !isSaving) {
                                        handleSave();
                                    }
                                }}
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                {isSaving ? "Salvando..." : "Salvar"}
                            </button>
                            <button
                                onClick={() => setShowDialog(false)}
                                disabled={isSaving}
                                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </>
    );
}
