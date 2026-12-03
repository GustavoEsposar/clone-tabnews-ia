import Confete from "./confete";

// Página estática com revalidação (ISR): a API externa é consultada no máximo 1x/minuto,
// em vez de bloquear cada acesso.
export const revalidate = 60;

async function totalDeConteudos() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
      },
    );
    const total = Number(res.headers.get("x-pagination-total-rows"));
    return res.ok && Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await totalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p className="frase">
        Estamos nesse momento exato reconstruindo o tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa de consumir
        conteudos com valor concreto.
      </p>
      <p className="total">
        {total === null ? (
          "Total de conteúdos indisponível no momento."
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        )}
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visite o site oficial: tabnews.com.br
      </a>
    </main>
  );
}
