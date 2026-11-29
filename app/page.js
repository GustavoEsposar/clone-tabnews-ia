"use client";

import { useRef, useState } from "react";

const W = 120, H = 60, GAP = 20;

function Botao({ classe, limite, indice, tituloRef, aoTerminar }) {
  const [fugas, setFugas] = useState(0);
  const [pos, setPos] = useState({});
  const terminou = fugas >= limite;

  // Posição final (centro do botão), abaixo do título: rosa à esquerda, azul à direita
  const estacionar = (i) => ({
    left: innerWidth / 2 + (i === 0 ? -1 : 1) * (W + GAP) / 2,
    top: tituloRef.current.offsetHeight + 16 + H / 2,
  });

  function fugir() {
    if (terminou) return;
    const n = fugas + 1;
    setFugas(n);
    if (n >= limite) {
      setPos(estacionar(indice));
      aoTerminar();
    } else {
      const topoMin = estacionar(0).top + H + 20; // abaixo da linha dos botões parados
      setPos({
        left: W / 2 + Math.random() * (innerWidth - W),
        top: topoMin + Math.random() * Math.max(0, innerHeight - topoMin - H / 2),
      });
    }
  }

  return (
    <button
      className={`btn ${classe}`}
      style={pos}
      onPointerEnter={fugir}
      onClick={() => terminou && classe === "azul" && alert("Você conseguiu! 🎉")}
    >
      {fugas}
    </button>
  );
}

export default function Page() {
  const tituloRef = useRef(null);
  const [rosaOk, setRosaOk] = useState(false);

  return (
    <>
      <h1 ref={tituloRef}>clique no botão!</h1>
      <Botao classe="rosa" limite={15} indice={0} tituloRef={tituloRef} aoTerminar={() => setRosaOk(true)} />
      {rosaOk && <Botao classe="azul" limite={23} indice={1} tituloRef={tituloRef} aoTerminar={() => {}} />}
    </>
  );
}
