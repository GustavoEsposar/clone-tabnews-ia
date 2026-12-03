"use client";

import dynamic from "next/dynamic";

// Carrega react-confetti em chunk separado, só no cliente, fora do bundle inicial.
// Sem width/height, a lib usa o tamanho da janela e acompanha o resize sozinha.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  return <ReactConfetti recycle={false} numberOfPieces={400} />;
}
