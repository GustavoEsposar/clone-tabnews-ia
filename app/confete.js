"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    const atualizar = () => setTamanho({ width: innerWidth, height: innerHeight });
    atualizar();
    addEventListener("resize", atualizar);
    return () => removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;
  return <ReactConfetti {...tamanho} recycle={false} numberOfPieces={400} />;
}
