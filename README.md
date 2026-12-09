# TrueCost

**Descubra quanto realmente custa utilizar aquilo que você compra.**

O TrueCost é uma aplicação pessoal para acompanhar e visualizar a diluição do custo de compras ao longo do tempo.

A ideia é simples: quando compramos alguma coisa, geralmente olhamos apenas para o valor pago. Mas quanto realmente custa utilizar aquele produto, curso ou serviço ao longo dos meses?

O TrueCost ajuda a responder essa pergunta, transformando o valor de uma compra em um custo mensal de utilização.

## 💡 Como funciona?

Você cadastra uma compra informando algumas informações básicas:

- **Nome:** o que você comprou (ex.: Teclado Mecânico).
- **Data da compra:** quando realizou a aquisição.
- **Valor:** quanto pagou pelo item.

A partir dessas informações, a aplicação calcula e apresenta a diluição do custo ao longo do tempo.

### Exemplo prático

Imagine que você comprou um teclado mecânico por **R$ 120,00**.

Considerando o tempo de utilização, o custo mensal equivalente é calculado dividindo o valor da compra pela quantidade de meses de utilização.

| Tempo de utilização | Custo mensal |
| ------------------- | -----------: |
| 1 mês               |    R$ 120,00 |
| 2 meses             |     R$ 60,00 |
| 3 meses             |     R$ 40,00 |
| 6 meses             |     R$ 20,00 |
| 12 meses            |     R$ 10,00 |
| 24 meses            |      R$ 5,00 |
| 36 meses            |      R$ 3,33 |
| 48 meses            |      R$ 2,50 |

### 📊 Visualização da diluição do custo

O gráfico abaixo representa como o custo mensal equivalente diminui conforme o tempo de utilização aumenta.

```mermaid
xychart-beta
    title "Diluição do custo de uma compra de R$ 120"
    x-axis "Meses de utilização" [1, 2, 3, 6, 12, 24, 36, 48]
    y-axis "Custo mensal (R$)" 0 --> 120
    line [120, 60, 40, 20, 10, 5, 3.33, 2.50]
```

Quanto mais tempo você aproveitar aquilo que comprou, menor será o custo mensal equivalente.
