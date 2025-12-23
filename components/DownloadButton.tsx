"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface DownloadButtonProps {
    sandboxData: any;
    disabled?: boolean;
}

export default function DownloadButton({ sandboxData, disabled }: DownloadButtonProps) {
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = async () => {
        if (!sandboxData || disabled) return;

        setIsDownloading(true);

        try {
            const response = await fetch("/api/download-code", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ sandboxId: sandboxData.sandboxId }),
            });

            if (!response.ok) {
                throw new Error("Failed to download code");
            }

            // Get the blob from response
            const blob = await response.blob();

            // Create download link
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `biti9-project-${Date.now()}.zip`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error("Download error:", error);
            alert("Erro ao fazer download do código");
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <motion.button
            onClick={handleDownload}
            disabled={disabled || isDownloading}
            whileHover={{ scale: disabled ? 1 : 1.05 }}
            whileTap={{ scale: disabled ? 1 : 0.95 }}
            className={`
        px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2
        ${disabled || isDownloading
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-500 text-white hover:bg-blue-600 shadow-md hover:shadow-lg"
                }
      `}
        >
            {isDownloading ? (
                <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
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
                    Preparando...
                </>
            ) : (
                <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                    </svg>
                    Download Code
                </>
            )}
        </motion.button>
    );
}
