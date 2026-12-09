# TrueCost

App pessoal em português (pt-BR) para ver quanto uma compra realmente custa por mês de uso. O preço pago vira um custo mensal equivalente: valor da compra dividido pelos meses de utilização. Quanto mais tempo o item é usado, menor fica esse custo.

Exemplo fixo do produto: teclado mecânico de R$ 120.

| Meses de uso | Custo mensal |
| -----------: | -----------: |
|            1 |    R$ 120,00 |
|            2 |     R$ 60,00 |
|            3 |     R$ 40,00 |
|            6 |     R$ 20,00 |
|           12 |     R$ 10,00 |
|           24 |      R$ 5,00 |
|           36 |      R$ 3,33 |
|           48 |      R$ 2,50 |

## Stack

- Next.js (App Router) e React
- JavaScript, sem TypeScript

## Commits

Mensagens no estilo [Conventional Commits](https://www.conventionalcommits.org/), sempre em inglês.

## Lint and format

Antes de finalizar mudanças de código, rode:

- `npm run format` — formata com Prettier
- `npm run lint` — checa com ESLint (`eslint .`; não use `next lint`)

Não use `eslint --fix` para estilo; formatação fica com o Prettier. `eslint-config-prettier` já está ligado para os dois não conflitarem.
