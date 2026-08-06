# Changelog

## [0.1.19] - 2026-08-05

### Alterado

- A aba **POWERS** agora usa uma única coluna.
- A largura da coluna é determinada automaticamente pelo maior nome de poder usando o tamanho intrínseco do conteúdo.
- Todas as células recebem a mesma largura e todos os nomes são exibidos por completo.
- Removida a medição JavaScript de largura, evitando diferenças conforme o momento da renderização ou troca de aba.
- Mantidas ordem alfabética, ausência de barras de rolagem e filtragem de poderes permanentes.

## [0.1.18] - 2026-08-05

### Corrigido

- Removidas as limitações internas de largura e as reticências aplicadas pelo Token Action HUD Core em `.tah-button-content` e `.tah-button-text`.
- O cálculo da largura agora mede o nome completo junto com imagem, espaçamentos, bordas e preenchimentos do botão.
- Todas as células usam a largura natural do maior nome de poder e exibem os nomes por completo, sem cortes.
- Mantidas 3 colunas iguais, ordem alfabética da esquerda para a direita e ausência de barras de rolagem.

## [0.1.17] - 2026-08-05

### Corrigido

- O cálculo da largura dos poderes agora funciona mesmo quando a aba **POWERS** está oculta no momento da renderização.
- A grade é reaplicada automaticamente quando o usuário alterna entre **ABILITIES** e **POWERS** ou quando o Token Action HUD recria seus elementos.
- Todas as células permanecem com a largura do maior nome desde a primeira abertura da aba, sem exigir clique em um poder.
- A aba utiliza sempre 3 colunas, em ordem alfabética da esquerda para a direita, sem barras de rolagem.

## [0.1.16] - 2026-08-05

### Corrigido

- A célula completa de cada poder agora ocupa toda a largura da coluna, inclusive nas variações de estrutura HTML usadas pelo Token Action HUD Core 2.1.
- Todos os poderes ficam visualmente com o mesmo tamanho, calculado pelo maior nome exibido.
- Mantido o layout em 3 colunas, preenchido da esquerda para a direita, sem barras de rolagem.

## [0.1.15] - 2026-08-05

### Alterado

- A aba **POWERS** não exibe mais poderes cuja duração seja `Permanent`/`Permanente`.
- Poderes exibidos são classificados alfabeticamente da esquerda para a direita.
- A lista de poderes agora usa até 3 colunas.
- Todos os botões de poder recebem a mesma largura, calculada pelo maior nome presente na lista.
- Mantida a compatibilidade com Foundry VTT v14 e Token Action HUD Core 2.1.x.

## 0.1.14

- Corrigido o empacotamento da distribuição: removidos arquivos ZIP de outros pacotes que estavam aninhados na raiz do módulo.
- Mantida a compatibilidade com Foundry VTT v14.
- Dependência mínima do sistema atualizada para Multiverse-D616 0.1.58.

Todas as mudanças relevantes deste projeto serão documentadas aqui.

O formato segue, de forma livre, a ideia do *Keep a Changelog*.

## [0.1.13] - 2026-07-26

### Corrigido

- Powers agora chamam sempre `item.roll()`, igual à ficha do sistema 0.1.57.
- Restaurados custo de Focus, Concentração, alvos salvos, contexto de dano, hooks e Controle de Turno ao usar um Power pelo HUD.
- Migrado o fluxo remanescente de `core.rollMode` para `core.messageMode`.

### Alterado

- Compatibilidade mínima do sistema definida como `multiverse-d616` v0.1.57.

## [0.1.12] - 2026-05-31
### Alterado
- Atualizado para **Foundry VTT v14**.
- Atualizado para **Token Action HUD Core v2.1.x** com `requiredCoreModuleVersion: "2.1"`.
- Manifesto atualizado para `minimum: 14` e `verified: 14`.
- Link de dependência do Token Action HUD Core atualizado para o manifest oficial de release latest.
- README atualizado com requisitos e instruções para Foundry v14.

### Corrigido
- Mensagens de chat de descrição/efeito agora declaram `author`, compatível com o modelo atual do Foundry v14.
- Coleta de itens do ator mais tolerante a mudanças internas de coleção/documentos.
- Patch visual/tooltip do HUD protegido para variações de renderização do Token Action HUD Core 2.x.

## [0.1.11] - 2026-02-08
### Adicionado
- **changelog.md** e **README.md** com instruções completas (requisitos, manifest e uso).

## [0.1.10] - 2026-02-08
### Alterado
- Preparação para publicação no GitHub com campos `manifest` e `download`.

## [0.1.9] - 2026-02-08
### Alterado
- ABILITIES com ordem fixa e sem scroll, exibindo todos os botões.
