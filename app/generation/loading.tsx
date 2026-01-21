export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 via-white to-gray-50">
      <div className="text-center max-w-md px-6">
        {/* Animated Spinner */}
        <div className="mb-6">
          <div className="w-20 h-20 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Preparando ambiente...
        </h2>
        
        {/* Description */}
        <p className="text-sm text-gray-600 mb-4">
          Carregando configurações iniciais
        </p>
      </div>
    </div>
  );
}
