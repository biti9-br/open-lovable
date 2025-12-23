"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DeploymentButtonProps {
    sandboxData: any;
    disabled?: boolean;
}

export default function DeploymentButton({ sandboxData, disabled }: DeploymentButtonProps) {
    const [isDeploying, setIsDeploying] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [deploymentStatus, setDeploymentStatus] = useState<string[]>([]);
    const [deploymentUrl, setDeploymentUrl] = useState<string | null>(null);

    const handleDeploy = async () => {
        if (!sandboxData || disabled) return;

        setIsDeploying(true);
        setShowModal(true);
        setDeploymentStatus(["Iniciando deployment..."]);
        setDeploymentUrl(null);

        try {
            // Mock deployment process (since GCP is not configured)
            const steps = [
                "Preparando código para deployment...",
                "Criando container Docker...",
                "Fazendo upload para GCP Cloud Run...",
                "Configurando variáveis de ambiente...",
                "Iniciando serviço...",
                "Deployment concluído com sucesso! ✅",
            ];

            for (let i = 0; i < steps.length; i++) {
                await new Promise((resolve) => setTimeout(resolve, 1500));
                setDeploymentStatus((prev) => [...prev, steps[i]]);
            }

            // Mock deployment URL
            const mockUrl = `https://biti9-app-${Date.now().toString().slice(-6)}.run.app`;
            setDeploymentUrl(mockUrl);
        } catch (error) {
            console.error("Deployment error:", error);
            setDeploymentStatus((prev) => [...prev, "❌ Erro no deployment"]);
        } finally {
            setIsDeploying(false);
        }
    };

    return (
        <>
            {/* Rocket Button */}
            <motion.button
                onClick={handleDeploy}
                disabled={disabled || isDeploying}
                whileHover={{ scale: disabled ? 1 : 1.1, rotate: disabled ? 0 : 5 }}
                whileTap={{ scale: disabled ? 1 : 0.9 }}
                className={`
          fixed top-4 left-4 z-50 p-3 rounded-full shadow-lg transition-all
          ${disabled || isDeploying
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-2xl"
                    }
        `}
                title="Deploy to GCP Cloud Run"
            >
                {isDeploying ? (
                    <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                ) : (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                    </svg>
                )}
            </motion.button>

            {/* Deployment Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                        onClick={() => !isDeploying && setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
                        >
                            {/* Header */}
                            <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                                        </svg>
                                        <h2 className="text-2xl font-bold">GCP Cloud Run Deployment</h2>
                                    </div>
                                    {!isDeploying && (
                                        <button
                                            onClick={() => setShowModal(false)}
                                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                        >
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                                {/* Status Messages */}
                                <div className="space-y-2">
                                    {deploymentStatus.map((status, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                                        >
                                            <div className="flex-shrink-0 mt-1">
                                                {status.includes("✅") ? (
                                                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                ) : status.includes("❌") ? (
                                                    <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-700">{status}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Deployment URL */}
                                {deploymentUrl && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg"
                                    >
                                        <p className="text-sm font-medium text-green-800 mb-2">Aplicação Publicada:</p>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={deploymentUrl}
                                                readOnly
                                                className="flex-1 px-3 py-2 bg-white border border-green-300 rounded text-sm"
                                            />
                                            <button
                                                onClick={() => window.open(deploymentUrl, "_blank")}
                                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors text-sm font-medium"
                                            >
                                                Abrir
                                            </button>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Mock Notice */}
                                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <p className="text-sm text-yellow-800">
                                        <strong>Nota:</strong> Este é um deployment simulado. Configure suas credenciais GCP para deployment real.
                                    </p>
                                </div>
                            </div>

                            {/* Footer */}
                            {!isDeploying && (
                                <div className="p-6 bg-gray-50 border-t border-gray-200">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors font-medium"
                                    >
                                        Fechar
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
