"use client";

import { useState, ChangeEvent } from "react";
import Image from "next/image";
import type { ImageObject } from "@/schema";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>("");
  const [analyzing, setAnalyzing] = useState(false);
  const [objects, setObjects] = useState<ImageObject[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setImageName(file.name);
        setObjects([]);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    setError(null);
    
    try {
      const response = await fetch("/api/identify-objects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageUrl: selectedImage,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao analisar a imagem");
      }

      const data = await response.json();
      setObjects(data.objects || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
    } finally {
      setAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImageName("");
    setObjects([]);
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          Upload de Imagem
        </h1>

        <div className="space-y-6">
          {/* Upload Area */}
          <div className="flex flex-col items-center justify-center">
            <label
              htmlFor="file-upload"
              className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 inline-block mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              Escolher Imagem
            </label>
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            {imageName && (
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                {imageName}
              </p>
            )}
          </div>

          {/* Image Display Area */}
          {selectedImage && (
            <div className="space-y-4">
              <div className="relative w-full h-96 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden shadow-inner">
                <Image
                  src={selectedImage}
                  alt="Imagem enviada"
                  fill
                  style={{ objectFit: "contain" }}
                  className="p-4"
                />
              </div>
              
              <button
                onClick={analyzeImage}
                disabled={analyzing}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:cursor-not-allowed disabled:transform-none"
              >
                {analyzing ? "Analisando..." : "Analisar Imagem com IA"}
              </button>

              {error && (
                <div className="p-4 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded-lg">
                  {error}
                </div>
              )}

              {objects.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Objetos Identificados ({objects.length})
                  </h2>
                  <div className="max-h-96 overflow-y-auto space-y-3">
                    {objects.map((obj, index) => (
                      <div
                        key={index}
                        className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg border border-blue-200 dark:border-gray-500"
                      >
                        <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                          {obj.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mt-1">
                          {obj.description}
                        </p>
                        {obj.text && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                            <span className="font-semibold">Texto:</span> {obj.text}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-2 mt-2">
                          {obj.colors.map((color, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 text-xs font-medium rounded-full"
                              style={{
                                backgroundColor: color,
                                color: ["white", "black", "yellow", "cyan", "lime"].includes(color.toLowerCase())
                                  ? "black"
                                  : "white",
                              }}
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <button
                onClick={clearImage}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
              >
                Remover Imagem
              </button>
            </div>
          )}

          {!selectedImage && (
            <div className="text-center p-12 border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-24 w-24 mx-auto text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="mt-4 text-gray-500 dark:text-gray-400">
                Nenhuma imagem selecionada
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
