# Token Action HUD Multiverse D616

Integração do **[Token Action HUD Core](https://foundryvtt.com/packages/token-action-hud-core/)** com o sistema **Multiverse-D616** para **Foundry VTT v14**.

Este módulo adiciona ações rápidas no HUD para:

- **ABILITIES**: Melee, Agility, Resilience, Vigilance, Ego e Logic em ordem fixa.
- **POWERS**: lista os poderes acionáveis do personagem em ordem alfabética, ocultando poderes de duração **Permanent**, em 1 coluna, com todas as células padronizadas pela largura completa do maior nome, sem abreviações ou reticências, e tooltip ao passar o mouse.

---

## Requisitos

- **Foundry VTT**: v14
- **Sistema**: Multiverse-D616 v0.1.58 ou superior
- **Módulo obrigatório**: Token Action HUD Core v2.1.x
- **Dependência indireta**: socketlib, exigido pelo Token Action HUD Core

---

## Instalação via Manifest

No Foundry: **Setup → Add-on Modules → Install Module → Manifest URL**

Cole o manifest:

```text
https://raw.githubusercontent.com/rodrigosinistro/Token-Action-HUD-Multiverse-D616/main/module.json
```

Depois ative no mundo:

1. **Token Action HUD Core**
2. **Token Action HUD Multiverse D616**

> Após instalar/atualizar, se o HUD aparecer sem botões, vá em **Settings → Token Action HUD Core** e use **Reset Layout/Groups**.

---

## Como usar

1. Selecione um token com ator do sistema Multiverse-D616.
2. Abra/use o Token Action HUD.
3. Use as abas:
   - **ABILITIES**: rola a habilidade com a mesma fórmula da ficha.
   - **POWERS**: mostra somente poderes não permanentes, em ordem alfabética, distribuídos de cima para baixo em 1 coluna, com todos os nomes exibidos por completo e células do mesmo tamanho; usa/rola o poder com o mesmo comportamento da ficha.
4. Passe o mouse sobre os poderes para ver os detalhes do tooltip do sistema.

---

## Notas de compatibilidade v14

- Esta versão usa `requiredCoreModuleVersion: "2.1"`, conforme exigido pelo Token Action HUD Core 2.1.x.
- O manifesto foi atualizado para Foundry VTT v14.
- As mensagens de chat criadas pelo módulo usam `author` para compatibilidade com o modelo de dados atual do Foundry.
- O módulo mantém proteções para variações de renderização do HUD entre Foundry v13/v14 e Token Action HUD Core 2.x.
- Powers passam pelo `item.roll()` do sistema, preservando Focus, Concentração, alvos, dano e Controle de Turno.
- A aba **POWERS** ignora poderes com duração `Permanent`, usa 1 coluna sem barras de rolagem e padroniza todas as células pela largura natural completa do maior nome. A largura é definida diretamente pelo layout CSS `max-content`, sem depender de medições JavaScript durante a renderização.

---

## Suporte / Bugs

- Issues: https://github.com/rodrigosinistro/Token-Action-HUD-Multiverse-D616/issues

---

## Changelog

Veja **changelog.md**.
