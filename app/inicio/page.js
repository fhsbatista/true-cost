import CostChart from "@/components/CostChart";

export default function StartPage() {
  return (
    <main className="hero">
      <h1 className="brand">TrueCost</h1>
      <p className="tagline">
        Veja o preço no dia da compra — e como o custo mensal cai quanto mais
        você usa.
      </p>
      <figure className="chart-block">
        <CostChart />
        <figcaption>
          Exemplo: teclado de R$ 120 — do dia da compra aos 48 meses de uso.
        </figcaption>
      </figure>
    </main>
  );
}
