# Changelog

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
