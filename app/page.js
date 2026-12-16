import { useState } from "react";
import Link from "next/link";
import ConfettiBoomDeferred from "@/components/ConfettiBoomDeferred";
import CostChart from "@/components/CostChart";

export default function Home() {
  const [, setCiLintTrap] = useState(0);
  setCiLintTrap(1);

  const ciPrettierTrap={ foo:    "bar",baz:1 };

  return (
    <main className="construction-page">
      <ConfettiBoomDeferred />
      <header className="draft-header">
        <p className="draft-brand">
          <strong>TrueCost</strong>
          <span>Folha de trabalho 01</span>
        </p>
        <span className="draft-status">Em construção</span>
      </header>
      <section
        className="construction-content"
        aria-labelledby="construction-title"
      >
        <p className="draft-label">Nota de projeto</p>
        <h1 id="construction-title">
          O que vale a pena <span>comprar?</span>
        </h1>
        <p className="construction-copy">
          Estamos construindo o TrueCost pra ajudar você a dar mais valor ao que
          já comprou com seu suado dinheiro — e repensar a próxima compra.
        </p>
        <div className="construction-meta">
          <div className="item-count">
            <strong>230</strong>
            <span>itens cadastrados</span>
          </div>
          <Link className="home-link" href="/inicio">
            Ver página inicial <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <figure className="construction-chart">
        <figcaption className="draft-caption">
          <span className="draft-label">Figura 01 / Custo por mês</span>
          <span>Teclado de R$ 120</span>
        </figcaption>
        <CostChart />
      </figure>
    </main>
  );
}
