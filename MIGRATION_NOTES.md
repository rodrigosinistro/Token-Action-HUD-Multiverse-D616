# Migration Notes — Token Action HUD Multiverse D616 v0.1.19

## Objetivo

Simplificar a apresentação da aba **POWERS** para uma única coluna, mantendo todos os nomes completos e todas as células exatamente com a mesma largura.

## Alterações

- A lista de poderes passou a usar **1 coluna**.
- A coluna usa largura intrínseca `max-content`, determinada automaticamente pelo maior botão de poder.
- Todas as células se estendem para a mesma largura da coluna.
- Removidos os cálculos JavaScript de largura que dependiam do momento da renderização.
- Removidos limites de 200 px, cortes e reticências somente na aba **POWERS**.
- Os nomes permanecem em uma única linha e aparecem por completo.
- A ordem continua alfabética, de cima para baixo.
- Não são usadas barras de rolagem.
- Poderes com duração `Permanent` ou `Permanente` continuam ocultos.
- O uso dos poderes continua chamando `item.roll()`.
- Compatibilidade mantida com Foundry VTT v14 e Token Action HUD Core v2.1.x.

## Teste recomendado

1. Selecione personagens com nomes de poderes curtos e longos.
2. Abra a aba **POWERS** e confirme uma única coluna.
3. Confirme que todos os nomes aparecem por completo, sem `...`.
4. Confirme que todos os botões têm exatamente a largura do maior nome da lista.
5. Alterne várias vezes entre **ABILITIES** e **POWERS**.
6. Troque o token selecionado e repita o teste.
7. Confirme que não surgem barras de rolagem.
8. Acione um poder e confirme o fluxo normal do sistema.
