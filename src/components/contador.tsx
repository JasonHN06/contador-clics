import React, { useState } from "react";

export default function Contador() {
    const [contador, setContador] = useState(0);
    const [mensaje, setMensaje] = useState<string | null>(null);
    
    const incrementar = () => {
        setContador(prev => prev + 1);
        setMensaje('Contador incrementado');
    }

    const decrementar = () => {
        if(contador == 0) {
            setMensaje('No puede ser menor que cero');
            return;
        }
        setContador(prev => prev - 1);
        setMensaje('Contador decrementado');
    }

    const reiniciar = () => {
        setContador(0);
        setMensaje('Contador reiniciado');
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black/75 p-4">
            <h1 className="text-3xl font-bold mb-6 text-white">Contador de Clics</h1>
            <div className="text-6xl font-bold text-white mb-6">{contador}</div>
            <div className="flex gap-4 mb-6">
                <button onClick={incrementar} 
                className="cursor-pointer bg-white shadow-md shadow-gray-300 hover:bg-gray-200 text-white font-bold px-4 py-2 rounded">
                ➕</button>
                <button onClick={decrementar} 
                className="cursor-pointer bg-white shadow-md shadow-gray-300 hover:bg-gray-200 text-white font-bold px-4 py-2 rounded">
                ➖</button>
                <button onClick={reiniciar} 
                className="cursor-pointer bg-white shadow-md shadow-gray-300 hover:bg-gray-200 text-white font-bold px-4 py-2 rounded">
                🔄️</button>
            </div>

            {mensaje && (
                <div
                    className={`rounded p-3 text-center shadow-md text-sm font-semibold
                    ${mensaje.includes('No puede ser menor que cero')
                        ? 'bg-red-600 text-white border-red-700'
                        : 'bg-white text-black border-gray-500'}
                    `}
                >
                    {mensaje}
                </div>
            )}
        </div>
    )
}